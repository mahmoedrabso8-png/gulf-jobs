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
// Main, 1 Jan 2027: the digest announces jobs a reader can open. Anything held from publishing -
// by hand in data/unpublished.json or by the rate gate in data/publish-hold.json - has no page, so
// announcing it would send the channel to a 404. Read both lists and digest only what is published.
const hidden = new Set(['unpublished.json', 'publish-hold.json'].flatMap((f) => {
  try { return (JSON.parse(fs.readFileSync(`data/${f}`, 'utf8')).items || JSON.parse(fs.readFileSync(`data/${f}`, 'utf8')).ids || []).map((x) => (typeof x === 'string' ? x : x.id)).filter(Boolean); }
  catch { return []; }
}));
const published = jobs.filter((j) => !hidden.has(j.id));
const cutoff = now.getTime() - 24 * 3600e3;
const weekAgo = new Date(now.getTime() - 7 * 86400e3).toISOString().slice(0, 10);
let fresh = published.filter((j) => first[j.id] !== 'seed' && new Date(first[j.id]).getTime() >= cutoff && (!j.posted || j.posted >= weekAgo));
let basis = 'first_seen_24h';
if (!fresh.length) { // أول تشغيل أو يوم هادئ: أحدث الوظائف حسب تاريخ النشر
  const d2 = new Date(now.getTime() - 2 * 86400e3).toISOString().slice(0, 10);
  fresh = published.filter((j) => j.posted && j.posted >= d2);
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
// Main, 26 Dec: newest first, then at most two per source in the twelve. File order alone let one
// employer take seven of twelve slots on 26 Dec (EWOR GmbH, 17 records of 14 co-founder ads), and on a
// quiet day it could lead the digest with a week-old listing. The sort fixes the first problem, the cap
// the second. The cap counts across the whole pick, so one source cannot take two Arabic and two English.
const byPosted = (a, b) => String(b.posted || '').localeCompare(String(a.posted || ''));
const SOURCE_CAP = 2;
const usedSrc = new Map();
// Main, 1 Jan 2027: the cap was per source, and a company walks past it by changing the city in
// each row - Jobs for Humanity posted the same two roles across 13 Saudi cities for two days and
// took most of a digest each time. The key is company + title, so thirteen city variants are one
// entry and one employer cannot take a quarter of the digest. A human was filtering these by hand.
const capKeyOf = (j) => {
  const n = (x) => String(x || '').toLowerCase().replace(/[^\w\u0600-\u06ff ]+/g, ' ').replace(/\s+/g, ' ').trim();
  return (n(j.company) && n(j.title)) ? `${n(j.company)}|${n(j.title)}` : (j.source || j.company || j.id);
};
const take = (j) => {
  const s = capKeyOf(j);
  const n = usedSrc.get(s) || 0;
  if (n >= SOURCE_CAP) return false;
  usedSrc.set(s, n + 1);
  return true;
};
const arFresh = fresh.filter((j) => j.lang === 'ar').sort(byPosted);
const arPick = [];
for (const j of arFresh) { if (arPick.length >= 12) break; if (take(j)) arPick.push(j); }
const byC = {};
for (const j of fresh.filter((x) => x.lang !== 'ar').sort(byPosted)) (byC[j.country] ||= []).push(j);
const enPick = [];
for (let r = 0; enPick.length < 12 && r < 20; r++) for (const c of Object.keys(byC)) { if (enPick.length >= 12) break; const j = byC[c][r]; if (j && take(j)) enPick.push(j); }
const picked = [...arPick, ...enPick];
const slug = (c) => ({ AE: 'uae', SA: 'saudi', QA: 'qatar', BH: 'bahrain', KW: 'kuwait', OM: 'oman' })[c];
const out = {
  date: today,
  generated_at: now.toISOString(),
  site: BASE + '/',
  basis,
  total_new: fresh.length,
  // Main, 26 Dec: the source count the post prints is computed here, from the same snapshot as
  // total_new, never typed into the poster. A quiet day of 12 fresh from 8 sources says 8.
  sources_count: new Set(fresh.map((j) => j.source || j.company || j.id)).size,
  counts_by_country: counts,
  arabic_count: arPick.length,
  arabic_new_count: arFresh.length,
  items: picked.map((j) => ({ fresh: freshIds.has(j.id), title: j.title, title_ar: '', title_en: j.lang === 'ar' ? '' : j.title, link: `${BASE}/jobs/${j.id}.html`, country_slug: ({AE:'uae',SA:'saudi',QA:'qatar',BH:'bahrain',KW:'kuwait',OM:'oman'})[j.countryCode], company: j.company, country: ({AE:'uae',SA:'saudi',QA:'qatar',BH:'bahrain',KW:'kuwait',OM:'oman'})[j.countryCode], country_ar: j.country, countryCode: j.countryCode, city: j.city, lang: j.lang, posted: j.posted, url: `${BASE}/jobs/${j.id}.html`, original_url: j.applyUrl })),
};
fs.mkdirSync('docs', { recursive: true });
fs.writeFileSync('docs/digest.json', JSON.stringify(out, null, 2));
// Main، 1 يناير 2027: الرابط الثابت على الحافة بقي يخدم نسخة 08:26 سبع ساعات بينما الملف في المستودع
// حديث. فنكتب نسخة باسم يحمل وقت التوليد: مسار جديد لا يوجد له كائن مخزَّن، فيصل القارئ إلى بايتات
// طازجة دائمًا. digest.json يبقى نسخة للقارئ البشري، ولا نضيف إعادة توجيه ولا قاعدة كتابة: ملف عادي.
const stamp = String(out.generated_at).replace(/[:]/g, '-');
fs.writeFileSync(`docs/digest-${stamp}.json`, JSON.stringify(out, null, 2));
// نُبقي آخر 48 نسخة فقط: كل تشغيل يكتب واحدة، و48 ساعة تكفي لأي قارئ يحتاج نسخة بعينها.
const old = fs.readdirSync('docs').filter((f) => /^digest-.*\.json$/.test(f)).sort();
for (const f of old.slice(0, Math.max(0, old.length - 48))) fs.unlinkSync(`docs/${f}`);
console.log('digest written:', `docs/digest-${stamp}.json`);
console.log(out.total_new, basis, picked.length);
