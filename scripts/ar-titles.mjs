// Arabic job titles: fills data/ar-titles.json (original title → Arabic) for titles that have none.
//
// Arabic readers search "وظائف محاسب في الرياض", while 99% of the ads are in English. Each new
// title is translated once by a language model, then checked before it is kept:
//   - it must be Arabic and short, on one line;
//   - every Latin word in it (HSE, SAP, a brand) must already be in the original title, so the
//     model cannot add facts;
//   - titles that fail twice are left in English (data/ar-titles-rejected.json).
// Hand-written titles in data/ar-titles-manual.json always win (build.mjs merges them on top).
// The page keeps the original English title under the Arabic one, so a reader can always check.
//
// Usage: node scripts/ar-titles.mjs           (AR_TITLES_MAX caps titles per run, default 400)
import fs from 'node:fs';
import path from 'node:path';

const DATA = path.join(path.dirname(new URL(import.meta.url).pathname), '..', 'data');
const OUT = path.join(DATA, 'ar-titles.json');
const REJ = path.join(DATA, 'ar-titles-rejected.json');
const MAX = Number(process.env.AR_TITLES_MAX || 400);
const BATCH = 40;
// the free endpoint allows about one request every 15 s without a key
const GAP_MS = 16000;
const BUDGET_MS = Number(process.env.AR_TITLES_BUDGET_MS || 6 * 60 * 1000);
const ENDPOINT = 'https://text.pollinations.ai/openai';

const read = (f, d) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return d; } };
const titles = read(OUT, {});
const rejected = read(REJ, {});
const manual = read(path.join(DATA, 'ar-titles-manual.json'), {});
const jobs = read(path.join(DATA, 'jobs.json'), []);

const AR = /[؀-ۿ]/;
const todo = [];
const seen = new Set();
for (const j of jobs) {
  const t = String(j.title || '').trim();
  if (!t || seen.has(t) || AR.test(t) || titles[t] || manual[t] || (rejected[t] || 0) >= 2) continue;
  seen.add(t);
  todo.push(t);
}
const work = todo.slice(0, MAX);
console.log(`ar-titles: ${Object.keys(titles).length} known, ${todo.length} new, translating ${work.length}`);

const SYSTEM = `You translate job titles from Gulf (GCC) job ads into the Arabic that HR teams in Saudi Arabia and the UAE use in job ads.
Rules:
- Give the common Arabic job title only, short and natural. Examples: "Senior Accountant" → "محاسب أول"; "Business Development Manager" → "مدير تطوير الأعمال"; "Housekeeping Attendant" → "عامل تدبير فندقي"; "Front Desk Agent" → "موظف استقبال"; "Demi Chef de Partie" → "مساعد رئيس قسم طهاة (ديمي شيف)"; "HSE Engineer - Offshore" → "مهندس HSE - بحري".
- Keep acronyms, software, certificates, brand and company names in Latin letters exactly as written (HSE, MEP, SAP, AWS, ADNOC, IT, QA/QC).
- Translate every part that has a meaning; keep separators like " - " and "/" where they are.
- Never add a city, a country, a level or any word that is not in the title. Drop codes and reference numbers.
- If a title is only a name or code with nothing to translate, return it unchanged.
Answer with JSON only: {"items":[{"i":<index>,"ar":"<Arabic title>"}]}`;

const latinWords = (s) => (s.match(/[A-Za-z][A-Za-z0-9&+.#]*/g) || []).map((w) => w.toLowerCase().replace(/\.$/, ''));
function valid(src, ar) {
  if (typeof ar !== 'string') return null;
  ar = ar.replace(/[\r\n]+/g, ' ').replace(/^["'«“\s]+|["'»”\s]+$/g, '').replace(/\s+/g, ' ').trim();
  if (!ar || !AR.test(ar)) return null;
  if (ar.length > Math.min(110, src.length * 2.6 + 24)) return null;
  const srcWords = new Set(latinWords(src));
  if (latinWords(ar).some((w) => !srcWords.has(w))) return null;
  if (/[{}<>]|https?:/.test(ar)) return null;
  return ar;
}

async function ask(batch) {
  const user = JSON.stringify(batch.map((t, i) => ({ i, t })));
  const body = { model: 'openai', messages: [{ role: 'system', content: SYSTEM }, { role: 'user', content: user }], response_format: { type: 'json_object' }, private: true, referrer: 'jobs.maelumatii.com' };
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const r = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout(90000) });
      // 402: this hour's free quota is used up; the next hourly run carries on
      if (r.status === 402) { console.log('  quota reached for now'); return null; }
      if (r.status === 429 || r.status === 503) { await new Promise((ok) => setTimeout(ok, 20000 * (attempt + 1))); continue; }
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const d = await r.json();
      const text = d?.choices?.[0]?.message?.content || '';
      const m = text.match(/\{[\s\S]*\}/);
      const parsed = JSON.parse(m ? m[0] : text);
      return Array.isArray(parsed.items) ? parsed.items : [];
    } catch (e) {
      console.log(`  batch failed (${e.message}), retry ${attempt + 1}`);
      await new Promise((ok) => setTimeout(ok, 4000));
    }
  }
  return null;
}

const t0 = Date.now();
let added = 0, bad = 0;
for (let k = 0; k < work.length; k += BATCH) {
  if (Date.now() - t0 > BUDGET_MS) { console.log('  time budget reached'); break; }
  const batch = work.slice(k, k + BATCH);
  const items = await ask(batch);
  if (!items) break; // the service is down: try again next run
  const got = new Map();
  for (const it of items) if (it && Number.isInteger(it.i) && it.i >= 0 && it.i < batch.length) got.set(it.i, it.ar);
  batch.forEach((src, i) => {
    const ar = valid(src, got.get(i));
    if (ar) { titles[src] = ar; added++; } else { rejected[src] = (rejected[src] || 0) + 1; bad++; }
  });
  await new Promise((ok) => setTimeout(ok, GAP_MS));
}

const sorted = (o) => Object.fromEntries(Object.entries(o).sort(([a], [b]) => a.localeCompare(b)));
fs.writeFileSync(OUT, JSON.stringify(sorted(titles), null, 1) + '\n');
fs.writeFileSync(REJ, JSON.stringify(sorted(rejected), null, 1) + '\n');
console.log(`ar-titles: +${added} kept, ${bad} rejected, ${Object.keys(titles).length} total`);
