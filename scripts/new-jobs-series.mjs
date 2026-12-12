// new-jobs-series.mjs — سلسلة يومية ثابتة: كم إعلانًا ظهر أول مرة في بياناتنا في يوم القاهرة.
// يقيس على أول ظهور عندنا (data/seen.json) لا على تاريخ نشر صاحب العمل، ويسجّل الاثنين معًا.
// التشغيل: node scripts/new-jobs-series.mjs [YYYY-MM-DD ...]   (بلا وسائط = يوم القاهرة الحالي)
import fs from 'node:fs';

const SEEN = JSON.parse(fs.readFileSync('data/seen.json', 'utf8'));
const JOBS = JSON.parse(fs.readFileSync('data/jobs.json', 'utf8'));
const SERIES_PATH = 'data/new-jobs-series.json';

// الدفعة التي أُضيفت في 10 ديسمبر (commit f0d62f9ad): 16 مصدرًا. تُقاس هذه المجموعة وحدها.
const NEW_16 = new Set([
  'Abu Dhabi Golf Club', 'Check Point Software Technologies', 'Clifford Chance', 'Decima International',
  'Jensen Hughes', 'Kpler', 'Namaa', 'Prestige IFA jobs', 'Radisson Hotel Group', 'Scale AI',
  'Talent Dimensions', 'Teneo', 'Turner & Townsend', 'Veolia Environnement', 'dmg events', 'infinitepl',
]);

// مصادر أضافها world.yml تلقائيًا (auto: true) مقابل مصادر اختارها إنسان. العمودان منفصلان حتى
// يبقى الرقم اليومي قابلًا للمقارنة مع ما قبله، ويظهر أثر التوسع التلقائي بدل أن يُدمج فيه.
const SOURCES = fs.existsSync('data/sources.json') ? JSON.parse(fs.readFileSync('data/sources.json', 'utf8')) : [];
const AUTO = new Set((Array.isArray(SOURCES) ? SOURCES : []).filter((x) => x && x.auto).map((x) => String(x.name || x.org || '')));

const cairoDay = (iso) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Cairo' }).format(new Date(iso));
const now = new Date();
const todayCairo = cairoDay(now.toISOString());
// إن عملت اللقطة بعد منتصف الليل بقليل (تأخير في الجدولة) نحسب يوم القاهرة الذي انتهى للتو،
// حتى لا نسجّل يومًا فارغًا ونترك اليوم الفعلي غير مكتمل.
const cairoHour = Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Cairo', hour: '2-digit', hour12: false }).format(now));
const defaultDay = cairoHour < 3 ? cairoDay(new Date(now.getTime() - 86400e3)) : todayCairo;
const dates = process.argv.slice(2).length ? process.argv.slice(2) : [defaultDay];

const series = fs.existsSync(SERIES_PATH) ? JSON.parse(fs.readFileSync(SERIES_PATH, 'utf8')) : { note: '', days: [] };
series.note = 'first_seen_auto = إعلانات من مصادر أضافها world.yml (auto:true). first_seen_human = من مصادر اختارها إنسان. first_seen = أول ظهور للإعلان في data/seen.json (ساعة الخادم UTC، يُنسب إلى يوم القاهرة). posted = تاريخ النشر عند صاحب العمل. max_batch = أكبر عدد إعلانات ظهرت أول مرة في نفس الدقيقة، يكشف دفعات الاستيراد الكبيرة. partial = اليوم لم ينتهِ بعد عند أخذ اللقطة.';

for (const date of dates) {
  const rows = JOBS.filter((j) => SEEN[j.id] && SEEN[j.id] !== 'seed' && cairoDay(SEEN[j.id]) === date);
  const batches = {};
  for (const j of rows) {
    const minute = String(SEEN[j.id]).slice(0, 16);
    batches[minute] = (batches[minute] || 0) + 1;
  }
  const maxBatch = Object.values(batches).reduce((a, b) => Math.max(a, b), 0);
  const maxBatchAt = Object.keys(batches).find((k) => batches[k] === maxBatch) || '';
  const entry = {
    date,
    first_seen: rows.length,
    first_seen_new16: rows.filter((j) => NEW_16.has(j.source)).length,
    first_seen_old: rows.filter((j) => !NEW_16.has(j.source)).length,
    first_seen_auto: rows.filter((j) => AUTO.has(String(j.source || ''))).length,
    first_seen_human: rows.filter((j) => !AUTO.has(String(j.source || ''))).length,
    posted_that_day: JOBS.filter((j) => j.posted === date).length,
    max_batch: maxBatch,
    max_batch_at: maxBatchAt,
    snapshot_at: now.toISOString(),
    partial: date === todayCairo,
  };
  const i = series.days.findIndex((d) => d.date === date);
  if (i >= 0) series.days[i] = entry; else series.days.push(entry);
  console.log(JSON.stringify(entry));
}

series.days.sort((a, b) => a.date.localeCompare(b.date));
fs.writeFileSync(SERIES_PATH, JSON.stringify(series, null, 1));
