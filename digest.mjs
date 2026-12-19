// digest.mjs — يبني docs/digest.json: وظائف آخر 24 ساعة (أول ظهور) جاهزة للنشر
import fs from 'fs';
const BASE = JSON.parse(fs.readFileSync('data/site.json', 'utf8')).baseUrl;
const jobs = JSON.parse(fs.readFileSync('data/jobs.json', 'utf8'));
const seenPath = 'data/seen.json';
const seen = fs.existsSync(seenPath) ? JSON.parse(fs.readFileSync(seenPath, 'utf8')) : null;
const now = new Date();
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Cairo' }).format(now);
const first = seen || {};
for (const j of jobs) if (!first[j.id]) first[j.id] = seen ? now.toISOString() : 'seed';
const ids = new Set(jobs.map((j) => j.id));
for (const k of Object.keys(first)) if (!ids.has(k) && first[k] !== 'seed') { /* keep history */ }
fs.writeFileSync(seenPath, JSON.stringify(first));
const cutoff = now.getTime() - 24 * 3600e3;
const weekAgo = new Date(now.getTime() - 7 * 86400e3).toISOString().slice(0, 10);
let fresh = jobs.filter((j) => first[j.id] !== 'seed' && new Date(first[j.id]).getTime() >= cutoff && (!j.posted || j.posted >= weekAgo));
let basis = 'first_seen_24h';
if (!fresh.length) { // أول تشغيل أو يوم هادئ: أحدث الوظائف حسب تاريخ النشر
  const d2 = new Date(now.getTime() - 2 * 86400e3).toISOString().slice(0, 10);
  fresh = jobs.filter((j) => j.posted && j.posted >= d2);
  basis = 'posted_last_2_days';
}
const counts = {};
for (const j of fresh) counts[j.country] = (counts[j.country] || 0) + 1;
// العربية أولًا: كل وظائف العربية الجديدة، ثم يُكمَّل حتى 8 بأحدث وظائف عربية متاحة (غير جديدة) إن لزم
// The highlighted list is only jobs added in the last 24 hours, however few that is (Main, 19 Dec).
// It used to top the Arabic block up with older listings when new Arabic jobs were scarce, which on a
// quiet weekend made most of the digest yesterday's post again - the one thing this digest cannot
// afford. A short block is the truth about a quiet day; the footer total already says how many exist.
const freshIds = new Set(fresh.map((j) => j.id));
const arFresh = fresh.filter((j) => j.lang === 'ar');
const arPick = arFresh.slice(0, 12);
const byC = {};
for (const j of fresh.filter((x) => x.lang !== 'ar')) (byC[j.country] ||= []).push(j);
const enPick = [];
for (let r = 0; enPick.length < 12 && r < 5; r++) for (const c of Object.keys(byC)) if (byC[c][r] && enPick.length < 12) enPick.push(byC[c][r]);
const picked = [...arPick, ...enPick];
const slug = (c) => ({ AE: 'uae', SA: 'saudi', QA: 'qatar', BH: 'bahrain', KW: 'kuwait', OM: 'oman' })[c];
const out = {
  date: today,
  generated_at: now.toISOString(),
  site: BASE + '/',
  basis,
  total_new: fresh.length,
  counts_by_country: counts,
  arabic_count: arPick.length,
  arabic_new_count: arFresh.length,
  items: picked.map((j) => ({ fresh: freshIds.has(j.id), title: j.title, title_ar: '', title_en: j.lang === 'ar' ? '' : j.title, link: `${BASE}/jobs/${j.id}.html`, country_slug: ({AE:'uae',SA:'saudi',QA:'qatar',BH:'bahrain',KW:'kuwait',OM:'oman'})[j.countryCode], company: j.company, country: ({AE:'uae',SA:'saudi',QA:'qatar',BH:'bahrain',KW:'kuwait',OM:'oman'})[j.countryCode], country_ar: j.country, countryCode: j.countryCode, city: j.city, lang: j.lang, posted: j.posted, url: `${BASE}/jobs/${j.id}.html`, original_url: j.applyUrl })),
};
fs.mkdirSync('docs', { recursive: true });
fs.writeFileSync('docs/digest.json', JSON.stringify(out, null, 2));
console.log(out.total_new, basis, picked.length);
