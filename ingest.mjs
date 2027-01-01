// ingest.mjs — يسحب وظائف الخليج من مصادر عامة ويحوّلها إلى data/jobs.json
// المصادر: واجهات لوحات الوظائف العامة (Greenhouse / Ashby / Lever / Workable / SmartRecruiters)
// التشغيل: node ingest.mjs
import fs from 'node:fs';
import { decodeJob } from './scripts/entities.mjs';
import path from 'node:path';
import { extraAdapters } from './adapters-extra.mjs';

const ROOT = path.dirname(new URL(import.meta.url).pathname);
const DATA = path.join(ROOT, 'data');
const sources = JSON.parse(fs.readFileSync(path.join(DATA, 'sources.json'), 'utf8'));

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Recruitee returns careers_url on the employer's own custom domain, and for EWOR that domain does not
// serve /o/ paths at all: every one of its 17 records linked to a 404 (checked 26 Dec 2026, three URLs,
// all 404, while https://eworgmbh.recruitee.com/o/<slug> answered 200). The recruitee subdomain always
// serves the same slug, so keep the slug and force the host. Verified on the EWOR board; for a board
// already on its subdomain this is a no-op.
const rcApply = (o, org) => {
  const raw = String(o.careers_url || o.careers_apply_url || '');
  const m = raw.match(/\/o\/([^/?#]+)/);
  return m && org ? `https://${org}.recruitee.com/o/${m[1]}` : raw;
};
// آخر بناء منشور: نعيد استخدام الأوصاف التي عندنا بدل إعادة تنزيلها كل ساعة
const PREV = (() => {
  try {
    const prev = JSON.parse(fs.readFileSync(path.join(DATA, 'jobs.json'), 'utf8'));
    return new Map((Array.isArray(prev) ? prev : []).map((j) => [j.id, j]));
  } catch {
    return new Map();
  }
})();
// Ads used to be stored with at most 40 paragraphs, which cut the end off one ad in three. A stored text of
// exactly that length may be a cut one, so it is read again from the source instead of being reused.
const OLD_CUT = 40;
const MAX_PARAGRAPHS = 400;
const cachedText = (externalId) => {
  const c = PREV.get(jobIdOf(externalId));
  if (!c || !Array.isArray(c.paragraphs) || !c.paragraphs.length || c.paragraphs.length === OLD_CUT) return null;
  return c.expires && c.expires < new Date().toISOString().slice(0, 10) ? null : c;
};
const jobIdOf = (externalId) => String(externalId).replace(/[^a-z0-9]+/gi, '-').toLowerCase();

const COUNTRY_RULES = [
  { code: 'AE', ar: 'الإمارات', kw: ['dubai', 'abu dhabi', 'sharjah', 'ajman', 'ras al khaimah', 'fujairah', 'umm al quwain', 'uae', 'united arab emirates', 'دبي', 'أبوظبي', 'ابوظبي', 'الشارقة', 'الإمارات'] },
  { code: 'SA', ar: 'السعودية', kw: ['riyadh', 'jeddah', 'dammam', 'khobar', 'makkah', 'mecca', 'medina', 'medinah', 'neom', 'jubail', 'abha', 'as sulay', 'sulay', 'saudi', 'ksa', 'الرياض', 'جدة', 'الدمام', 'الخبر', 'مكة', 'المدينة', 'السعودية'] },
  { code: 'KW', ar: 'الكويت', kw: ['kuwait', 'الكويت'] },
  { code: 'QA', ar: 'قطر', kw: ['qatar', 'doha', 'قطر', 'الدوحة'] },
  { code: 'BH', ar: 'البحرين', kw: ['bahrain', 'manama', 'البحرين', 'المنامة'] },
  { code: 'OM', ar: 'عُمان', kw: ['oman', 'muscat', 'عُمان', 'مسقط'] },
];

const CATEGORY_RULES = [
  { id: 'other', kw: ['security guard', 'security officer', 'guard', 'cleaner', 'janitor', 'labourer', 'laborer'] },
  { id: 'admin', kw: ['document controller', 'document control', 'facility coordinator', 'facilities coordinator', 'facility manager', 'facilities manager', 'facility management', 'facilities management', 'facility officer', 'facilities officer'] },
  { id: 'hospitality', kw: ['animator', 'recreation', 'entertainment', 'kids club', 'kid club', 'lifeguard', 'leisure', 'activities coordinator', 'activity coordinator', 'guest experience'] },
  { id: 'engineering', kw: ['facility engineer', 'facilities engineer', 'maintenance engineer', 'maintenance technician'] },
  { id: 'sales', kw: ['commercial manager', 'commercial director', 'commercial project manager', 'commercial property', 'property consultant', 'real estate', 'corporate commercial'] },
  { id: 'tech', kw: ['software', 'developer', 'devops', 'sre', 'backend', 'back end', 'frontend', 'front end', 'full stack', 'fullstack', 'machine learning', 'data engineer', 'data scientist', 'cloud', 'cybersecurity', 'information security', 'it support', 'network engineer', 'systems engineer', 'ios', 'android', 'qa engineer', 'مطور', 'مهندس برمجيات'] },
  { id: 'hr', kw: ['recruiter', 'recruitment', 'talent acquisition', 'human resources', 'hr', 'people operations', 'people partner', 'talent', 'emiratisation', 'saudization', 'توظيف', 'موارد بشرية'] },
  { id: 'beauty', kw: ['beauty', 'beautician', 'salon', 'hairdresser', 'hair stylist', 'hairstylist', 'barber', 'cosmetolog', 'makeup', 'make-up', 'make up artist', 'nail technician', 'lash technician', 'aesthetician', 'spa', 'massage therapist', 'wellness therapist', 'تجميل', 'صالون', 'حلاق'] },
  { id: 'hospitality', kw: ['hotel', 'hospitality', 'outlet', 'restaurant', 'f&b', 'food and beverage', 'food & beverage', 'waiter', 'waitress', 'chef', 'cook', 'kitchen', 'barista', 'bartender', 'hostess', 'host', 'housekeeping', 'front desk', 'front office', 'guest', 'concierge', 'resort', 'villa', 'catering', 'banquet', 'reservations', 'rooms', 'events coordinator', 'groups & events', 'day auditor', 'cashier', 'pool', 'فندق', 'ضيافة', 'مطعم'] },
  { id: 'healthcare', kw: ['nurse', 'nursing', 'doctor', 'physician', 'pharmacist', 'pharmacy', 'clinical', 'medical', 'dentist', 'dental', 'surgeon', 'surgery', 'psychiatr', 'anesth', 'cardi', 'neonat', 'hematolog', 'nephrolog', 'gastroenter', 'pathology', 'podiatr', 'prosthodont', 'oncolog', 'dermatolog', 'pediatric', 'paediatric', 'ophthalm', 'orthopedic', 'urolog', 'neurolog', 'obstetric', 'gynae', 'endocrin', 'physiotherap', 'midwife', 'hospital', 'healthcare', 'ent specialist', 'specialist - ent', 'radiolog', 'therapist', 'patient', 'تمريض', 'طبيب', 'صيدلي'] },
  { id: 'education', kw: ['teacher', 'instructor', 'tutor', 'lecturer', 'professor', 'education', 'curriculum', 'مدرس', 'معلم', 'تعليم'] },
  { id: 'sales', kw: ['sales', 'account executive', 'account manager', 'business development', 'partnership', 'relationship manager', 'merchant acquisition', 'مبيعات', 'تطوير أعمال'] },
  { id: 'finance', kw: ['finance', 'financial', 'accountant', 'accounting', 'accounts payable', 'accounts receivable', 'tax', 'treasury', 'audit', 'payroll', 'controller', 'investment', 'banking', 'credit', 'risk', 'compliance', 'محاسب', 'مالية'] },
  { id: 'marketing', kw: ['marketing', 'growth', 'brand', 'content', 'social media', 'seo', 'communications', 'public relations', 'pr', 'تسويق', 'محتوى'] },
  { id: 'admin', kw: ['administrative', 'administrator', 'admin', 'executive assistant', 'personal assistant', 'office assistant', 'office manager', 'secretary', 'receptionist', 'data entry', 'document controller', 'إداري', 'سكرتير'] },
  { id: 'logistics', kw: ['logistics', 'supply chain', 'warehouse', 'fleet', 'delivery', 'driver', 'procurement', 'purchasing', 'dispatch', 'inventory', 'operations', 'لوجستيات', 'مشتريات', 'عمليات'] },
  { id: 'engineering', kw: ['civil', 'mechanical', 'electrical', 'structural', 'site engineer', 'piping', 'hvac', 'mep', 'instrumentation', 'process engineer', 'petroleum', 'geotechnical', 'quantity surveyor', 'surveyor', 'foreman', 'plumber', 'duct fitter', 'electrician', 'mechanic', 'welder', 'carpenter', 'pipefitter', 'fitter', 'safety', 'hse', 'ehs', 'urban', 'planning', 'stormwater', 'rigger', 'technician', 'inspector', 'inspection', 'qa/qc', 'qc ', 'draughtsman', 'draftsman', 'cad ', 'estimator', 'commissioning', 'scaffold', 'roads', 'highway', 'bridge', 'construction', 'project engineer', 'engineer', 'مدني', 'ميكانيكا', 'كهرباء', 'مهندس'] },
  { id: 'design', kw: ['designer', 'design', 'ux', 'ui', 'creative', 'animator', 'illustrator', 'مصمم', 'تصميم'] },
  { id: 'tech2', kw: ['data', 'platform', 'mobile', 'security', 'architect', 'qa', 'technology', 'it'] },
];

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', '#39': "'", '#x27': "'", '#8217': '’', '#8211': '–', '#8212': '—', '#160': ' ' };

function unescapeHtml(s = '') {
  return String(s)
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(parseInt(d, 10)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITIES[n.toLowerCase()] ?? m);
}

function toParagraphs(html = '') {
  const text = unescapeHtml(unescapeHtml(html))
    .replace(/<\s*br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|li|h[1-6]|tr)>/gi, '\n')
    .replace(/<li[^>]*>/gi, '• ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[ \t\u00a0]+/g, ' ')
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.length > 1);
  return text;
}

const BOILERPLATE = /(is now part of|about us|about tamara|is a leading|was founded|our story|join us in our mission|our mission is|we are on a mission|من نحن|تأسست)/i;

function pickSummary(paras) {
  const useful = paras.filter((p) => p.length > 60 && !BOILERPLATE.test(p));
  return shortText(useful.length ? useful.slice(0, 3) : paras);
}

// ملخص البطاقة: وحدات كاملة من نص صاحب العمل. نأخذ الفقرات/النقاط كاملة، ونمدّد حتى نهاية
// جملة كاملة، ونقطعه عند جملة إذا كانت الفقرة نفسها أطول من الحد. لا نقطع في منتصف جملة أبدًا.
function sentenceCut(t, max = 220) {
  const s = String(t || '').replace(/\s+/g, ' ').trim();
  if (s.length <= max) return s;
  const parts = (s.match(/[^.!?؟]+[.!?؟]+["'”’)\]]*\s*/g) || []).map((x) => x.trim());
  let out = '';
  for (const p of parts) {
    const next = out ? out + ' ' + p : p;
    if (next.length > max && out) break;
    out = next;
    if (out.length >= 100) break;
  }
  if (out.length >= 40 && out.length <= max + 140) return out;
  return '';
}
const TERM = /[.!?؟]["'”’)\]]?$/;
// 1 يناير 2027، Main: محرف من منطقة الاستخدام الخاص (U+F0A7، U+F0B7 — رصاصات خط Symbol) يأتي من نص
// صاحب العمل نفسه، في منتصف السطر غالبًا. كان يُنشر كما هو داخل <li> يرسم رصاصته بنفسه، فيراه القارئ
// نقطة ثانية أو مربعًا فارغًا حسب خط جهازه. التنظيف هنا، عند الإدخال، مرة واحدة: في بداية السطر يُحذف
// مع الفراغ الذي يتركه، وفي منتصفه يصير مسافة واحدة حتى لا تلتصق الكلمتان. الدالة عاطلة عن التكرار:
// بعد أول تمرير لا يبقى محرف تنظّفه.
const normalizePua = (s) => String(s)
  .replace(/(^|\n)[\uE000-\uF8FF]+[ \t]*/g, '$1')
  .replace(/[\uE000-\uF8FF]+[ \t]*/g, ' ');

function summaryFrom(paras, max = 220) {
  const ps = (paras || []).map((p) => String(p).replace(/\s+/g, ' ').trim()).filter(Boolean);
  if (!ps.length) return '';
  if (ps[0].length > max) return sentenceCut(ps[0], max);
  let out = '';
  for (const p of ps) {
    const next = out ? out + ' ' + p : p;
    if (next.length > max && out) break;
    out = next;
    if (out.length >= 100 && TERM.test(out)) break;
    if (out.length > max + 140) break;
  }
  if (/\.(jpe?g|png|gif|webp)\]?$|user-content\/|\]\(/.test(out)) return ''; // بقايا صورة/ماركداون لا تصلح ملخصًا
  if (out.length >= 40 && !TERM.test(out)) {
    // نص كامل لكن صاحبه لم يضع نقطة (نقاط قائمة غالبًا): نُنهيه بنقطة حتى لا يبدو مقطوعًا
    if (/[:：]$/.test(out)) out = out.replace(/[:：]$/, '.');
    else { out = out.replace(/[,،;؛]+$/, ''); if (/[\p{L}\p{N})\]]$/u.test(out)) out += '.'; }
  }
  return out.length >= 40 ? out : '';
}

function shortText(paras, max = 220) {
  return summaryFrom(paras, max);
}

function matchCountry(locationText = '') {
  const s = ' ' + locationText.toLowerCase() + ' ';
  for (const c of COUNTRY_RULES) {
    for (const kw of c.kw) {
      if (/^[a-z ]+$/.test(kw)) {
        if (new RegExp(`(^|[^a-z])${kw}([^a-z]|$)`, 'i').test(s)) return c;
      } else if (s.includes(kw)) return c;
    }
  }
  return null;
}

const kwHit = (t, k) => (/^[a-z ]+$/.test(k) ? new RegExp(`(^|[^a-z])${k}([^a-z]|$)`, 'i').test(t) : t.includes(k));
function matchCategory(title = '') {
  const t = ' ' + title.toLowerCase() + ' ';
  for (const c of CATEGORY_RULES) if (c.kw.some((k) => kwHit(t, k))) return c.id === 'tech2' ? 'tech' : c.id;
  return 'other';
}

// تصنيف احتياطي من نص الإعلان: أكثر فئة تكراراً (حد أدنى 3 إصابات)، بدون القواعد العامة
function matchCategoryDesc(text = '') {
  const t = ' ' + text.toLowerCase().slice(0, 2500) + ' ';
  let best = 'other', bestN = 2;
  for (const c of CATEGORY_RULES) {
    if (c.id === 'other' || c.id === 'tech2') continue;
    const kws = c.kw.filter((k) => k.length > 3);
    const n = kws.reduce((a, k) => a + (kwHit(t, k) ? 1 : 0), 0);
    if (n > bestN) { best = c.id; bestN = n; }
  }
  return best;
}

// عمر الإعلان الأقصى بالأيام: الأقدم يُستبعد من القوائم والخريطة والصفحات
const MAX_AGE_DAYS = 90;
const ageDays = (d) => (d ? (Date.now() - new Date(d).getTime()) / 864e5 : 0);
// نافذة الظهور الداخلية: بيانات لنا فقط، ولا تُنشر أبدًا كموعد إغلاق في الـ markup.
const todayIso = new Date().toISOString().slice(0, 10);
const addDaysIso = (iso, n) => { const d = new Date((iso || todayIso) + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const reviewUntilOf = (posted) => { const w = addDaysIso(posted || todayIso, 60); return w > todayIso ? w : addDaysIso(todayIso, 30); };
// عنوان يشير لمنطقة خارج الخليج بدون ذكر أي بلد خليجي = إعلان لا يخص الخليج
const OTHER_REGION = /(north america|\busa\b|\bu\.s\.|united states|\bcanada\b|\beurope\b|\bemea\b(?!.*(uae|saudi))|\bapac\b|latam|\bindia\b|\bpakistan\b|\buk\b|united kingdom)/i;
// إعلان عن بعد يطلب حق العمل أو أوراق التوظيف أو ساعات العمل الأمريكية = سوق أمريكي لا يخص الخليج
const US_ONLY_BODY = [
  /\b(must be|only|currently|you are)\s+(a\s+)?(us|u\.s\.)[- ]based\b/i,
  /\b(us|u\.s\.)[- ]based (candidates|applicants|residents|only)\b/i,
  /\bauthori[sz]ed to work in the (us|u\.s\.|united states)\b/i,
  /\bwork authori[sz]ation in the (us|u\.s\.|united states)\b/i,
  /\b(must|required to) (live|reside) in the (us|u\.s\.|united states)\b/i,
  /\bcurrently reside in\b/i,
  /\b(reside|residing|located|based|live|living)\b[^.]{0,100}\b(AL|AK|AZ|AR|CA|CO|CT|DE|FL|GA|HI|ID|IL|IN|IA|KS|KY|LA|ME|MD|MA|MI|MN|MS|MO|MT|NE|NV|NH|NJ|NM|NY|NC|ND|OH|OK|OR|PA|RI|SC|SD|TN|TX|UT|VT|VA|WA|WV|WI|WY)\b/,
  /\b(w-?2|1099)\b/i,
  /\b(us citizenship|green card|e-verify|state licensure|p&c license|property and casualty)\b/i,
  /\b(us only|united states only|remote \(us\)|remote, us|remote - us)\b/i,
  /\b(us (eastern|central|pacific|mountain) (hours|time)|est hours|pst hours|us time zones?)\b/i,
];
const isUsOnly = (t) => US_ONLY_BODY.some((re) => re.test(t));
// إعلان عن بعد يحدد موقعه في دولة خارج الخليج
const NON_GULF_LOC = /\b(location|located|based|remote)[^.\n]{0,24}?\b(brazil|brasil|mexico|m\u00e9xico|argentina|colombia|chile|peru|guatemala|venezuela|ecuador|bolivia|uruguay|paraguay|spain|espa\u00f1a|portugal|italy|italia|france|germany|poland|romania|ukraine|russia|netherlands|belgium|switzerland|austria|sweden|norway|denmark|finland|ireland|greece|israel|philippines|vietnam|indonesia|malaysia|thailand|singapore|south africa|nigeria|kenya|pakistan|bangladesh|sri lanka|india|japan|korea|china|australia|new zealand|canada|united states|usa)\b/i;

// إعلان يذكر سوقًا خارج الخليج في عنوانه أو موقعه = لا يخص الخليج
// علامة سوق أمريكي بحروف كبيرة فقط (US / USA) لتجنّب الخلط مع ضمير us
const NON_GULF_MARKET_UC = /(^|[\s(,\-/])(US|USA|U\.S\.)([\s),\-/]|$)/;
const NON_GULF_MARKET = /\b(brazil|brasil|mexico|m\u00e9xico|argentina|colombia|chile|peru|spain|espa\u00f1a|portugal|italy|italia|france|germany|poland|romania|philippines|vietnam|indonesia|malaysia|thailand|south africa|nigeria|kenya|pakistan|bangladesh|sri lanka|india|japan|korea|china|australia|new zealand|netherlands|belgium|switzerland|austria|sweden|norway|denmark|finland|ireland|greece|israel|ukraine|russia|czech|hungary|turkey|guatemala|venezuela|ecuador|bolivia|uruguay|paraguay|dominican republic)\b/i;
const GULF_WORD = /(uae|emirates|dubai|abu dhabi|saudi|ksa|riyadh|jeddah|qatar|doha|kuwait|bahrain|oman|muscat|gcc|mena|middle east)/i;
// الموقع المعلن دولة، لكن نص الإعلان يصف منشأة في دولة خليجية أخرى
function descCountryMismatch(country, text) {
  const t = ' ' + text.toLowerCase() + ' ';
  const count = (c) => c.kw.filter((k) => /^[a-z ]+$/.test(k)).reduce((n, k) => n + (t.match(new RegExp(`(^|[^a-z])${k}([^a-z]|$)`, 'g')) || []).length, 0);
  const own = count(country);
  if (own > 0) return false;
  return COUNTRY_RULES.some((c) => c.code !== country.code && count(c) >= 2);
}

const TYPE_AR = {
  fulltime: 'دوام كامل', full_time: 'دوام كامل', 'full-time': 'دوام كامل', permanent: 'دوام كامل',
  parttime: 'دوام جزئي', part_time: 'دوام جزئي', 'part-time': 'دوام جزئي',
  contract: 'عقد', temporary: 'عقد', internship: 'تدريب', intern: 'تدريب', freelance: 'عمل حر',
};

function normType(v, remote) {
  if (remote) return 'عن بعد';
  const k = String(v || '').toLowerCase().replace(/\s+/g, '');
  return TYPE_AR[k] || 'دوام كامل';
}

async function getJson(url, timeoutMs = 25000, plainUA = false) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: ctrl.signal, headers: plainUA ? {} : { 'user-agent': 'GulfJobsAggregator/1.0 (+https://github.com/mahmoedrabso8-png/gulf-jobs)' } });
    if (!res.ok) throw Object.assign(new Error(`${res.status} ${res.statusText}`), { retryAfter: Number(res.headers.get('retry-after')) || 0 });
    return await res.json();
  } finally {
    clearTimeout(t);
  }
}

const addrOf = (street, region, postal) => {
  const o = {};
  if (street && String(street).trim().length > 3) o.street = String(street).trim();
  if (region && String(region).trim().length > 1) o.region = String(region).trim();
  if (postal && /^[A-Za-z0-9 -]{3,10}$/.test(String(postal).trim())) o.postal = String(postal).trim();
  return Object.keys(o).length ? o : undefined;
};
const UNIT = { year: 'YEAR', yearly: 'YEAR', annual: 'YEAR', 'per-year-salary': 'YEAR', '1 year': 'YEAR', month: 'MONTH', monthly: 'MONTH', 'per-month-salary': 'MONTH', '1 month': 'MONTH', hour: 'HOUR', hourly: 'HOUR', 'per-hour-wage': 'HOUR', '1 hour': 'HOUR', week: 'WEEK', day: 'DAY' };
// Some sources hand us a salary as a sentence rather than a range object: Remotive sends strings like
// "$35,3k- $52k", "OTE $25k - $35k", "$50-$75 /hour". Parse only what the string states: a currency, at
// least one amount, and a period. No period means no unit, and no unit means no baseSalary - a guessed
// unit would be an invented number, which is the one thing this site does not do.
const CURRENCY = { '$': 'USD', '€': 'EUR', '£': 'GBP', usd: 'USD', eur: 'EUR', gbp: 'GBP', aed: 'AED', sar: 'SAR', kwd: 'KWD', qar: 'QAR', egp: 'EGP' };
const PERIOD = [[/\/\s*(hour|hr)\b|per hour|hourly/i, 'HOUR'], [/\/\s*month\b|per month|monthly/i, 'MONTH'], [/\/\s*year\b|per year|per annum|annual|yearly/i, 'YEAR'], [/\/\s*day\b|per day|daily/i, 'DAY'], [/\/\s*week\b|per week|weekly/i, 'WEEK']];
const amount = (t) => {
  const m = String(t).toLowerCase().replace(/\s/g, '').match(/^(\d+(?:[.,]\d+)?)(k)?$/);
  if (!m) return 0;
  const n = Number(m[1].replace(',', '.'));
  return Math.round((m[2] ? n * 1000 : n) * 100) / 100;
};
const payFromText = (raw) => {
  const t = String(raw || '');
  if (!t.trim()) return undefined;
  const curKey = (t.match(/\b(usd|eur|gbp|aed|sar|kwd|qar|egp)\b/i) || [])[1] || (t.match(/[$€£]/) || [])[0];
  const cur = CURRENCY[String(curKey || '').toLowerCase()] || CURRENCY[curKey];
  if (!cur) return undefined;
  const unit = (PERIOD.find(([re]) => re.test(t)) || [])[1];
  if (!unit) return undefined;
  const nums = (t.replace(/[^\d.,k\s-–]/gi, ' ').match(/\d+(?:[.,]\d+)?k?/gi) || []).map(amount).filter((n) => n > 0);
  if (!nums.length) return undefined;
  const min = Math.min(...nums), max = Math.max(...nums);
  return { min, max, cur, unit };
};

const payOf = (c, kind) => {
  if (!c) return undefined;
  let min, max, cur, unit;
  if (kind === 'ashby') { min = c.minValue; max = c.maxValue; cur = c.currencyCode; unit = UNIT[String(c.interval || '').toLowerCase()]; }
  else if (kind === 'lever') { min = c.min; max = c.max; cur = c.currency; unit = UNIT[String(c.interval || '').toLowerCase()]; }
  else { min = Number(c.min); max = Number(c.max); cur = c.currency; unit = UNIT[String(c.period || '').toLowerCase()]; }
  min = Number(min) || 0; max = Number(max) || 0;
  if (!cur || !unit || !(min || max)) return undefined;
  return { min: min || max, max: max || min, cur: String(cur).toUpperCase(), unit };
};

// ---------- المحوّلات ----------
const adapters = {
  async greenhouse(src) {
    const d = await getJson(`https://boards-api.greenhouse.io/v1/boards/${src.org}/jobs?content=true`);
    return (d.jobs || []).map((j) => ({
      externalId: `gh:${src.org}:${j.id}`,
      title: j.title,
      company: src.name || src.org,
      location: j.location?.name || (j.offices || []).map((o) => o.name).join(', '),
      department: (j.departments || [])[0]?.name || '',
      type: 'دوام كامل',
      remote: /remote/i.test(j.location?.name || ''),
      posted: (j.updated_at || '').slice(0, 10),
      expires: String(j.application_deadline || '').slice(0, 10),
      applyUrl: j.absolute_url,
      paragraphs: toParagraphs(j.content),
      salary: '',
    }));
  },

  async ashby(src) {
    const d = await getJson(`https://api.ashbyhq.com/posting-api/job-board/${src.org}?includeCompensation=true`);
    return (d.jobs || []).map((j) => {
      const extra = (j.secondaryLocations || []).map((l) => l.location).filter(Boolean);
      const loc = [j.location, ...extra].filter(Boolean).join(' / ');
      const comp = j.compensation?.compensationTierSummary || j.compensation?.summary || '';
      return {
        externalId: `ashby:${src.org}:${j.id}`,
        title: j.title,
        company: src.name || src.org,
        location: loc,
        department: j.department || j.team || '',
        type: normType(j.employmentType, j.isRemote),
        remote: !!j.isRemote,
        posted: (j.publishedAt || '').slice(0, 10),
        closed: j.isListed === false,
        applyUrl: j.applyUrl || j.jobUrl,
        paragraphs: j.descriptionPlain ? String(j.descriptionPlain).split('\n').map((s) => s.trim()).filter(Boolean) : toParagraphs(j.descriptionHtml),
        salary: comp,
        addr: addrOf(j.address?.postalAddress?.streetAddress, j.address?.postalAddress?.addressRegion, j.address?.postalAddress?.postalCode),
        pay: payOf((j.compensation?.summaryComponents || []).find((c) => /salary/i.test(c.compensationType || '') && (c.minValue || c.maxValue)), 'ashby'),
      };
    });
  },

  async lever(src) {
    const d = await getJson(`https://api.lever.co/v0/postings/${src.org}?mode=json`);
    return (d || []).map((j) => ({
      externalId: `lever:${src.org}:${j.id}`,
      title: j.text,
      company: src.name || src.org,
      location: j.categories?.location || '',
      department: j.categories?.team || '',
      type: normType(j.categories?.commitment, /remote/i.test(j.categories?.location || '')),
      remote: /remote/i.test(j.categories?.location || ''),
      posted: j.createdAt ? new Date(j.createdAt).toISOString().slice(0, 10) : '',
      applyUrl: j.hostedUrl || j.applyUrl,
      paragraphs: (j.descriptionPlain ? [j.descriptionPlain] : toParagraphs(j.description)).concat(
        (j.lists || []).flatMap((l) => [l.text, ...(l.content || '').split('\n')])
      ).flatMap((s) => String(s).split('\n')).map((s) => s.replace(/<[^>]+>/g, '').trim()).filter(Boolean),
      salary: '',
      pay: payOf(j.salaryRange, 'lever'),
    }));
  },

  async workable(src) {
    const d = await getJson(`https://apply.workable.com/api/v1/widget/accounts/${src.org}?details=true`, 25000, true);
    const hasAr = (t) => /[\u0600-\u06FF]/.test(t || '');
    const list = (d.jobs || []).filter((j) => !src.arabicOnly || hasAr(j.title) || hasAr(String(j.description || '').replace(/<[^>]+>/g, ' ').slice(0, 800)));
    return list.map((j) => ({
      externalId: `wk:${src.org}:${j.shortcode}`,
      title: j.title,
      company: src.name || src.org,
      location: [j.city, j.country].filter(Boolean).join(', '),
      department: j.department || '',
      type: normType(j.type, j.telecommuting),
      remote: !!j.telecommuting,
      posted: (j.created_at || '').slice(0, 10),
      applyUrl: j.url || j.shortlink,
      paragraphs: toParagraphs(j.description),
      salary: '',
      addr: addrOf('', j.state, ''),
    }));
  },

  async recruitee(src) {
    const d = await getJson(`https://${src.org}.recruitee.com/api/offers/`);
    return (d.offers || []).map((j) => ({
      externalId: `rc:${src.org}:${j.id}`,
      title: j.title,
      company: src.name || j.company_name || src.org,
      location: j.location || [j.city, j.country].filter(Boolean).join(', '),
      department: j.department || '',
      type: normType(j.employment_type, /remote/i.test(j.location || '')),
      remote: /remote/i.test(j.location || ''),
      posted: (j.created_at || '').slice(0, 10),
      closed: !!j.status && String(j.status).toLowerCase() !== 'published',
      expires: String(j.close_at || '').slice(0, 10),
      applyUrl: rcApply(j, src.org),
      paragraphs: toParagraphs([j.description, ...(Array.isArray(j.requirements) ? j.requirements : [])].join('\n')),
      salary: '',
      addr: addrOf('', j.state_name, j.postal_code),
      pay: payOf(j.salary, 'recruitee'),
    }));
  },

  async smartrecruiters(src) {
    const GULF_CC = [['ae', 'United Arab Emirates'], ['sa', 'Saudi Arabia'], ['kw', 'Kuwait'], ['qa', 'Qatar'], ['bh', 'Bahrain'], ['om', 'Oman']];
    const MAX = Number(process.env.SMARTRECRUITERS_MAX || 3000);
    const DETAIL_MAX = Number(process.env.SMARTRECRUITERS_DETAIL_MAX || 4000);
    const BUDGET_S = Number(process.env.SMARTRECRUITERS_BUDGET_S || 240);
    const SMALL_BOARD = 400;
    const t0 = Date.now();
    const meta = { totalFound: 0, gulfFound: 0, pages: 0, details: 0, http429: 0, httpErr: 0, truncated: false };
    const byId = new Map();
    // 14 ديسمبر: نسجّل موقع كل إعلان في الاستعلام الذي جاء منه (الدولة والترتيب)،
    // ليصير ممكنًا اختبار ما إذا كانت الإعلانات المختفية تتركّز في آخر القائمة أم لا. تغيير في التقرير فقط.
    const rankMap = new Map();
    const add = (rows, cc = '', base = 0) => {
      let i = 0;
      for (const j of rows || []) {
        i++;
        if (j && j.id && !byId.has(j.id)) { byId.set(j.id, j); rankMap.set(j.id, [cc || 'global', base + i]); }
      }
    };
    const outOfTime = () => Date.now() - t0 > BUDGET_S * 1000;
    const page = async (qs) => {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 20000);
      try {
        const res = await fetch(`https://api.smartrecruiters.com/v1/companies/${src.org}/postings?${qs}`, {
          signal: ctrl.signal,
          headers: { 'user-agent': 'GulfJobsAggregator/1.0 (+https://github.com/mahmoedrabso8-png/gulf-jobs)' },
        });
        if (res.status === 429) meta.http429++;
        if (!res.ok) { meta.httpErr++; throw new Error(`${res.status} ${res.statusText}`); }
        return await res.json();
      } finally {
        clearTimeout(t);
      }
    };
    // يجيب بقية صفحات استعلام واحد بالتوازي (٤ في الوقت نفسه)، بحد أقصى MAX لكل مصدر
    const restOf = async (qs, total) => {
      const want = Math.min(Math.ceil(total / 100), Math.ceil(MAX / 100), 40);
      const offs = [];
      for (let i = 1; i < want; i++) offs.push(i * 100);
      const out = [];
      let idx = 0;
      const worker = async () => {
        while (idx < offs.length) {
          if (outOfTime()) { meta.truncated = true; return; }
          const o = offs[idx++];
          try {
            const d = await page(`${qs}&offset=${o}`);
            meta.pages++;
            add(d.content, (qs.match(/country=([a-z]{2})/) || [, ''])[1], o);
            out.push(...(d.content || []));
          } catch (e) {
            if (meta.httpErr >= 5) { meta.truncated = true; return; }
          }
        }
      };
      await Promise.all(Array.from({ length: Math.min(4, offs.length) }, worker));
      return out;
    };

    // الصفحة الأولى عموماً: تعطينا totalFound وأحدث ١٠٠ إعلان (تشمل ما بلا دولة)
    try {
      const d = await page('limit=100&offset=0');
      meta.totalFound = d.totalFound || 0;
      meta.pages++;
      add(d.content);
      if (meta.totalFound <= SMALL_BOARD) {
        // لوحة صغيرة: كل الإعلانات تُقرأ كاملة بلا سقف، فلا داعي لاستعلامات الدول
        add(await restOf('limit=100', meta.totalFound));
      } else {
        // لوحة كبيرة: نجلب كل دولة خليجية على حدة حتى totalFound، بلا سقف ٢٠٠
        const firsts = await Promise.all(GULF_CC.map(async ([cc]) => {
          try {
            const r = await page(`limit=100&offset=0&country=${cc}`);
            meta.pages++;
            add(r.content, cc, 0);
            meta.gulfFound += r.totalFound || (r.content || []).length;
            return [cc, r.totalFound || 0];
          } catch (e) {
            return [cc, 0];
          }
        }));
        await Promise.all(firsts.map(([cc, total]) => (total > 100 ? restOf(`limit=100&country=${cc}`, total) : [])));
      }
    } catch (e) {
      meta.httpErr++;
      // Nothing could be read: say so, instead of returning an empty board that looks like "no jobs".
      if (!byId.size) throw e;
    }

    meta.ranks = Object.fromEntries(rankMap);
    const gulfName = (cc) => (GULF_CC.find(([c]) => c === cc) || [])[1] || '';
    const rows = [];
    for (const j of byId.values()) {
      const cc = String(j.location?.country || '').toLowerCase();
      rows.push({
        externalId: `sr:${src.org}:${j.id}`,
        title: j.name,
        company: src.name || j.company?.name || src.org,
        location: [j.location?.city, gulfName(cc) || j.location?.country].filter(Boolean).join(', '),
        department: j.department?.label || '',
        type: normType(j.typeOfEmployment?.label, false),
        remote: !!j.location?.remote,
        posted: (j.releasedDate || '').slice(0, 10),
        applyUrl: `https://jobs.smartrecruiters.com/${src.org}/${j.id}`,
        paragraphs: [],
        srRef: j.ref,
        srCountry: cc,
        salary: '',
        addr: addrOf(j.location?.address, j.location?.region, j.location?.postalCode),
      });
    }

    // الأوصاف: نعيد استخدام ما عندنا من البناء السابق، وننزّل الباقي فقط لإعلانات الخليج
    const roleSeen = new Set();
    let work = [];
    for (const r of rows) {
      const cached = cachedText(r.externalId);
      if (cached) {
        r.paragraphs = cached.paragraphs;
        r.srRef = null;
        continue;
      }
      if (!GULF_CC.some(([c]) => c === r.srCountry)) continue;
      if (r.posted && ageDays(r.posted) > MAX_AGE_DAYS) continue;
      const rk = [r.company, r.title, (r.location || '').split(',')[0]].map((x) => String(x || '').toLowerCase().replace(/\s+/g, ' ').trim()).join('|');
      if (roleSeen.has(rk)) continue;
      roleSeen.add(rk);
      work.push(r);
    }
    if (work.length > DETAIL_MAX) {
      meta.detailSkipped = work.length - DETAIL_MAX;
      work = work.slice(0, DETAIL_MAX);
      meta.truncated = true;
    }
    let cursor = 0;
    let fails = 0;
    const worker = async () => {
      while (cursor < work.length) {
        if (Date.now() - t0 > BUDGET_S * 2000) { meta.truncated = true; return; }
        const r = work[cursor++];
        try {
          const d = await getJson(r.srRef, 15000);
          const secs = d.jobAd?.sections || {};
          r.paragraphs = ['companyDescription', 'jobDescription', 'qualifications', 'additionalInformation']
            .flatMap((k) => (secs[k]?.text ? [secs[k].title || '', ...toParagraphs(secs[k].text)] : []))
            .filter(Boolean);
          r.srRef = null;
          fails = 0;
          meta.details++;
        } catch (e) {
          if (/^429/.test(String(e.message || ''))) { meta.http429++; await sleep(800); }
          if (++fails >= 8) { meta.truncated = true; return; }
        }
      }
    };
    await Promise.all(Array.from({ length: 8 }, worker));
    return { rows, meta };
  },

  async remotive() {
    const d = await getJson('https://remotive.com/api/remote-jobs?limit=100');
    return (d.jobs || []).map((j) => ({
      externalId: `rem:${j.id}`,
      title: unescapeHtml(j.title || ''),
      company: unescapeHtml(j.company_name || ''),
      location: j.candidate_required_location || 'Worldwide',
      department: j.category || '',
      type: 'عن بعد',
      remote: true,
      posted: (j.publication_date || '').slice(0, 10),
      applyUrl: j.url,
      paragraphs: toParagraphs(j.description || ''),
      salary: j.salary || '',
      pay: payFromText(j.salary),
      allowGlobalRemote: true,
    }));
  },

  async jobicy(src) {
    const geo = encodeURIComponent(src.org || 'anywhere');
    const d = await getJson(`https://jobicy.com/api/v2/remote-jobs?count=50&geo=${geo}`);
    return (d.jobs || []).map((j) => ({
      externalId: `jcy:${j.id}`,
      title: unescapeHtml(j.jobTitle || ''),
      company: unescapeHtml(j.companyName || ''),
      location: j.jobGeo || 'Anywhere',
      department: Array.isArray(j.jobIndustry) ? j.jobIndustry.join(', ') : (j.jobIndustry || ''),
      type: 'عن بعد',
      remote: true,
      posted: (j.pubDate || '').slice(0, 10),
      applyUrl: j.url,
      paragraphs: toParagraphs(j.jobDescription || j.jobExcerpt || ''),
      salary: '',
      allowGlobalRemote: true,
    }));
  },

  async himalayas() {
    const d = await getJson('https://himalayas.app/jobs/api?limit=80');
    return (d.jobs || []).map((j) => {
      const locs = Array.isArray(j.locationRestrictions) ? j.locationRestrictions : [];
      const locStr = locs.length ? locs.join(', ') : 'Worldwide';
      const postedIso = typeof j.pubDate === 'number' ? new Date(j.pubDate * 1000).toISOString().slice(0, 10) : String(j.pubDate || '').slice(0, 10);
      return {
        externalId: `him:${j.guid || j.companySlug + '-' + j.title}`,
        title: unescapeHtml(j.title || ''),
        company: unescapeHtml(j.companyName || ''),
        location: locStr,
        department: (j.categories || [])[0] || '',
        type: 'عن بعد',
        remote: true,
        posted: postedIso,
        applyUrl: j.applicationLink || j.guid,
        paragraphs: toParagraphs(j.description || j.excerpt || ''),
        salary: j.minSalary && j.currency ? `${j.minSalary}${j.maxSalary ? '-' + j.maxSalary : ''} ${j.currency}` : '',
        allowGlobalRemote: true,
      };
    });
  },
};

Object.assign(adapters, extraAdapters({ toParagraphs, unescapeHtml, normType, cachedText, tooOld: (d) => !!d && ageDays(d) > MAX_AGE_DAYS }));

const NON_TARGET_LANG = [
  // Portuguese
  /[\u00e3\u00f5\u00e7]|\b(voc\u00ea|nossa|nosso|equipe|experi\u00eancia|atua\u00e7\u00e3o|vagas?|requisitos|benef\u00edcios|est\u00e1|tamb\u00e9m|s\u00eanior|pleno|desenvolvedor|engenheiro|trabalho|empresa|sal\u00e1rio|jornada)\b/gi,
  // Spanish
  /[\u00f1\u00bf\u00a1]|\b(arquitecto|soluciones|desarrollador|conocimientos|valorable|valorar\u00e1|empresa|puesto|ofrecemos|funciones|buscamos|procuramos|salario|jornada|titulaci\u00f3n|imprescindible|a\u00f1os de experiencia|experiencia|equipo)\b/gi,
  // German
  /\b(wir suchen|erfahrung|unternehmen|kenntnisse|gehalt|bewerbung|stelle|aufgaben)\b/gi,
  // French
  /\b(nous recherchons|exp\u00e9rience|entreprise|salaire|poste|cdi|comp\u00e9tences)\b/gi,
  // Italian
  /\b(cerchiamo|azienda|esperienza|offerta|requisiti|competenze|stipendio)\b/gi,
  // Vietnamese
  /[\u0103\u00e2\u0111\u00ea\u00f4\u01a1\u01b0]/gi,
];

function isNonTargetLang(text, min = 2) {
  return NON_TARGET_LANG.some((re) => (text.match(re) || []).length >= min);
}

// لغة نص الإعلان. الكشف القديم كان يسأل «هل فيه عربي؟» فقط، فيعود كل إعلان غير عربي
// «إنجليزيًا» حتى لو كان منشورًا بالروسية. الآن نميّز الروسية عندما يغلب الحرف السيريلي.
function langOf(text) {
  const s = String(text || '').slice(0, 6000);
  if (/[\u0600-\u06FF]/.test(s)) return 'ar';
  const cy = (s.match(/[\u0400-\u04FF]/g) || []).length;
  const la = (s.match(/[A-Za-z]/g) || []).length;
  // الصينية واليابانية والكورية كانت تُوسم «إنجليزية» لأن الكاشف لم يسأل عنها.
  const cjk = (s.match(/[\u3000-\u303F\u4E00-\u9FFF\u3040-\u30FF\uAC00-\uD7AF]/g) || []).length;
  if (cjk >= 150 && cjk / ((cjk + la + cy) || 1) >= 0.15) return 'zh';
  return cy > 100 && cy / ((cy + la) || 1) >= 0.4 ? 'ru' : 'en';
}

const GLOBAL_REMOTE_OK = /\b(worldwide|anywhere|global|mena|middle east|emea|international)\b/i;
// A remote ad that names a US state, a US licence, US working hours or a non-Arabic language
// skill is for another market: it stays off a Gulf site even when the feed calls it "worldwide".
const US_STATES = 'alabama|alaska|arizona|arkansas|california|colorado|connecticut|delaware|florida|hawaii|idaho|illinois|indiana|iowa|kansas|kentucky|louisiana|maine|maryland|massachusetts|michigan|minnesota|mississippi|missouri|montana|nebraska|nevada|new hampshire|new jersey|new mexico|new york|north carolina|north dakota|ohio|oklahoma|oregon|pennsylvania|rhode island|south carolina|south dakota|tennessee|texas|utah|vermont|virginia|washington state|west virginia|wisconsin|wyoming';
const REMOTE_FOREIGN_TITLE = new RegExp(`\\b(${US_STATES})\\b|\\b(LPC|LCSW|LCDC|LMFT|LMHC|LPCC|PMHNP|NCLEX|CPA license)\\b|\\(([a-z]+ )?(german|french|spanish|portuguese|italian|dutch|polish|japanese|korean|mandarin|chinese|russian|turkish|hindi|swedish|norwegian|danish|finnish|czech|hungarian|greek|hebrew|vietnamese|thai|indonesian)[ -]?speak`, 'i');
const REMOTE_FOREIGN_BODY = /\b(licensed in (the state of )?[A-Z][a-z]+|state licensure|must (reside|live|be located) in the (us|u\.s\.|united states|uk|eu|european union)|(us|u\.s\.|eastern|pacific|central) (time zone|business hours|hours)|\b(EST|PST|CST|MST)\b (hours|time zone)|w-2 employee|1099 contractor|401\(k\)|us citizens? only|authorized to work in the (us|u\.s\.|united states))/i;
// "(m/f/d)" / "(m/w/d)" mark German-market ads
const DE_MARKET = /\((m|w|f|d)\s*\/\s*(m|w|f|d)\s*\/\s*(m|w|f|d|x)\)/i;
const NON_ARABIC_INTERPRETER = (t) => /\b(interpreter|translator|linguist)\b/i.test(t) && !/\barab/i.test(t);
const remoteForeign = (title, body) => DE_MARKET.test(title) || REMOTE_FOREIGN_TITLE.test(title) || NON_ARABIC_INTERPRETER(title) || REMOTE_FOREIGN_BODY.test(body);
const GLOBAL_REMOTE_BLOCK = /\b(usa|us only|united states|canada|uk only|europe only|eu only|latam|latin america|argentina|brazil|germany|france|spain|poland|australia|india only)\b/i;

// رابط لوحة صاحب العمل نفسه على نظام التوظيف الذي نشر عليه الإعلان (sameAs في JobPosting)
const boardUrlOf = (src) => {
  const org = encodeURIComponent(src.org);
  switch (src.type) {
    case 'greenhouse': return `https://boards.greenhouse.io/${org}`;
    case 'ashby': return `https://jobs.ashbyhq.com/${org}`;
    case 'lever': return `https://jobs.lever.co/${org}`;
    case 'workable': return `https://apply.workable.com/${org}/`;
    case 'recruitee': return `https://${org}.recruitee.com/`;
    case 'smartrecruiters': return `https://jobs.smartrecruiters.com/${org}`;
    case 'oracle': return `https://${src.host}/hcmUI/CandidateExperience/en/sites/${src.site}/jobs`;
    case 'teamtailor': return `https://${org}.teamtailor.com/jobs`;
    case 'zoho': return `https://${org}.zohorecruit.com/jobs/Careers`;
    default: return '';
  }
};

// ---------- التشغيل ----------
const report = { runAt: new Date().toISOString(), sources: [], jobs: 0, byCountry: {} };
// من 14 ديسمبر: لكل إعلان يسقط في هذا التشغيل نسجّل المرحلة التي أسقطته، لنعرف بالأسم ما يجعل الإعلان يختفي ويعود بين بناء وآخر.
const drops = {};
const jid = (j) => String(j.externalId || '').replace(/[^a-z0-9]+/gi, '-').toLowerCase();
// نحتاج مرحلة الإسقاط فقط للإعلانات التي كانت منشورة في البناء السابق؛ تسجيل
// كل ما يُسقط يضخّم الملف إلى مليوني بايت بلا فائدة، فنقصره على ما يهم التشخيص.
const prevPublishedIds = (() => {
  try { return new Set((JSON.parse(fs.readFileSync(path.join(DATA, 'jobs.json'), 'utf8')) || []).map((j) => j.id)); }
  catch { return new Set(); }
})();
const seen = new Set();
const seenRole = new Set();
const jobs = [];

const ONLY = (process.env.ONLY_SOURCES || '').split(',').map((x) => x.trim()).filter(Boolean);
const activeSources = ONLY.length ? sources.filter((s) => ONLY.includes(`${s.type}:${s.org}`)) : sources;

// A source that cannot be read this time has not closed its jobs. On 22 Dec Workable answered 429 to 138 boards in
// one run and 1,460 open jobs left the site. The jobs of such a source are carried over from the last build, for at
// most CARRY_HOURS; a board that is gone (404/410) is not carried.
const CARRY_HOURS = 48;
const prevFailing = (() => {
  try { return new Map((JSON.parse(fs.readFileSync(path.join(DATA, 'ingest-report.json'), 'utf8')).sources || []).filter((x) => x.failingSince).map((x) => [x.source, x.failingSince])); } catch { return new Map(); }
})();
const prevBySource = new Map();
for (const j of PREV.values()) { if (!j.sourceUrl) continue; if (!prevBySource.has(j.sourceUrl)) prevBySource.set(j.sourceUrl, []); prevBySource.get(j.sourceUrl).push(j); }
const roleKeyOf = (company, title, location) => [company, title, (location || '').split(',')[0]].map((x) => String(x || '').toLowerCase().replace(/\s+/g, ' ').trim()).join('|');
function carryOver(src, line) {
  line.failingSince = prevFailing.get(line.source) || report.runAt;
  if (/^(404|410)\b/.test(line.error) || Date.parse(report.runAt) - Date.parse(line.failingSince) > CARRY_HOURS * 36e5) return;
  for (const j of prevBySource.get(boardUrlOf(src)) || []) {
    const key = String(j.applyUrl || '').split('?')[0];
    if (!key || seen.has(key) || (j.posted && ageDays(j.posted) > MAX_AGE_DAYS)) continue;
    seen.add(key);
    jobs.push({ ...j, _role: roleKeyOf(j.company, j.title, j.city), _line: report.sources.length });
    line.kept++;
    line.carried = (line.carried || 0) + 1;
    if (j.countryCode) report.byCountry[j.country] = (report.byCountry[j.country] || 0) + 1;
  }
}
// When a host says "too many requests" we wait and ask once more; after three boards in a row still refused we stop
// asking that host until the next run.
const refusedInARow = {};
async function readSource(adapter, src) {
  if ((refusedInARow[src.type] || 0) >= 3) throw new Error(`429 not asked again this run (${src.type} is refusing)`);
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await adapter(src);
      refusedInARow[src.type] = 0;
      return res;
    } catch (e) {
      const refused = /^429\b/.test(String(e.message || ''));
      if (refused && attempt < 2) { await sleep(Math.min(Math.max((e.retryAfter || 0) * 1000, 20000), 60000)); continue; }
      if (refused) refusedInARow[src.type] = (refusedInARow[src.type] || 0) + 1;
      throw e;
    }
  }
}

for (const src of activeSources) {
  const tSrc = Date.now();
  if (src.type === 'workable') await new Promise((r) => setTimeout(r, 600));
  const adapter = adapters[src.type];
  const line = { source: `${src.type}:${src.org}`, ok: false, fetched: 0, kept: 0, error: '' };
  if (!adapter) { line.error = 'unknown adapter'; report.sources.push(line); continue; }
  try {
    const res = await readSource(adapter, src);
    const raw = Array.isArray(res) ? res : (res && res.rows) || [];
    if (res && !Array.isArray(res) && res.meta) Object.assign(line, res.meta);
    line.fetched = raw.length;
    for (const j of raw) {
      if (!j.applyUrl || !j.title) { drops[jid(j)] = 'parse'; continue; }
      const country = matchCountry(j.location || '');
      const langSample = (j.title + ' ' + (j.summary || '') + ' ' + (j.paragraphs || []).slice(0, 3).join(' ')).slice(0, 4000);
      // 14 ديسمبر: فشل جلب التفاصيل ليس ذنب الإعلان. إذا كان نص الإعلان غير متوفر لدينا
      // والمصدر يحتاج جلبًا خاصًّا، فالنص مجهول ولا حكم عليه: نتخطى كل فلتر يعتمد
      // على النص ونبقي الإعلان. الفلاتر التي تعمل على معلومات موجودة فعلًا
      // (المعرّف، الدولة، التاريخ، الرابط، التكرار) تبقى تعمل كما هي.
      const payloadText = (j.paragraphs || []).join(' ').trim();
      // العتبة 2000 لا 200: نص الإعلان يصل أحيانًا مقتطعًا من مصدره، فيتجاوز 200 حرف
      // ويُحكم عليه بفلاتر النص في تحديث، وينجو في تحديث آخر يصل فيه أقصر. النتيجة كانت إعلانًا
      // يختفي ويعود من دون أن يتغير شيء عند صاحب العمل. ما دون 2000 حرف يُعدّ نصًا غير موثوق للحكم.
      // المصدر الذي يجلب التفاصيل بطلب منفصل (srRef) يرجع أحيانًا نصًا كاملًا وأحيانًا مقتطعًا،
      // فيتغير حكم فلاتر النص بين تحديثين على الإعلان نفسه. لذلك لا نحكم على نص هذه المصادر
      // إلا إذا جاء من جلب التفاصيل نفسه (كتلك الفلاتر تعمل بعده في الكتلة التالية). مصدر بلا srRef يحكم على نصه الموجود.
      const textKnown = !j.srRef && payloadText.length > 2000;
      // فلتر تعارض الدولة مع الوصف يقرأ النص كاملًا، فإذا وصل النص مقتطعًا مرة وكاملًا مرة
      // تغير حكمه على الإعلان نفسه (وقع هذا مع sr-aecom2-744000166644199 في 14 ديسمبر). لا نطبّقه إلا على نص طويل كفاية.
      const textReliable = payloadText.length > 4000;
      // فلتر اللغة للإعلانات بلا دولة خليجية فقط: إعلان داخل الخليج يبقى ولو كان بلغة أخرى
      if (textKnown && !country && !/[\u0600-\u06FF]/.test(langSample) && isNonTargetLang(langSample)) { line.junk = (line.junk || 0) + 1; { drops[jid(j)] = 'junk-language'; continue; } }
      const remote = j.remote || /remote|عن بعد/i.test(j.location || '');
      const globalOk = !!(j.allowGlobalRemote && remote && GLOBAL_REMOTE_OK.test(j.location || '') && !GLOBAL_REMOTE_BLOCK.test(j.location || ''));
      if (!country && !globalOk) { drops[jid(j)] = 'no-country'; continue; }
      if (j.posted && ageDays(j.posted) > MAX_AGE_DAYS) { line.old = (line.old || 0) + 1; { drops[jid(j)] = 'old'; continue; } }
      if (OTHER_REGION.test(j.title) && !GULF_WORD.test(j.title)) { line.junk = (line.junk || 0) + 1; { drops[jid(j)] = 'junk-title-region'; continue; } }
      const regionText = `${j.title} ${j.location || ''}`;
      if ((NON_GULF_MARKET.test(regionText) || NON_GULF_MARKET_UC.test(regionText)) && !GULF_WORD.test(regionText)) { line.junk = (line.junk || 0) + 1; { drops[jid(j)] = 'junk-market-region'; continue; } }
      // قاعدة الخليج فقط: إعلانات تدريب الذكاء الاصطناعي/مراجعة لغات عن بعد (Welo وأمثالها) خارج الخليج تُستبعد ما لم تكن للعربية
      if (!country && (/\b(AI Trainers? Network|Review Lead|language (specialist|trainer|annotator|expert)|linguist|annotator|rater)\b/i.test(j.title) || /^welo\b/i.test(j.company || '')) && !/arab|عرب|gulf|khaleej|\b(uae|ksa|saudi|dubai|qatar|kuwait|oman|bahrain)\b/i.test(`${j.title} ${j.location || ''}`)) { line.junk = (line.junk || 0) + 1; { drops[jid(j)] = 'junk'; continue; } }
      const remoteText = `${j.title} ${j.summary || ''} ${(j.paragraphs || []).join(' ')}`.slice(0, 8000);
      if (textKnown && !country && isUsOnly(remoteText)) { line.junk = (line.junk || 0) + 1; { drops[jid(j)] = 'junk-us-only'; continue; } }
      if (textKnown && !country && remoteForeign(j.title, remoteText)) { line.junk = (line.junk || 0) + 1; { drops[jid(j)] = 'junk-remote-foreign'; continue; } }
      if (textKnown && !country && NON_GULF_LOC.test(remoteText)) { line.junk = (line.junk || 0) + 1; { drops[jid(j)] = 'junk-nongulf-loc'; continue; } }
      if (textKnown && country && descCountryMismatch(country, (j.paragraphs || []).join(' ').slice(0, 600))) { line.junk = (line.junk || 0) + 1; { drops[jid(j)] = 'junk-desc-mismatch'; continue; } }
      const key = j.applyUrl.split('?')[0];
      if (seen.has(key)) { line.dupUrl = (line.dupUrl || 0) + 1; { drops[jid(j)] = 'dup-url'; continue; } }
      seen.add(key);
      let paragraphs = j.paragraphs || [];
      if (!paragraphs.length && j.srRef) {
        try {
          const d = await getJson(j.srRef, 15000);
          const secs = d.jobAd?.sections || {};
          paragraphs = ['companyDescription', 'jobDescription', 'qualifications', 'additionalInformation'].flatMap((k) => (secs[k]?.text ? [secs[k].title || '', ...toParagraphs(secs[k].text)] : [])).filter(Boolean);
          if (descCountryMismatch(country, paragraphs.join(' '))) { drops[jid(j)] = 'desc-mismatch'; continue; }
          const lateSample = paragraphs.join(' ').slice(0, 4000);
          if (!country && !/[\u0600-\u06FF]/.test(lateSample) && isNonTargetLang(lateSample, 3)) { drops[jid(j)] = 'language-late'; continue; }
          if (!country) {
            const lateText = `${j.title} ${paragraphs.join(' ')}`.slice(0, 8000);
            if (isUsOnly(lateText) || NON_GULF_LOC.test(lateText)) { drops[jid(j)] = 'remote-region-late'; continue; }
          }
        } catch {
          // فشل جلب التفاصيل يغيّر نتيجة الفلاتر التي تعتمد على الوصف،
          // فنعدّه بدل أن يبدو التذبذب كأنه تغيّر في الإعلان نفسه.
          report.detailFetchFailed = (report.detailFetchFailed || 0) + 1;
          report.textUnknownKept = (report.textUnknownKept || 0) + 1;
        }
      }
      const cat = (() => { let c = matchCategory(j.title); if (c === 'other') c = matchCategory(j.department || ''); if (c === 'other') c = matchCategoryDesc(paragraphs.join(' ')); return c; })();
      const roleKey = [j.company, j.title, (j.location || "").split(",")[0]].map((x) => String(x || '').toLowerCase().replace(/\s+/g, ' ').trim()).join('|');
      // 14 ديسمبر: كان الفائز بين المتكررين هو أول من وصل في ترتيب الاستيراد،
      // فكان يتغير بين بناء وآخر ويجعل الإعلان يختفي ويعود بلا أن يتغير شيء عند صاحب العمل.
      // الآن نجمع كل المرشحين ونختار الفائز بمقارنة ثابتة بعد الحلقة
      // (أقدم تاريخ نشر، ثم أصغر معرّف)، فلا يعتمد على ترتيب الوصول أبدًا.
      paragraphs = paragraphs.map((p) => (typeof p === 'string' ? normalizePua(p) : p));
      jobs.push({
        id: j.externalId.replace(/[^a-z0-9]+/gi, '-').toLowerCase(),
        title: j.title.trim(),
        company: (j.company || '').trim(),
        city: (j.location || (remote ? 'عن بعد' : '')).split('/')[0].trim() || country?.ar || 'الخليج',
        countryCode: country?.code || '',
        country: country?.ar || 'عن بعد',
        type: j.type || 'دوام كامل',
        category: cat,
        salary: j.salary || '',
        addr: j.addr,
        pay: j.pay,
        posted: j.posted || '',
        closed: !!j.closed,
        expires: j.expires || '',
        reviewUntil: reviewUntilOf(j.posted),
        summary: pickSummary(paragraphs) || 'تفاصيل الوظيفة على صفحة الإعلان الأصلي.',
        paragraphs: paragraphs.slice(0, MAX_PARAGRAPHS),
        applyUrl: j.applyUrl,
        source: j.company,
        sourceUrl: boardUrlOf(src),
        remote,
        ...(() => { const d = decodeJob({ title: j.title, paragraphs, requirements: j.requirements }); j.title = d.title; paragraphs = d.paragraphs; if (d.requirements) j.requirements = d.requirements; return {}; })(),
        lang: langOf(j.title + ' ' + paragraphs.join(' ')),
      });
      jobs[jobs.length - 1]._role = roleKey;
      jobs[jobs.length - 1]._line = report.sources.length;
      line.kept++;
      if (country) report.byCountry[country.ar] = (report.byCountry[country.ar] || 0) + 1;
    }
    line.ok = true;
  } catch (e) {
    line.error = String(e.message || e);
    carryOver(src, line);
  }
  report.sources.push(line);
  if (process.env.INGEST_VERBOSE) console.error(`[${report.sources.length}/${activeSources.length}] ${line.source} fetched=${line.fetched} kept=${line.kept} total=${line.totalFound ?? ''} details=${line.details ?? ''} ${((Date.now() - tSrc) / 1000).toFixed(1)}s`);
}

// ---------- اختيار الممثل المستقر لكل مجموعة متكررة ----------
// مقارنة ثابتة: أقدم تاريخ نشر (ومن لا تاريخ له في الآخر)، ثم أصغر معرّف نصًّا. نفس المدخلات تعطي
// نفس الناجي في كل بناء، مهما كان ترتيب المصادر أو ترتيب الصفوف في المصفوفة.
{
  const byRole = new Map();
  for (const j of jobs) {
    const k = j._role;
    if (!byRole.has(k)) byRole.set(k, []);
    byRole.get(k).push(j);
  }
  const keep = [];
  let dupRoleDropped = 0;
  for (const arr of byRole.values()) {
    if (arr.length === 1) { keep.push(arr[0]); continue; }
    arr.sort((a, b) => {
      const pa = a.posted || '9999-99-99', pb = b.posted || '9999-99-99';
      if (pa !== pb) return pa < pb ? -1 : 1;
      return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
    });
    keep.push(arr[0]);
    for (const x of arr.slice(1)) {
      drops[x.id] = 'dup-role';
      dupRoleDropped++;
      const line = report.sources[x._line];
      if (line) line.dup = (line.dup || 0) + 1;
    }
  }
  if (dupRoleDropped) report.dupRoleDropped = dupRoleDropped;
  jobs.length = 0;
  for (const j of keep) jobs.push(j);
}
for (const j of jobs) { delete j._role; delete j._line; }
jobs.sort((a, b) => (b.posted || '').localeCompare(a.posted || '') || a.title.localeCompare(b.title, 'ar'));
report.jobs = jobs.length;

fs.writeFileSync(path.join(DATA, 'jobs.json'), JSON.stringify(jobs, null, 2));
{
  let prev = null;
  try { prev = JSON.parse(fs.readFileSync(path.join(DATA, 'ingest-report.json'), 'utf8')); } catch {}
  const prevBad = new Set((prev?.sources || []).filter((s) => !s.ok || s.fetched === 0).map((s) => s.source));
  report.alerts = report.sources.filter((s) => (s.fetched === 0 || s.error) && prevBad.has(s.source)).map((s) => ({ source: s.source, fetched: s.fetched, error: s.error || '', note: 'zero results or error in two consecutive runs' }));
  for (const a of report.alerts) console.log(`::warning title=Source returned nothing::${a.source} ${a.note}`);
}
fs.writeFileSync(path.join(DATA, 'ingest-report.json'), JSON.stringify(report, null, 2));
const trackedDrops = {};
for (const [id, stage] of Object.entries(drops)) if (prevPublishedIds.has(id)) trackedDrops[id] = stage;
report.trackedDrops = Object.keys(trackedDrops).length;
fs.writeFileSync(path.join(DATA, 'ingest-drops.json'), JSON.stringify({ runAt: report.runAt, drops: trackedDrops }, null, 0));
console.log(JSON.stringify(report, null, 2));
