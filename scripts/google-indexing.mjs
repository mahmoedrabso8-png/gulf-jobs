// scripts/google-indexing.mjs — إرسال إشعارات فورية لـ Google Indexing API لصفحات JobPosting
// يعمل فقط عند توفر GOOGLE_INDEXING_SA_JSON (مفتاح Service Account بصلاحية Owner في Search Console).
// بلا أي حزم خارجية (Node.js crypto + fetch). يلتزم بحد 180 طلبًا يوميًا (أقل من سقف جوجل الافتراضي 200/يوم).
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DATA = path.join(ROOT, 'data');
const STATE_FILE = path.join(DATA, 'google-indexing-state.json');
const MAX_PER_DAY = Number(process.env.GOOGLE_INDEXING_DAILY_CAP || 180);

const rawSa = process.env.GOOGLE_INDEXING_SA_JSON || '';
if (!rawSa.trim()) {
  console.log('google-indexing: GOOGLE_INDEXING_SA_JSON not set; skipping.');
  process.exit(0);
}

let sa;
try {
  sa = JSON.parse(rawSa);
  if (!sa.client_email || !sa.private_key) throw new Error('missing client_email/private_key');
} catch (e) {
  console.error('google-indexing: invalid GOOGLE_INDEXING_SA_JSON:', e.message);
  process.exit(0);
}

const b64url = (buf) => Buffer.from(buf).toString('base64').replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');

async function getAccessToken() {
  const now = Math.floor(Date.now() / 1000);
  const header = b64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claim = b64url(JSON.stringify({
    iss: sa.client_email,
    scope: 'https://www.googleapis.com/auth/indexing',
    aud: 'https://oauth2.googleapis.com/token',
    iat: now,
    exp: now + 3600,
  }));
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(`${header}.${claim}`);
  const sig = b64url(signer.sign(sa.private_key));
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: `${header}.${claim}.${sig}`,
    }),
  });
  const data = await res.json();
  if (!res.ok || !data.access_token) throw new Error(`OAuth failed (${res.status}): ${JSON.stringify(data)}`);
  return data.access_token;
}

async function main() {
  const site = JSON.parse(fs.readFileSync(path.join(DATA, 'site.json'), 'utf8'));
  const jobs = JSON.parse(fs.readFileSync(path.join(DATA, 'jobs.json'), 'utf8'));
  const closed = fs.existsSync(path.join(DATA, 'closed-jobs.json'))
    ? JSON.parse(fs.readFileSync(path.join(DATA, 'closed-jobs.json'), 'utf8'))
    : {};
  const today = new Date().toISOString().slice(0, 10);
  let state = { day: today, sentToday: 0, updated: {}, deleted: {} };
  if (fs.existsSync(STATE_FILE)) {
    try { state = { ...state, ...JSON.parse(fs.readFileSync(STATE_FILE, 'utf8')) }; } catch {}
  }
  if (state.day !== today) { state.day = today; state.sentToday = 0; }

  const remaining = Math.max(0, MAX_PER_DAY - state.sentToday);
  if (remaining === 0) {
    console.log(`google-indexing: daily cap reached (${state.sentToday}/${MAX_PER_DAY}).`);
    return;
  }

  const queue = [];
  // 1) أولوية قصوى: إبلاغ جوجل بإزالة الوظائف المغلقة المؤكدة التي سبق إرسالها
  for (const [id, meta] of Object.entries(closed)) {
    if (!meta?.closedAt) continue;
    const url = `${site.baseUrl}/jobs/${id}`;
    if (state.updated[url] && !state.deleted[url]) {
      queue.push({ url, type: 'URL_DELETED' });
    }
  }
  // 2) أحدث الوظائف الحية غير المُبلّغ عنها بعد (مرتبة بالأحدث)
  const sortedJobs = [...jobs]
    .filter((j) => (j.paragraphs || []).join(' ').trim().length >= 40)
    .sort((a, b) => String(b.posted || '').localeCompare(String(a.posted || '')));
  for (const j of sortedJobs) {
    if (queue.length >= remaining) break;
    const url = `${site.baseUrl}/jobs/${j.id}`;
    if (!state.updated[url]) queue.push({ url, type: 'URL_UPDATED' });
  }

  if (!queue.length) {
    console.log('google-indexing: nothing new to submit.');
    return;
  }

  const token = await getAccessToken();
  let ok = 0, fail = 0;
  for (const item of queue.slice(0, remaining)) {
    const res = await fetch('https://indexing.googleapis.com/v3/urlNotifications:publish', {
      method: 'POST',
      headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
      body: JSON.stringify(item),
    });
    if (res.ok) {
      ok++;
      state.sentToday++;
      if (item.type === 'URL_UPDATED') state.updated[item.url] = today;
      else state.deleted[item.url] = today;
    } else {
      fail++;
      const txt = await res.text();
      console.error(`google-indexing: ${item.type} ${item.url} -> ${res.status} ${txt.slice(0, 160)}`);
      if (res.status === 429) break;
    }
  }
  // تقليم السجلات الأقدم من 120 يومًا لإبقاء ملف الحالة خفيفًا
  const cutoff = new Date(Date.now() - 120 * 86400000).toISOString().slice(0, 10);
  for (const k of Object.keys(state.updated)) if (state.updated[k] < cutoff) delete state.updated[k];
  for (const k of Object.keys(state.deleted)) if (state.deleted[k] < cutoff) delete state.deleted[k];

  fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2) + '\n');
  console.log(`google-indexing: submitted ok=${ok} fail=${fail} sentToday=${state.sentToday}/${MAX_PER_DAY}`);
}

main().catch((e) => {
  console.error('google-indexing: error:', e.message);
  process.exit(0);
});
