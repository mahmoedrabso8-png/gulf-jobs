// build.mjs — يبني صفحات الموقع الثابتة إلى docs/
import fs from 'node:fs';
import { AR as AR_WALKIN, EN as EN_WALKIN, AR_CITY, EN_CITY, eventsBlock } from './walkin-content.mjs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { COMPANY_NAMES, COMPANY_SITES, fixCategory, fullyRemote, officeRequired, placeConflict, schemaTitle, testPosting } from './job-quality.mjs';
import { buildUaeEnglish, uaeEnglish } from './uae-en.mjs';
import { decodeJob } from './scripts/entities.mjs';
import { record as recordArabicMovement } from './scripts/arabic-movement.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const DATA = path.join(ROOT, 'data');
const OUT = path.join(ROOT, 'docs');

const site = JSON.parse(fs.readFileSync(path.join(DATA, 'site.json'), 'utf8'));
// Ads summarised by hand from the employer's page. No source keeps them alive, so each leaves at its closing date
// or 30 days after a person last saw it open. They lead the lists of their city and field.
const OWN_JOBS = (() => {
  const today = new Date().toISOString().slice(0, 10), oldest = new Date(Date.now() - 30 * 86400000).toISOString().slice(0, 10);
  try { return JSON.parse(fs.readFileSync(path.join(DATA, 'own-jobs.json'), 'utf8')).items.filter((j) => j.checked >= oldest && (!j.expires || j.expires >= today)).map((j) => ({ ...j, own: true })); } catch { return []; }
})();
const jobsAll = [...OWN_JOBS, ...JSON.parse(fs.readFileSync(path.join(DATA, 'jobs.json'), 'utf8'))];
// قائمة إخفاء النشر: الصفوف تبقى في data/jobs.json، وهذا الملف يمنع نشرها فقط (لا صفحة ولا sitemap
// ولا قوائم). إزالة المعرّف من data/unpublished.json تعيد نشر الإعلان كما كان.
const UNPUBLISHED = fs.existsSync(path.join(DATA, 'unpublished.json')) ? JSON.parse(fs.readFileSync(path.join(DATA, 'unpublished.json'), 'utf8')) : { items: [] };
// Enriched job pages: a small cohort where the employer itself published facts a copied ad does not
// always carry (its own application page, a stated closing date, a stated salary). Opt-in by id, so the
// cohort stays exactly what was reviewed and every other page renders as before.
const ENRICH_IDS = new Set((() => {
  try { return (JSON.parse(fs.readFileSync(path.join(DATA, 'enrich-cohort.json'), 'utf8')).ids) || []; } catch { return []; }
})());
const UNPUB_IDS = new Set((UNPUBLISHED.items || []).map((x) => (typeof x === 'string' ? x : x.id)).filter(Boolean));
// Ads filed under a Gulf city whose text is about a property elsewhere, and employers' test postings. The list is written to data/ so the
// sites that read this pipeline can leave the same ads out.
const WITHHELD = jobsAll.map((j) => ({ id: j.id, why: testPosting(j) ? 'test posting' : placeConflict(j) })).filter((x) => x.why);
fs.writeFileSync(path.join(DATA, 'withheld.json'), JSON.stringify({ items: WITHHELD, notRemote: jobsAll.filter((j) => j.remote && officeRequired(j)).map((j) => j.id) }, null, 1) + '\n');
for (const x of WITHHELD) UNPUB_IDS.add(x.id);
// Main, 1 Jan 2027: the rate gate (scripts/publish-gate.mjs) holds ids from publishing when the
// site is producing pages faster than Google will take them. Same meaning as the hand list above:
// the row stays in data/jobs.json, gets no page, no sitemap entry and no landing list, and is
// exempt from the closed-list comparison below, so a held ad is never mistaken for a closed one.
try {
  for (const id of (JSON.parse(fs.readFileSync(path.join(DATA, 'publish-hold.json'), 'utf8')).ids || [])) UNPUB_IDS.add(id);
} catch { /* no gate output yet */ }
if (WITHHELD.length) console.log(`withheld: ${WITHHELD.length} -> ${WITHHELD.map((x) => `${x.id} ${x.why}`).join(', ')}`);
const jobs = jobsAll.filter((j) => !UNPUB_IDS.has(j.id));
// نص الإعلان كما وصل، لا كما ترمّزه صفحة صاحب العمل: «P&amp;L» تظهر للقارئ «P&amp;L»،
// و«cr egrave;che» تظهر كلمتين. الفكّ هنا يغطي كل الإعلانات المخزّنة، لا الجديدة وحدها.
for (const j of jobs) decodeJob(j);
for (const j of jobs) {
  // The board said remote, the ad asks for office days: the page must not call it remote.
  if (j.remote && officeRequired(j)) { j.remote = false; if (j.type === 'عن بعد') j.type = 'دوام كامل'; }
  if (!j.own) j.category = fixCategory(j.title, j.category);
}
// لغة نص الإعلان: بعض إعلانات Wjib منشورة بالروسية، والكشف القديم كان يسأل «هل فيه عربي؟»
// فقط، فيوسم كل ما ليس عربيًا إنجليزيًا وتظهر لوحة «نص الإعلان أدناه بالإنجليزية» على نص روسي.
// نصحّح الوسم هنا أيضًا حتى تُصلح الإعلانات الموجودة أصلًا، لا الجديدة وحدها.
function textLang(text) {
  const s = String(text || '').slice(0, 6000);
  if (/[\u0600-\u06FF]/.test(s)) return 'ar';
  const cy = (s.match(/[\u0400-\u04FF]/g) || []).length;
  const la = (s.match(/[A-Za-z]/g) || []).length;
  // الصينية واليابانية والكورية: الكاشف لم يكن يسأل عنها أصلًا، فمرّت خمسة إعلانات صينية
  // موسومة «إنجليزية» ونُشرت على موقع عربي. Main، 1 يناير 2027.
  const cjk = (s.match(/[\u3000-\u303F\u4E00-\u9FFF\u3040-\u30FF\uAC00-\uD7AF]/g) || []).length;
  if (cjk >= 150 && cjk / ((cjk + la + cy) || 1) >= 0.15) return 'zh';
  // الحكم على كامل النص لا على أول فقرتين: إعلانات Wjb تبدأ بمعرّف تيليجرام وسطر قصير،
  // فالنص الروسي يظهر في الفقرة الثالثة وما بعدها.
  const share = cy / ((cy + la) || 1);
  if (cy > 100 && share >= 0.4) return 'ru';
  // «غير مؤكدة» بدل الافتراض: قليل من الحروف السيريلية لا يكفي للحكم بالروسية، ولا يجوز أن
  // يمرّ إعلان روسي بلا وسم. Main، 20 ديسمبر: إن لم يكن الكاشف متأكدًا فليقل ذلك، فالإعلان
  // الروسي غير الموسوم هو الخلل الذي نُصلحه.
  if (cy >= 20 && share >= 0.1) return 'unk';
  return 'en';
}
const LANG_LABEL = { en: 'بالإنجليزية', ru: 'بالروسية', unk: 'بلغة غير مؤكدة' };
const LANG_TAG = { en: 'إنجليزي', ru: 'روسي', ar: 'عربي', unk: 'لغة غير مؤكدة' };
// وسم واحد يقرأه الزائر قبل النقر: يقول له بلغة أي وصف الوظيفة، لا لغة عنوانها.
// ولا يظهر إلا حين يكون الوصف بلغة يقلّ احتمال توقّعها: الروسية، أو لغة لم نتأكد منها. الإعلان
// الإنجليزي هو الوضع الطبيعي على موقع عربي، فيكفيه وسم «إنجليزي» القصير كما كان.
const LANG_NOTE = { en: 'وصف الوظيفة بالإنجليزية', ru: 'وصف الوظيفة بالروسية', unk: 'لغة وصف الوظيفة غير مؤكدة' };
for (const j of jobs) {
  // المتطلبات جزء من نص الإعلان: إعلان لغته في المتطلبات فقط كان يمرّ بلا وسم.
  if (j.lang !== 'ar') j.lang = textLang([j.title, j.summary || '', ...(j.paragraphs || []), ...(j.requirements || [])].join(' '));
}
// الموقع ينشر بالعربية والإنجليزية. إعلان مكتوب بلغة ثالثة لا يُنشر: من يفتحه يقرأ نصًا لا
// يفهمه، ومحرك البحث يفهرس نصًا صينيًا في موقع عربي. Main، 1 يناير 2027 - والروسية سبق أن
// أُخرجت بالطريقة نفسها في 11 ديسمبر (data/unpublished.json، 14 إعلانًا).
// وما لا يمكن كشف لغته ('unk') يبقى منشورًا بوسمه: استبعاد ما لا نصنّفه يُنقص المجموعة بصمت.
// القاعدة هي صيغة ملاحظة ديسمبر نفسها: «اللوحة عربية وإنجليزية، فهذه خارج الجمهور» - أي لغة
// كُشفت فعليًا وليست واحدة منهما، لا قائمة أسماء تُحدَّث كلما ظهرت لغة.
const SITE_LANGS = new Set(['ar', 'en', 'unk']);
const offLanguage = jobs.filter((j) => !SITE_LANGS.has(j.lang));
if (offLanguage.length) {
  console.log(`off-language: ${offLanguage.length} postings not published -> ${offLanguage.map((j) => `${j.id} ${j.lang}`).join(', ')}`);
  for (let i = jobs.length - 1; i >= 0; i--) if (!SITE_LANGS.has(jobs[i].lang)) jobs.splice(i, 1);
}
const OFF_LANG_IDS = new Set(offLanguage.map((j) => j.id));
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

// ملخص البطاقة: نتجاوز فقرات تعريف صاحب العمل المكررة بين إعلانات عدة
{
  const key = (p) => p.toLowerCase().replace(/\s+/g, ' ').trim().slice(0, 120);
  const freq = new Map();
  for (const j of jobs) for (const p of new Set((j.paragraphs || []).map(key))) freq.set(p, (freq.get(p) || 0) + 1);
  for (const j of jobs) {
    const ps = (j.paragraphs || []).map((p) => p.replace(/^[•\-*\s]+/, '').trim()).filter((p) => p.length > 60 && freq.get(key(p)) < 2);
    const t = ps.slice(0, 2).join(' ').replace(/\s+/g, ' ');
    j.summary = summaryFrom(ps.slice(0, 3), 220) || 'تفاصيل الوظيفة على صفحة الإعلان الأصلي.';
  }
}
// Arabic titles, keyed by the exact original title. data/ar-titles.json is filled by
// scripts/ar-titles.mjs (model translation, checked: Arabic, short, no Latin word that is not in
// the original); data/ar-titles-manual.json holds hand-written titles and always wins. Pages keep
// the employer's original title right under the Arabic one, so a reader can check it.
const readTitles = (f) => (fs.existsSync(path.join(DATA, f)) ? JSON.parse(fs.readFileSync(path.join(DATA, f), 'utf8')) : {});
const AR_TITLES = { ...readTitles('ar-titles.json'), ...readTitles('ar-titles-manual.json') };
for (const j of jobs) { j.titleAr = (j.own && j.titleAr) || AR_TITLES[j.title] || ''; }
// With the translation key missing (28 Dec 2026) most titles have no Arabic. An untranslated title stays
// exactly as the employer wrote it; what it must not be is an unmarked English string in an Arabic page,
// so the card and the job page mark it and the listing explains the mark once.
const EN_MARK = '<span class="tag-en" lang="en" title="العنوان كما ورد في الإعلان الأصلي بالإنجليزية">EN</span>';
const titleInner = (j) => (j.titleAr ? esc(j.titleAr) : `${esc(j.title)} ${EN_MARK}`);
const titleAttrs = (j) => (j.titleAr ? 'dir="auto"' : 'dir="auto" lang="en"');
const enLegend = (list) => (list.some((j) => !j.titleAr) ? `<p class="muted-note en-legend">العناوين التي بعدها ${EN_MARK} لم تُترجم بعد، وتُعرض كما وردت في الإعلان الأصلي.</p>` : '');
// ---- تنظيف أسماء الشركات والمدن ----
const CO_FIX = { Palazzoversacedubai: 'Palazzo Versace Dubai', Andurilindustries: 'Anduril Industries', Fundamentalhospitality: 'Fundamental Hospitality', Hudsonmanpower: 'Hudson Manpower', EtihadAirways5: 'Etihad Airways', AECOM2: 'AECOM', SamsungEnA: 'Samsung E&A', InformaGroupPlc: 'Informa Group', 'Advansys Esc 1': 'Advansys', 'Driven Properties 1': 'Driven Properties', 'Clear 4': 'Clear', AccorHotel: 'Accor', DeliveryHero: 'Delivery Hero', EgisGroup: 'Egis Group', GhobashGroup: 'Ghobash Group', Point72: 'Point72', ElevenLabs: 'ElevenLabs', SellAnyCar: 'SellAnyCar' };
// What the company was called before its name was corrected; only used to redirect the old company page.
const formerName = (c) => { c = String(c || '').trim(); if (CO_FIX[c]) return CO_FIX[c]; c = c.replace(/\s+\d+$/, ''); if (/^[A-Za-z]+$/.test(c) && /[a-z][A-Z]/.test(c) && !/^[A-Z]+[a-z]*[A-Z]+$/.test(c)) c = c.replace(/([a-z])([A-Z])/g, '$1 $2'); return c; };
// Two joined words are split only when the second is a plain word (DeliveryHero, EgisGroup). Names such as
// AbbVie, GitLab and EnerMech are written joined by the companies themselves.
const cleanCompany = (c) => { c = String(c || '').trim(); if (COMPANY_NAMES[c]) return COMPANY_NAMES[c]; if (CO_FIX[c]) return CO_FIX[c]; return c.replace(/\s+\d+$/, '').replace(/([a-z])(Group|Holdings?|Hotels?|Properties|Hero|Hospitality|Consulting|Recruitment)$/, '$1 $2'); };
const CITY_AR = { 'dubai': 'دبي', 'abu dhabi': 'أبوظبي', 'sharjah': 'الشارقة', 'ajman': 'عجمان', 'ras al khaimah': 'رأس الخيمة', 'fujairah': 'الفجيرة', 'umm al quwain': 'أم القيوين', 'al ain': 'العين', 'riyadh': 'الرياض', 'jeddah': 'جدة', 'dammam': 'الدمام', 'khobar': 'الخبر', 'al khobar': 'الخبر', 'jubail': 'الجبيل', 'al jubail': 'الجبيل', 'makkah': 'مكة المكرمة', 'mecca': 'مكة المكرمة', 'madinah': 'المدينة المنورة', 'al madinah': 'المدينة المنورة', 'medina': 'المدينة المنورة', 'abha': 'أبها', 'neom': 'نيوم', 'dhahran': 'الظهران', 'doha': 'الدوحة', 'manama': 'المنامة', 'muscat': 'مسقط', 'kuwait': 'الكويت', 'kuwait city': 'مدينة الكويت', 'al ahmadi': 'الأحمدي', 'al ahmadi governorate of kuwait': 'الأحمدي', 'jazan': 'جازان', 'rabigh': 'رابغ', 'al hofuf': 'الهفوف', 'khafji': 'الخفجي', 'thuwal': 'ثول', 'riffa': 'الرفاع', 'sitra': 'سترة', 'al hidd': 'الحد', 'salmabad': 'سلماباد', 'badr': 'بدر', 'yanbu': 'ينبع', 'jebel ali': 'جبل علي', 'taif': 'الطائف', 'tabuk': 'تبوك', 'abqaiq': 'بقيق', 'salmiya': 'السالمية', 'hawalli': 'حولي' };
const CTRY_WORD = /^(uae|united arab emirates|saudi arabia|ksa|qatar|kuwait|bahrain|oman|gcc|remote)$/i;
const CODE_AR = { ae: 'الإمارات', sa: 'السعودية', kw: 'الكويت', qa: 'قطر', bh: 'البحرين', om: 'عُمان' };
Object.assign(CITY_AR, { askar: 'عسكر', haradh: 'حرض', "ma'ameer": 'المعامير', hofuf: 'الهفوف' });
const CITY_KEYS = Object.keys(CITY_AR).sort((a, b) => b.length - a.length);
const CITY_EN = {
  'دبي': 'Dubai', 'أبوظبي': 'Abu Dhabi', 'الشارقة': 'Sharjah', 'عجمان': 'Ajman',
  'رأس الخيمة': 'Ras Al Khaimah', 'الفجيرة': 'Fujairah', 'أم القيوين': 'Umm Al Quwain', 'العين': 'Al Ain',
  'الرياض': 'Riyadh', 'جدة': 'Jeddah', 'الدمام': 'Dammam', 'الخبر': 'Al Khobar',
  'الجبيل': 'Jubail', 'مكة المكرمة': 'Makkah', 'المدينة المنورة': 'Madinah',
  'أبها': 'Abha', 'نيوم': 'NEOM', 'الظهران': 'Dhahran', 'الدوحة': 'Doha',
  'المنامة': 'Manama', 'مسقط': 'Muscat', 'الكويت': 'Kuwait City', 'مدينة الكويت': 'Kuwait City',
  'الأحمدي': 'Al Ahmadi', 'جازان': 'Jazan', 'رابغ': 'Rabigh', 'الهفوف': 'Al Hofuf',
  'الخفجي': 'Khafji', 'ثول': 'Thuwal', 'الرفاع': 'Riffa', 'سترة': 'Sitra',
  'الحد': 'Al Hidd', 'سلماباد': 'Salmabad', 'بدر': 'Badr', 'ينبع': 'Yanbu',
  'جبل علي': 'Jebel Ali', 'الطائف': 'Taif', 'تبوك': 'Tabuk', 'بقيق': 'Abqaiq',
  'السالمية': 'Salmiya', 'حولي': 'Hawalli', 'عسكر': 'Askar', 'حرض': 'Haradh', 'المعامير': "Ma'ameer",
};
// منطقة العنوان بالعربية: صفحة عربية تعني عنوانًا عربيًا بالكامل. ما لا نعرفه نحذفه بدل خلط لغتين.
const REGION_AR = {
  dubai: 'دبي', 'abu dhabi': 'أبوظبي', 'abu dhabi emirate': 'أبوظبي', sharjah: 'الشارقة', ajman: 'عجمان',
  'ras al khaimah': 'رأس الخيمة', fujairah: 'الفجيرة', 'umm al quwain': 'أم القيوين', 'al ain': 'العين',
  'riyadh province': 'منطقة الرياض', riyadh: 'منطقة الرياض', 'makkah province': 'منطقة مكة المكرمة', makkah: 'منطقة مكة المكرمة',
  'madinah province': 'منطقة المدينة المنورة', 'eastern province': 'المنطقة الشرقية', 'qassim province': 'منطقة القصيم',
  'asir province': 'منطقة عسير', 'tabuk province': 'منطقة تبوك', 'jazan province': 'منطقة جازان', 'hail province': 'منطقة حائل',
  'najran province': 'منطقة نجران', 'al bahah province': 'منطقة الباحة', 'al jouf province': 'منطقة الجوف',
  'northern borders province': 'منطقة الحدود الشمالية', 'al madinah province': 'منطقة المدينة المنورة',
  'doha municipality': 'بلدية الدوحة', doha: 'الدوحة', 'al rayyan': 'الريان', 'al wakrah': 'الوكرة',
  'capital governorate': 'محافظة العاصمة', 'southern governorate': 'المحافظة الجنوبية', 'northern governorate': 'المحافظة الشمالية',
  'muharraq governorate': 'محافظة المحرق', 'muharraq': 'المحرق',
  muscat: 'مسقط', 'muscat governorate': 'محافظة مسقط', 'al ahmadi': 'الأحمدي', hawalli: 'حولي', 'al asimah': 'العاصمة',
  farwaniya: 'الفروانية', jahra: 'الجهراء', 'mubarak al kabeer': 'مبارك الكبير',
  'al farwaniyah': 'الفروانية', 'al farwānīyah': 'الفروانية', 'al asimah governate': 'العاصمة', 'al asimah governorate': 'العاصمة',
  tabuk: 'منطقة تبوك', 'southern government': 'المحافظة الجنوبية', 'hawalli governorate': 'حولي', 'capital': 'محافظة العاصمة',
  'central governorate': 'المحافظة الوسطى', 'northern borders': 'منطقة الحدود الشمالية',
};
const REGION_COUNTRY_ONLY = new Set(['uae', 'united arab emirates', 'sa', 'saudi arabia', 'ksa', 'qatar', 'qa', 'kuwait', 'kw', 'bahrain', 'bh', 'oman', 'om']);
const arRegion = (r) => {
  const k = String(r || '').toLowerCase().replace(/\s+/g, ' ').trim();
  if (!k || REGION_COUNTRY_ONLY.has(k)) return '';
  if (REGION_AR[k]) return REGION_AR[k];
  if (/[\u0600-\u06FF]/.test(k)) return String(r).trim();
  const hit = Object.keys(REGION_AR).find((x) => x.length > 3 && (k === x || k.startsWith(x + ' ') || k.endsWith(' ' + x)));
  return hit ? REGION_AR[hit] : '';
};
const COUNTRY_NAMES = new Set(['الإمارات', 'السعودية', 'قطر', 'الكويت', 'البحرين', 'عُمان']);
// قائمة بيضاء: لا تُعرض إلا مدينة معروفة في CITY_AR، وأي شيء آخر (شارع، منطقة، اسم غير مدينة) يصبح غير محدد
const cleanCity = (raw, country) => {
  const parts = String(raw || '').toLowerCase().split(/[|\/,;]/).map((p) => p.replace(/\b(office|remote|street|hq|industrial area)\b/g, ' ').replace(/[^a-z' ]+/g, ' ').replace(/\s+/g, ' ').trim()).filter(Boolean);
  for (const p of parts) {
    let hit = CITY_AR[p];
    if (!hit) { const k = CITY_KEYS.find((k) => k.length > 3 && new RegExp(`(^| )${k}( |$)`).test(p)); if (k) hit = CITY_AR[k]; }
    if (hit && !COUNTRY_NAMES.has(hit)) return hit;
  }
  return '';
};
const COMPANY_RENAMED = new Map();
const CLEAN_NAMES = {};
for (const j of jobs) {
  const rawCompany = j.company;
  j.company = cleanCompany(j.company);
  if (rawCompany !== j.company) CLEAN_NAMES[rawCompany] = j.company;
  if (formerName(rawCompany) !== j.company) COMPANY_RENAMED.set(formerName(rawCompany), j.company);
  j.city = cleanCity(j.city, j.country === 'عن بعد' ? '' : j.country);
  j.thin = (j.paragraphs || []).join(' ').length < 200;
}
// The same names for the sites that read this pipeline.
fs.writeFileSync(path.join(DATA, 'company-names.json'), JSON.stringify(Object.fromEntries(Object.entries(CLEAN_NAMES).sort(([a], [b]) => (a < b ? -1 : 1))), null, 1) + '\n');
// بريد التواصل: يُركَّب بالجافاسكربت لتقليل الجمع الآلي، مع بديل نصي مُشوَّش
const mailWidget = (label = '') => `<span class="mail-js" data-u="zza570310" data-d="gmail.com" data-l="${esc(label)}"><noscript>zza570310 [at] gmail [dot] com</noscript></span>`;
const CATS = site.categories;
const catName = (id) => CATS.find((c) => c.id === id)?.ar || 'أخرى';

// كود الإعلان كما هو في موقع صاحب الموقع (بدون تعديل)
const ADS_HEAD = `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1982414703735990" crossorigin="anonymous"></script>`;

const MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
const fmtDate = (iso) => {
  if (!iso) return '';
  const d = new Date(iso + 'T00:00:00Z');
  if (isNaN(d)) return '';
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
};
const daysAgo = (iso) => {
  if (!iso) return '';
  const d = new Date(iso + 'T00:00:00Z');
  const diff = Math.floor((Date.now() - d.getTime()) / 86400000);
  if (diff <= 0) return 'اليوم';
  if (diff === 1) return 'منذ يوم';
  if (diff === 2) return 'منذ يومين';
  if (diff < 11) return `منذ ${diff} أيام`;
  return `منذ ${diff} يومًا`;
};

const CSLUG = { 'الإمارات': 'uae', 'السعودية': 'saudi', 'الكويت': 'kuwait', 'قطر': 'qatar', 'البحرين': 'bahrain', 'عُمان': 'oman' };
const CEN = { uae: 'UAE', saudi: 'Saudi Arabia', kuwait: 'Kuwait', qatar: 'Qatar', bahrain: 'Bahrain', oman: 'Oman' };
const TODAY = new Date().toISOString().slice(0, 10);
const addDays = (iso, n) => new Date(new Date(iso + 'T00:00:00Z').getTime() + n * 86400000).toISOString().slice(0, 10);
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ---------- الإعلانات المختفية: صفحة صادقة بدل إعلان يبدو حيًّا ----------
// 14 ديسمبر: النسخة الأولى صنّفت الإعلان «مغلقًا» بعد غياب واحد، فصار 17 من 24 إعلانًا مختفًى
// إعلانًا حيًّا في المصدر (Lucid وAECOM وAccor وBybit): مصادرها كانت سليمة وعدد ما جلبه
// الاستيراد زاد، لكن حدّ الإبقاء لكل مصدر يدوّر القائمة بين تحديث وآخر. الغياب ليس إغلاقًا.
// القواعد:
// 1) الغياب في تحديث واحد = حالة غير مؤكدة. الصفحة تبقى، بلا رابط تقديم وبلا JobPosting، وتقول
//    إننا لم نتحقق من أن الإعلان ما زال مفتوحًا. لا ندّعي إغلاقًا ولا تعيينًا.
// 2) لا نصير «مغلقًا» إلا بغياب في تحديثين متتاليين مستقلين، وأول غياب مضى عليه 3 ساعات على
//    الأقل (حماية إضافية من الدوران البطيء في القوائم، وهي أصرم من شرط التحديثين لا أرخى).
//    وحتى حينها نقول إننا أزلناه من قوائمنا ولا نعرف السبب، لا أن الشركة أغلقته أو عيّنت.
// 3) إغلاق صريح من المصدر (closed: true في البيانات) يُعرض بكلمة إغلاق واضحة، وهو المسار الحيّ.
// 4) إذا نقص عدد المنشور كله نقصًا كبيرًا في هذا التحديث (استيراد ناقص أو فاشل) لا نعدّ أي غياب
//    ولا نحرّك الحالة: التحديث نفسه غير موثوق.
// النافذة 30 يومًا من آخر ظهور، ثم تُحذف الصفحة ليصبح المسار 404 حقيقيًا: بعد شهر يكون الإعلان
// باردًا، وتركه للأبد يبني مقبرة صفحات قديمة قابلة للفهرسة لا تفيد القارئ ولا محرك البحث.
const TOMBSTONE_DAYS = 30;
const CLOSED_STATE_FILE = path.join(DATA, 'closed-jobs.json');
const readJsonOr = (p, fb) => { try { return JSON.parse(fs.readFileSync(p, 'utf8')); } catch { return fb; } };
const prevIndex = readJsonOr(path.join(OUT, 'jobs-index.json'), []);
const closedState = readJsonOr(CLOSED_STATE_FILE, { items: {} });
if (!closedState.items) closedState.items = {};
const liveIds = new Set(jobs.map((j) => j.id));
const dayNo = (d) => Math.floor(Date.parse(`${d}T00:00:00Z`) / 86400000);
const NOW_ISO = new Date().toISOString();
// 14 ديسمبر، بعد التدقيق: 11 من 24 إعلانًا صنّفناها مغلقة ظلت تدخل وتخرج من البناء من تحديث لآخر. شرط تحديثين وثلاث ساعات لا يكفي مع هذا التذبذب، فرفعناه إلى ثلاثة تحديثات متتالية وست ساعات. التشديد مقبول لأنه يؤخر صفحة الإغلاق ولا يدّعي شيئًا على القارئ.
const MIN_MISS_PASSES = 3;
const MIN_MISS_MS = 6 * 3600000;
// تحديث ناقص لا يحرّك شيئًا: نقص أكثر من 5% في المنشور يعني أن الاستيراد نفسه لم يكتمل.
const incompleteBuild = prevIndex.length > 0 && jobs.length < prevIndex.length * 0.95;
if (incompleteBuild) console.log(`NOTE: published ${jobs.length} vs ${prevIndex.length} last build; miss counting frozen for this pass`);
else {
  const touched = new Set();
  for (const p of prevIndex) {
    if (!p || !p.i || liveIds.has(p.i) || UNPUB_IDS.has(p.i)) continue;
    touched.add(p.i);
    const e = closedState.items[p.i];
    if (!e) {
      closedState.items[p.i] = { t: p.t || '', ta: p.ta || '', c: p.c || '', l: p.l || '', k: p.k || '', g: p.g || 'other', src: p.src || '', u: p.u || '', last_seen: TODAY, first_missing: NOW_ISO, last_missing_at: NOW_ISO, missing_passes: 1 };
    } else if (e.missing_passes === undefined) {
      e.missing_passes = 1; e.first_missing = NOW_ISO; e.last_missing_at = NOW_ISO;
    } else {
      e.missing_passes += 1; e.last_missing_at = NOW_ISO;
      if (!e.first_missing) e.first_missing = NOW_ISO;
    }
  }
  // الإعلان الذي غاب في تحديث سابق يخرج من فهرس البناء السابق، فلا يمرّ بالحلقة أعلاه. كل بناء جديد تحديث مستقل، فنعدّ له غيابًا هنا. بدون هذا يبقى العدّ عند 1 ولا يصير الإعلان مغلقًا أبدًا.
  for (const [id, e] of Object.entries(closedState.items)) {
    // الإعلان المستبعد بلغة غير لغة الموقع لا يصير «غير متحقق» ولا شاهد قبر: صفحته تُحذف.
    if (OFF_LANG_IDS.has(id)) continue;
    if (liveIds.has(id) || touched.has(id) || UNPUB_IDS.has(id)) continue;
    e.missing_passes = (e.missing_passes || 1) + 1;
    e.last_missing_at = NOW_ISO;
    if (!e.first_missing) e.first_missing = NOW_ISO;
  }
}
for (const [id, e] of Object.entries(closedState.items)) {
  if (liveIds.has(id)) { delete closedState.items[id]; continue; }
  if (!e.last_seen || dayNo(TODAY) - dayNo(e.last_seen) > TOMBSTONE_DAYS) delete closedState.items[id];
}
// «مغلق» = MIN_MISS_PASSES تحديثات متتالية وأول غياب مضى عليه MIN_MISS_MS. ما دون ذلك «غير مؤكد».
const isClosed = (e) => (e.missing_passes || 1) >= MIN_MISS_PASSES && e.first_missing && (Date.parse(NOW_ISO) - Date.parse(e.first_missing)) >= MIN_MISS_MS;

// ---------- تشخيص التذبذب: أي مرحلة أسقطت الإعلان؟ ----------
// 14 ديسمبر: 11 من 24 إعلانًا دخلت وخرجت بين بناء وآخر ومصادرها سليمة. المصادر لا تخطئ، فالسؤال
// أي مرحلة عندنا أسقطته: parse أو فلتر أو عمر أو تكرار أو أنها لم تعد من المصدر أصلاً. نسجّل
// العدّ لكل بناء في data/churn-report.json حتى يصبح للمشكلة اسم بدل التخمين.
const ingestDrops = (readJsonOr(path.join(DATA, 'ingest-drops.json'), { drops: {} }).drops) || {};
const churnStages = {};
let churnDropped = 0;
for (const p of prevIndex) {
  if (!p || !p.i || liveIds.has(p.i) || UNPUB_IDS.has(p.i)) continue;
  const stage = ingestDrops[p.i] || 'not-returned-by-source';
  churnStages[stage] = (churnStages[stage] || 0) + 1;
  churnDropped++;
}
const churnLog = readJsonOr(path.join(DATA, 'churn-report.json'), { note: 'per build: how many previously published listings disappeared and which stage dropped each one. not-returned-by-source means the adapter did not produce the id at all this run.', builds: [] });
if (!Array.isArray(churnLog.builds)) churnLog.builds = [];
churnLog.builds.push({ at: NOW_ISO, published: jobs.length, prev_published: prevIndex.length, dropped: churnDropped, by_stage: churnStages });
if (churnLog.builds.length > 60) churnLog.builds = churnLog.builds.slice(-60);
fs.writeFileSync(path.join(DATA, 'churn-report.json'), JSON.stringify(churnLog, null, 1));
console.log(`churn: ${churnDropped} of ${prevIndex.length} dropped ${JSON.stringify(churnStages)}`);
const initials = (s = '') => {
  const t = s.trim();
  if (!t) return 'و';
  const parts = t.split(/\s+/).slice(0, 2);
  return parts.map((p) => p[0]).join('');
};

const HDR_COUNTRIES = ['الإمارات', 'السعودية', 'الكويت', 'قطر', 'البحرين', 'عُمان'];
const nav = (rel, lang = 'ar') => lang === 'en' ? `
<header class="site-header"><div class="container header-inner"><a class="logo" href="${rel}index.html"><span class="logo__mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 12h18"/></svg></span><span>${site.brand.nameEn}<small>Gulf jobs</small></span></a><button class="nav-toggle" id="navToggle" aria-label="Menu" aria-expanded="false">☰</button><nav class="nav" id="nav"><a href="${rel}en/uae/index.html">UAE jobs</a><a href="${rel}index.html#jobs">Gulf jobs (Arabic)</a><a href="${rel}en/articles/index.html">Career guides</a><a href="${rel}cv.html">CV builder</a></nav></div></header>` : `
<header class="site-header">
  <div class="container header-inner">
    <a class="logo" href="${rel}index.html" aria-label="${site.brand.nameAr} — الصفحة الرئيسية">
      <span class="logo__mark" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 12h18"/></svg>
      </span>
      <span>${site.brand.nameAr}<small>${site.brand.tagline}</small></span>
    </a>
    <button class="nav-toggle" id="navToggle" aria-label="القائمة" aria-expanded="false">☰</button>
    <form class="header-search" id="searchForm" data-home="${rel}index.html" onsubmit="return false" role="search">
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
      <input type="search" id="q" placeholder="ابحث عن وظيفة..." aria-label="بحث" />
      <select id="countryFilter" aria-label="الدولة">
        <option value="">كل الخليج</option>
        ${HDR_COUNTRIES.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join('')}
      </select>
      <button class="btn" type="submit" id="searchBtn">بحث</button>
    </form>
    <nav class="nav" id="nav">
      <a href="${rel}remote/index.html">عن بعد</a>
      <a href="${rel}scholarships/index.html">منح دراسية</a>
      <a href="${rel}visas/index.html">تأشيرات</a>
      <a href="${rel}articles/index.html">المقالات</a>
      <a href="${rel}cv.html">السيرة الذاتية</a>
      <a href="${rel}post.html">انشر وظيفة</a>
    </nav>
    <button type="button" class="theme-toggle" id="gjThemeBtn" aria-label="تبديل الوضع الليلي والنهاري">🌙</button>
  </div>
</header>`;

const footer = (rel, lang = 'ar') => lang === 'en' ? `<footer class="site-footer"><div class="container"><div class="footer-bottom"><span>© ${new Date().getFullYear()} ${site.brand.nameEn}</span><span><a href="${rel}en/articles/index.html">Career guides</a> · <a href="${rel}cv.html">CV builder</a> · <a href="${rel}about.html">About</a> · <a href="${rel}contact.html">Contact</a> · <a href="${rel}privacy.html">Privacy</a> · <a href="${rel}terms.html">Terms</a></span><span>Other Maelumatii sites: <a href="https://www.maelumatii.com/">Gold prices</a> · <a href="https://mobiles.maelumatii.com/">Mobiles</a> · <a href="https://qahwa.maelumatii.com/">Coffee guide</a> · <a href="https://tools.maelumatii.com/">Tools</a> · <a href="https://www.mawaqitak.tech/">Mawaqitak</a></span></div></div></footer>` : `
<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div>
        <a class="logo" href="${rel}index.html">
          <span class="logo__mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 12h18"/></svg>
          </span>
          <span>${site.brand.nameAr}<small>${site.brand.tagline}</small></span>
        </a>
        <p style="margin-top:14px">نجمع إعلانات الوظائف من صفحات التوظيف للشركات وجهات التوظيف في دول الخليج، ونحوّل الزائر إلى الإعلان الأصلي للتقديم.</p>
      </div>
      <div>
        <h3>روابط</h3>
        <a href="${rel}index.html#jobs">كل الوظائف</a>
        <a href="${rel}remote/index.html">وظائف عن بعد</a>
        <a href="${rel}fresh-graduates/index.html">وظائف حديثي التخرج</a>
        <a href="${rel}index.html#countries">وظائف حسب الدولة</a>
        <a href="${rel}scholarships/index.html">منح دراسية</a>
        <a href="${rel}hiring/this-week.html">الأكثر توظيفًا</a>
        <a href="${rel}en/uae/index.html" lang="en" dir="ltr">UAE jobs in English</a>
        <a href="${rel}visas/index.html">تأشيرات وهجرة</a>
        <a href="${rel}articles/index.html">مقالات التوظيف</a>
        <a href="${rel}cv.html">منشئ السيرة الذاتية</a>
        <a href="${rel}ats-check.html">فاحص توافق السيرة مع ATS</a>
        <a href="${rel}saved.html">الوظائف المحفوظة</a>
        <a href="${rel}feed.xml">خلاصة الوظائف (RSS)</a>
        <a href="${rel}post.html">انشر وظيفة</a>
      </div>
      <div>
        <h3>معلومات</h3>
        <a href="${rel}about.html">عن الموقع وكيف نجمع الوظائف</a>
        <a href="${rel}contact.html">تواصل معنا</a>
        <a href="${rel}privacy.html">سياسة الخصوصية</a>
        <a href="${rel}terms.html">الشروط وإخلاء المسؤولية</a>
        <p>التقديم يتم على موقع الشركة الأصلي.</p>
      </div>
      <div>
        <h3>مواقع أخرى من معلوماتي</h3>
        <a href="https://www.maelumatii.com/">أسعار الذهب اليوم</a>
        <a href="https://mobiles.maelumatii.com/">أسعار الموبايلات</a>
        <a href="https://qahwa.maelumatii.com/">دليل القهوة الخليجي</a>
        <a href="https://tools.maelumatii.com/">أدوات الخليج</a>
        <a href="https://www.mawaqitak.tech/">مواقيتك</a>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© ${new Date().getFullYear()} ${site.brand.nameAr} — ${site.brand.nameEn}</span>
      <span>الوظائف محدَّثة من مصادر الشركات وجهات التوظيف المعلنة.</span>
    </div>
  </div>
</footer>`;

// Manual in-page ad unit removed at the owner's request (2026-12-12).
// Auto ads stay on: the adsbygoogle.js loader in the head is untouched.
const AD_UNIT = '';
// Article units: one after the 2nd paragraph of the guide body, a second before an h2 past the middle only when the body is over 800 words.
function placeArticleAds(html) {
  const a = html.indexOf('<div class="panel prose">');
  if (a < 0) return html;
  const e = html.indexOf('id="faq"', a) > 0 ? html.lastIndexOf('<div class="panel prose" id="faq">') : html.indexOf('</main>', a);
  const end = e > a ? e : html.indexOf('</main>', a);
  let seg = html.slice(a, end);
  const words = seg.replace(/<script[\s\S]*?<\/script>|<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  if (words < 400) return html;
  let i = 0, n = 0, p2 = -1;
  while (n < 2) { const j = seg.indexOf('</p>', i); if (j < 0) return html; n++; i = j + 4; if (n === 2) p2 = i; }
  const hs = [...seg.matchAll(/<h2[\s>]/g)].map((x) => x.index).filter((x) => x > p2);
  let out = seg.slice(0, p2) + AD_UNIT + seg.slice(p2);
  if (words > 800) {
    const mid = Math.floor(out.length / 2);
    const nx = [...out.matchAll(/<h2[\s>]/g)].map((x) => x.index).find((x) => x > mid);
    if (nx) out = out.slice(0, nx) + AD_UNIT + out.slice(nx);
  }
  return html.slice(0, a) + out + html.slice(end);
}
function page({ title, desc, body, rel = '', canonical = '', jsonld = null, lang = 'ar', alternates = [], ogType = 'website', noindex = false, relPrev = '', relNext = '' }) {
  const ld = jsonld ? (Array.isArray(jsonld) ? jsonld : [jsonld]) : [];
  return `<!doctype html>
<html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}" />${noindex ? '\n<meta name="robots" content="noindex, follow" />' : ''}
<meta name="google-site-verification" content="OtdPPxckbaYczk95WPlDMmXaSAeyShpoUTQnykp74Qc" />
<meta name="theme-color" content="#0e7c66" />
<link rel="manifest" href="${rel}manifest.json" />
<link rel="icon" href="${rel}favicon.ico" sizes="any" />
<link rel="icon" href="${rel}favicon.svg" type="image/svg+xml" />
<meta property="og:type" content="${ogType}" />
<meta property="og:locale" content="${lang === 'ar' ? 'ar_AR' : 'en_US'}" />
<meta name="twitter:card" content="summary_large_image" />
<meta property="og:title" content="${esc(title)}" />
<meta property="og:description" content="${esc(desc)}" />
<meta property="og:site_name" content="${site.brand.nameAr}" />
<meta property="og:image" content="${site.baseUrl}/og-image.png" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta name="twitter:image" content="${site.baseUrl}/og-image.png" />
${canonical ? `<link rel="canonical" href="${canonical}" />\n<meta property="og:url" content="${canonical}" />` : ''}
${relPrev ? `<link rel="prev" href="${relPrev}" />` : ''}${relNext ? `<link rel="next" href="${relNext}" />` : ''}
${alternates.map((a) => `<link rel="alternate" hreflang="${a.hreflang}" href="${a.href}" />`).join('\n')}
${ld.map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`).join('\n')}
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap" />
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap" rel="stylesheet" media="print" onload="this.media='all'" />
<noscript><link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap" rel="stylesheet" /></noscript>
<link rel="stylesheet" href="${rel}styles.css" />
<script>try{if(localStorage.getItem('gj-theme')==='dark')document.documentElement.setAttribute('data-theme','dark')}catch(e){}</script>
${ADS_HEAD}
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.maelumatiiCampaign=function(){try{var q=new URLSearchParams(location.search);var f=function(k){var v=q.get(k);if(!v)return '';v=v.toLowerCase();if(v.length<1||v.length>64)return '';if(!/^[a-z0-9._~-]+$/.test(v))return '';return v};var s=f('utm_source'),m=f('utm_medium'),c=f('utm_campaign');if(!s||!m||!c)return {};return {campaign_source:s,campaign_medium:m,campaign_name:c}}catch(e){return {}}};window.maelumatiiPageLocation=function(){var b=location.origin+location.pathname,c=window.maelumatiiCampaign();return c.campaign_source?b+'?utm_source='+c.campaign_source+'&utm_medium='+c.campaign_medium+'&utm_campaign='+c.campaign_name:b};gtag('set',{page_location:window.maelumatiiPageLocation()});gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});window.maelumatiiAnalyticsGrant=function(){gtag('consent','update',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});gtag('js',new Date());gtag('config','G-Q7K73K3F6R',Object.assign({page_location:window.maelumatiiPageLocation()},window.maelumatiiCampaign()));var g=document.createElement('script');g.async=true;g.src='https://www.googletagmanager.com/gtag/js?id=G-Q7K73K3F6R';document.head.appendChild(g);};
(function(){
var K='maelumatii-consent',V='2',ID='G-Q7K73K3F6R';
var L=((document.documentElement.lang||'ar')+'').slice(0,2).toLowerCase();
var T={
ar:{t:'نستخدم Google Analytics على مواقع maelumatii.com. اختيارك هنا يسري على كل مواقع maelumatii.com لمدة سنة، ورابط «إعدادات التحليلات» في التذييل يغيّره أو يسحبه للجميع. لا يُرسل أي شيء قبل موافقتك.',y:'موافق',n:'لا أوافق',link:'إعدادات التحليلات',cur:'اختيارك الحالي: ',none:'لم تختر بعد',g:'موافق',d:'لا أوافق'},
en:{t:'We use Google Analytics across the maelumatii.com sites. Your choice here applies to all of them for a year, and the "Analytics settings" link in the footer changes or withdraws it for all of them. Nothing is sent before you agree.',y:'Agree',n:'No thanks',link:'Analytics settings',cur:'Current choice: ',none:'No choice yet',g:'granted',d:'declined'},
de:{t:'Wir nutzen Google Analytics auf den maelumatii.com-Websites. Ihre Auswahl hier gilt ein Jahr lang für alle diese Websites; über den Link „Analytics-Einstellungen“ in der Fußzeile ändern oder widerrufen Sie sie für alle. Vor Ihrer Zustimmung wird nichts gesendet.',y:'Zustimmen',n:'Ablehnen',link:'Analytics-Einstellungen',cur:'Aktuelle Auswahl: ',none:'Noch keine Auswahl',g:'zugestimmt',d:'abgelehnt'},
es:{t:'Usamos Google Analytics en los sitios de maelumatii.com. Tu elección aquí vale para todos ellos durante un año; el enlace «Ajustes de analíticas» del pie la cambia o la retira para todos. No se envía nada hasta que aceptes.',y:'Aceptar',n:'Rechazar',link:'Ajustes de analíticas',cur:'Elección actual: ',none:'Aún no hay elección',g:'aceptado',d:'rechazado'}
};
var s=T[L]||T.en;
var G='granted'+V;
function cookieVal(){var p=document.cookie.split('; ');for(var i=0;i<p.length;i++){var q=p[i].split('=');if(q[0]===K)return q[1]}return null}
function cookiesWritable(){try{document.cookie='maelumatii-consent-probe=1;path=/;max-age=60;SameSite=Lax';var ok=document.cookie.indexOf('maelumatii-consent-probe=1')!==-1;document.cookie='maelumatii-consent-probe=;path=/;max-age=0;SameSite=Lax';return ok}catch(e){return false}}
var canCookie=cookiesWritable();
/* The choice is versioned. A grant recorded under the earlier one-site notice stored the bare
   value 'granted'; that value is not consent for the wider set of sites, so it is ignored and the
   banner asks again. A refusal stored 'denied' is kept exactly as it was: no banner, tag off.
   Resolution order: when cookies are writable the cookie is the only source of truth, so a missing
   or expired cookie means "no choice" and the banner asks again rather than resurrecting an older
   localStorage answer. localStorage is read only when cookies are blocked. The cookie holds nothing
   but the answer and exists only to remember it, which is the strictly-necessary case ePrivacy
   allows without consent. It covers the analytics tags only; the AdSense tags are not covered. */
function readChoice(){var v;if(canCookie){v=cookieVal()}else{try{v=localStorage.getItem(K)}catch(e){v=null}}return (v===G||v==='denied')?v:null}
function saveChoice(v){try{localStorage.setItem(K,v)}catch(e){}if(canCookie){try{document.cookie=K+'='+v+';domain=.maelumatii.com;path=/;max-age=31536000;SameSite=Lax;Secure'}catch(e){}}}
function clearAnalyticsCookies(){var names=['_ga','_ga_Q7K73K3F6R'],doms=['','domain=.maelumatii.com;','domain='+location.hostname+';'];for(var i=0;i<names.length;i++){for(var j=0;j<doms.length;j++){try{document.cookie=names[i]+'=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;'+doms[j]}catch(e){}}}}
function apply(v){
if(v===G){
window['ga-disable-'+ID]=false;
if(window.google_tag_manager){gtag('consent','update',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'})}
else if(typeof window.maelumatiiAnalyticsGrant==='function'){window.maelumatiiAnalyticsGrant()}
}else{
window['ga-disable-'+ID]=true;
clearAnalyticsCookies();
}
}
var openPanel=null;
function panel(mode){
var cur=readChoice();
var d=document.createElement('div');
d.setAttribute('role','dialog');d.setAttribute('aria-label',s.t);
d.setAttribute('dir',(L==='ar'||L==='ur')?'rtl':'ltr');
d.style.cssText='position:fixed;left:0;right:0;bottom:0;z-index:2147483000;background:#161616;color:#fff;font:14px/1.5 system-ui,-apple-system,Segoe UI,Tahoma,Arial,sans-serif;padding:12px 16px;display:flex;gap:12px;align-items:center;justify-content:center;flex-wrap:wrap;box-shadow:0 -2px 12px rgba(0,0,0,.28)';
var p=document.createElement('span');p.style.cssText='max-width:640px';
p.textContent=s.t+(mode==='settings'?' '+s.cur+(cur===G?s.g:cur==='denied'?s.d:s.none):'');
var bs='min-width:104px;padding:8px 16px;border-radius:8px;border:1px solid #fff;background:transparent;color:#fff;font:inherit;cursor:pointer';
var b1=document.createElement('button');b1.type='button';b1.style.cssText=bs;b1.textContent=s.y;
var b2=document.createElement('button');b2.type='button';b2.style.cssText=bs;b2.textContent=s.n;
b1.onclick=function(){saveChoice(G);d.remove();apply(G);};
b2.onclick=function(){saveChoice('denied');d.remove();apply('denied');};
d.appendChild(p);d.appendChild(b1);d.appendChild(b2);
document.body.appendChild(d);
return d;
}
function addFooterLink(){
var a=document.createElement('a');
a.href='#';a.textContent=s.link;
a.style.cssText='display:inline-block;margin:8px 0;font-size:12px;opacity:.75;text-decoration:underline;cursor:pointer';
a.onclick=function(e){e.preventDefault();if(!document.querySelector('[role=dialog][data-ga-panel]')){var el=panel('settings');if(el)el.setAttribute('data-ga-panel','1');}};
var f=document.querySelector('footer')||document.body;
if(f!==document.body&&f.lastElementChild){f.insertBefore(a,f.lastElementChild)}else{f.appendChild(a)}
}
function start(){
var cur=readChoice();
if(cur)apply(cur);else{var el=panel('banner');if(el)el.setAttribute('data-ga-panel','1')}
addFooterLink();
}
if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
})();</script>
</head>
<body>
${nav(rel, lang)}
${body}
${footer(rel, lang)}
<script src="${rel}app.js" defer></script>
<script>(function(){var b=document.getElementById('gjThemeBtn');if(b){function dk(){return document.documentElement.getAttribute('data-theme')==='dark'}function p(){b.textContent=dk()?'☀️':'🌙';b.setAttribute('aria-pressed',String(dk()))}p();b.addEventListener('click',function(){var n=dk()?'light':'dark';document.documentElement.setAttribute('data-theme',n);try{localStorage.setItem('gj-theme',n)}catch(e){}p()})}})();if('serviceWorker'in navigator)navigator.serviceWorker.register('${rel}sw.js').catch(function(){});</script>
</body>
</html>`;
}

const hueOf = (s) => { let h = 0; for (const ch of String(s || '')) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; };
const cityClean = (c) => String(c || '').replace(/,\s*[a-z]{2}$/i, '').replace(/,\s*(Saudi Arabia|United Arab Emirates|UAE|Qatar|Kuwait|Bahrain|Oman)$/i, '').trim();
const GENERIC = /^تفاصيل الوظيفة على/;
// جهات توظيف (وكالات) معروفة تنشر عبر أنظمة التوظيف: توضّم بوسم وليست "صفحة الشركة الرسمية"
const AGENCY_SOURCES = new Set(['eram talent', 'searchplus hr', 'hudsonmanpower', 'hudson manpower', 'nova by korn ferry', 'korn ferry', 'tajhr', 'taj hr', 'maharah human resources company', 'maharah', 'goodman masson muscat', 'goodman masson', 'echeloncareers', 'echelon careers', 'azmtalent', 'azm talent', 'whitecollarshrm', 'whitecollars hr']);
const isAgencyName = (n) => AGENCY_SOURCES.has(String(n || '').toLowerCase().trim());
const isAgency = (j) => isAgencyName(j.source) || isAgencyName(j.company);

// شروط الجنسية أو اللغة أو الجنس الظاهرة في الإعلان تُبرز كوسوم ولا تسقط في الترجمة
const COND_RULES = [
  [/saudi (nationals?|citizens?)( only)?|saudis only|for saudis|saudi only|سعودي(ين)? فقط/i, 'للسعوديين'],
  [/uae nationals?( only)?|emiratis? (only|national)|for emiratis|إماراتي(ين)? فقط/i, 'لمواطني الإمارات'],
  [/qatari nationals?|for qataris|قطري(ين)? فقط/i, 'للقطريين'],
  [/kuwaiti nationals?|for kuwaitis|كويتي(ين)? فقط/i, 'للكويتيين'],
  [/bahraini nationals?|for bahrainis|بحريني(ين)? فقط/i, 'للبحرينيين'],
  [/omani nationals?|for omanis|عماني(ين)? فقط/i, 'للعُمانيين'],
  [/gcc nationals?|خليجي(ين)? فقط/i, 'لمواطني الخليج'],
  [/emiratisation|saudization|برنامج التوطين/i, 'ضمن التوطين'],
  [/arabic (speaker|speaking|language)|fluent (in )?arabic|native arabic|arabic (is )?required|speak arabic|يجيد(ون)? العربية|إجادة العربية/i, 'تُشترط العربية'],
  [/female (only|candidates?|applicants?)|for females?|ladies only|للسيدات فقط/i, 'للسيدات'],
  [/male (only|candidates?)|for males?|للرجال فقط/i, 'للرجال'],
];
function condTags(j) {
  const text = [j.title, j.summary || '', ...(j.paragraphs || []).slice(0, 6).map((p) => p.slice(0, 300))].join('\n');
  const out = [];
  for (const [re, tag] of COND_RULES) if (re.test(text) && !out.includes(tag)) out.push(tag);
  return out;
}

function card(j, rel = '') {
  const hue = hueOf(j.company);
  const fresh = j.posted && (Date.now() - new Date(j.posted + 'T00:00:00Z').getTime()) < 2 * 86400000;
  const showSum = j.summary && !GENERIC.test(j.summary);
  const ctags = condTags(j);
  const agency = isAgency(j);
  return `<article class="job-card" data-country="${esc(j.country)}" data-cat="${j.category}" data-type="${esc(j.type)}" data-lang="${j.lang || 'en'}" data-text="${esc(((j.titleAr || '') + ' ' + j.title + ' ' + j.company + ' ' + j.city + ' ' + j.summary + ' ' + catName(j.category)).toLowerCase())}">
    <div class="job-card__head">
      <div class="avatar" style="--h:${hue}" aria-hidden="true">${esc(initials(j.company))}</div>
      <div class="job-card__title">
        <h3><a ${titleAttrs(j)} href="${rel}jobs/${j.id}.html">${titleInner(j)}</a></h3>${j.titleAr && j.titleAr !== j.title ? `<p class="job-card__orig" dir="auto">${esc(j.title)}</p>` : ''}
      </div>
      ${fresh ? '<span class="badge-new">جديد</span>' : ''}
    </div>
    <p class="job-card__meta">${esc(j.company)}${j.city ? `<span class="dot"></span>${esc(cityClean(j.city))}` : ''}</p>
    ${showSum ? `<p class="job-card__summary google-anno-skip" dir="auto">${esc(j.summary)}</p>` : ''}
    <div class="job-card__tags">
      <span class="tag tag--brand">${esc(catName(j.category))}</span>
      <span class="tag" data-lang-tag>${j.lang === 'ru' || j.lang === 'unk' ? LANG_NOTE[j.lang] : (LANG_TAG[j.lang] || 'إنجليزي')}</span>
      <span class="tag${j.type === 'عن بعد' ? ' tag--remote' : ''}">${esc(j.type)}</span>
      ${j.country && j.country !== j.type ? `<span class="tag">${esc(j.country)}</span>` : ''}
      ${agency ? '<span class="tag tag--agency">عبر وكالة توظيف</span>' : ''}
      ${ctags.map((t) => `<span class="tag tag--cond">${esc(t)}</span>`).join('\n      ')}
    </div>
    <div class="job-card__foot">
      <span class="posted">${esc(j.own ? `روجع ${fmtDate(j.checked)}` : daysAgo(j.posted))}</span>
      <span style="display:flex;gap:8px;align-items:center"><button type="button" class="save-job-btn" data-save-job="${esc(j.id)}" data-save-title="${esc(j.titleAr || j.title)}" data-save-co="${esc(j.company)}">☆ حفظ</button><span class="cta-link">عرض ←</span></span>
    </div>
  </article>`;
}

// ---------- الرئيسية ----------
const HOME_N = 36;
const byNewest = (a, b) => (b.posted || '').localeCompare(a.posted || '');
// تنويع أصحاب العمل: بطاقة واحدة لكل جهة في أول N بطاقة، وباقي إعلانات الجهة نفسها بعدها
function diversify(list, firstN) {
  const head = [], tail = [], seen = new Set();
  for (const j of list) {
    const k = String(j.company || j.source || j.id).toLowerCase().replace(/\s+/g, ' ').trim();
    if (head.length < firstN && !seen.has(k)) { seen.add(k); head.push(j); } else tail.push(j);
  }
  return head.concat(tail);
}
const homeJobs = diversify([...jobs].sort(byNewest), HOME_N).slice(0, HOME_N);
const countryOrder = ['الإمارات', 'السعودية', 'الكويت', 'قطر', 'البحرين', 'عُمان'];
const byCountry = {};
for (const j of jobs) byCountry[j.country] = (byCountry[j.country] || 0) + 1;
const FLAG = { 'الإمارات': 'AE', 'السعودية': 'SA', 'الكويت': 'KW', 'قطر': 'QA', 'البحرين': 'BH', 'عُمان': 'OM' };
const countryCards = [...countryOrder].sort((a, b) => (byCountry[b] || 0) - (byCountry[a] || 0))
  .map((c) => {
    const n = byCountry[c] || 0;
    const label = n ? (n < 60 ? `${n} وظيفة · تغطية محدودة` : `${n} وظيفة`) : 'قريبًا';
    return `<a class="country-card${n ? (n < 60 ? ' is-weak' : '') : ' is-empty'}" href="${n ? `country/${CSLUG[c]}.html` : '#countries'}"><i class="flag">${FLAG[c] || ''}</i><b>${esc(c)}</b><span>${label}</span></a>`;
  })
  .join('');

const presentCats = [...new Set(jobs.map((j) => j.category))];
const catChips = presentCats.map((c) => `<button class="chip" data-cat="${c}">${esc(catName(c))}</button>`).join('');


// ---- الصفحة الرئيسية: كتلة تعريفية. كل رقم هنا محسوب من data/jobs.json، ولا رقم مكتوب بيد. ----
const cairoDateStr = (d) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Cairo', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
const TODAY_CAIRO = cairoDateStr(new Date());
const openJobs = jobs.filter((j) => !j.closed);
const jobsToday = openJobs.filter((j) => j.posted === TODAY_CAIRO).length;
const employerCount = new Set(openJobs.map((j) => j.company)).size;
// الإمارات السبع: نطابق أسماءها داخل حقل المنطقة أو المدينة، لأن الحقل نفسه نص حر بأشكال مختلفة
const EMIRATES = [['أبوظبي', /abu ?dhabi|al ?ain|al ?dhafra|أبوظبي|العين|الظفرة/i], ['دبي', /dubai|دبي/i], ['الشارقة', /sharjah|الشارقة/i], ['عجمان', /ajman|عجمان/i], ['رأس الخيمة', /ras al ?khaimah|رأس الخيمة|راس الخيمة/i], ['الفجيرة', /fujairah|الفجيرة/i], ['أم القيوين', /umm al ?quwain|أم القيوين/i]];
const emiratesCovered = new Map();
for (const j of openJobs) {
  if (j.countryCode !== 'AE') continue;
  const hay = `${j.addr?.region || ''} ${j.city || ''}`;
  for (const [ar, re] of EMIRATES) if (re.test(hay)) { emiratesCovered.set(ar, (emiratesCovered.get(ar) || 0) + 1); break; }
}
const catCounts = new Map();
for (const j of openJobs) catCounts.set(j.category, (catCounts.get(j.category) || 0) + 1);
const topCats = [...catCounts].sort((a, b) => b[1] - a[1]).slice(0, 6);
const empCounts = new Map();
for (const j of openJobs) empCounts.set(j.company, (empCounts.get(j.company) || 0) + 1);
const topEmps = [...empCounts].sort((a, b) => b[1] - a[1]).slice(0, 6);
// مدن الإمارات التي لها صفحة مركز فعلية: نفس شرط CITY_SLUG (٨ وظائف أو أكثر ومفتاح في CITY_AR)
const aeCityCount = new Map();
for (const j of openJobs) if (j.countryCode === 'AE' && j.city) aeCityCount.set(j.city, (aeCityCount.get(j.city) || 0) + 1);
const emirateHubs = [...aeCityCount].filter(([c, n]) => n >= 8 && Object.keys(CITY_AR).some((e) => CITY_AR[e] === c))
  .sort((a, b) => b[1] - a[1]).slice(0, 7)
  .map(([c, n]) => { const k = Object.keys(CITY_AR).find((e) => CITY_AR[e] === c); return [c, k.replace(/\s+/g, '-'), n]; });
const dataStamp = new Intl.DateTimeFormat('ar-EG', { timeZone: 'Africa/Cairo', day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit', numberingSystem: 'latn' }).format(new Date());
// عمر البيانات: «آخر تحديث» أعلاه هو وقت البناء، وهو لا يقول شيئًا عن عمر ما بُني عليه. لو توقّف
// الجمع (تعطّل الجدول، أو نفدت حصة الإرسال) يُعاد البناء على بيانات قديمة ويظل الختم يبدو حديثًا.
// الختم الصادق هو runAt في data/ingest-report.json: وقت آخر جمع فعلي من صفحات الشركات.
// القاعدة: تحت أربع ساعات لا نقول شيئًا (السقف التصميمي نحو 2.6 ساعة، فما دونها عمل طبيعي)،
// وفوقها نقولها بصراحة بدل أن تبدو الصفحة حالّة.
const ingestRunAt = (() => {
  try { return JSON.parse(fs.readFileSync(path.join(DATA, 'ingest-report.json'), 'utf8')).runAt || null; } catch { return null; }
})();
const ingestAgeH = ingestRunAt ? (Date.now() - new Date(ingestRunAt).getTime()) / 36e5 : null;
// صيغة العدد بالعربية: ٣-١٠ «ساعات»، وما فوقها «ساعة»، والواحدة والمثنى لهما لفظهما.
// Main, 27 Dec: on a jobs site the freshness sentence is the product, so the unit has to follow the gap.
// This used to round to whole hours first, so a seven-minute gap (0.12h -> 0) printed "ساعة واحدة" while
// the build stamp beside it said the build was seven minutes old - two numbers on one line contradicting
// each other. Under an hour now reads in minutes; an hour and over keeps the hour forms.
function ageWordsAr(h) {
  const mins = Math.max(0, Math.round(h * 60));
  if (mins < 60) {
    if (mins <= 1) return 'دقيقة واحدة';
    if (mins === 2) return 'دقيقتين';
    return mins <= 10 ? `${mins} دقائق` : `${mins} دقيقة`;
  }
  const n = Math.round(h);
  if (n <= 1) return 'ساعة واحدة';
  if (n === 2) return 'ساعتين';
  return n <= 10 ? `${n} ساعات` : `${n} ساعة`;
}
const ingestStampAr = ingestRunAt ? new Intl.DateTimeFormat('ar-EG', { timeZone: 'Africa/Cairo', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', numberingSystem: 'latn' }).format(new Date(ingestRunAt)) : 'وقت غير مسجل';
const dataStaleNote = ingestAgeH !== null && ingestAgeH > 4
  ? ` <b>لكن آخر جمع للإعلانات من صفحات الشركات كان قبل ${ageWordsAr(ingestAgeH)} (${ingestStampAr} بتوقيت القاهرة)، فقد تكون بعض الإعلانات المغلقة ما زالت معروضة هنا.</b>`
  : '';
const arDay = (iso) => new Intl.DateTimeFormat('ar-EG', { timeZone: 'Africa/Cairo', day: 'numeric', month: 'long', numberingSystem: 'latn' }).format(new Date(iso + 'T00:00:00Z'));
const arDayYear = (iso) => new Intl.DateTimeFormat('ar-EG', { timeZone: 'Africa/Cairo', day: 'numeric', month: 'long', year: 'numeric', numberingSystem: 'latn' }).format(new Date(iso + 'T00:00:00Z'));
// Seven days ending on the build day (Cairo). The anchor and the filter read the same two variables, so the
// printed window is always the window that was counted, and it moves only because the day moves.
const postedMax = TODAY_CAIRO;
const WEEK_AGO = new Date(Date.parse(postedMax) - 6 * 86400000).toISOString().slice(0, 10);
const postedLast7 = openJobs.filter((j) => j.posted && j.posted >= WEEK_AGO && j.posted <= postedMax).length;
const countryRows = countryOrder.filter((c) => byCountry[c]).map((c) => [`<a href="country/${CSLUG[c]}.html">${esc(c)}</a>`, byCountry[c].toLocaleString('en')]);
if (byCountry['عن بعد']) countryRows.push(['عن بعد', byCountry['عن بعد'].toLocaleString('en')]);
const countrySum = countryOrder.reduce((n, c) => n + (byCountry[c] || 0), 0) + (byCountry['عن بعد'] || 0);
const noCountry = openJobs.length - countrySum;
if (noCountry > 0) countryRows.push(['غير محدّد الدولة', noCountry.toLocaleString('en')]);
const countryNote = `سطر «عن بعد» هو إعلانات لا دولة لها، ولهذا لا تظهر في أي صفحة دولة. مجموع العمود يساوي عدد الإعلانات المعروضة أعلاه (${openJobs.length.toLocaleString('en')}) بالضبط.` + (noCountry > 0 ? ` ويُضاف سطر «غير محدّد الدولة» لـ${noCountry.toLocaleString('en')} إعلانًا لا يذكر دولة في مصدره.` : '');
const tbl = (head, rows, note = '') => `<table style="width:100%;border-collapse:collapse;font-size:15px;margin:10px 0">${head ? `<thead><tr>${head.map((h, i) => `<th style="text-align:${i ? 'left' : 'right'};padding:8px 6px;border-bottom:2px solid var(--line);font-weight:700">${esc(h)}</th>`).join('')}</tr></thead>` : ''}<tbody>${rows.map((r) => `<tr>${r.map((c, i) => `<td style="text-align:${i ? 'left' : 'right'};padding:8px 6px;border-bottom:1px solid var(--line)">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>${note ? `<p class="muted-note">${note}</p>` : ''}`;
const homePitch = `
  <section class="section section--tight" id="about-site">
    <div class="container">
      <style>#about-site .hero__stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:14px 0 6px}
#about-site .hero__stats .stat{text-align:center;padding:10px 6px}
#about-site .hub-links{line-height:2}
#about-site ol{padding-inline-start:22px;line-height:1.9}
@media(max-width:640px){#about-site .hero__stats{grid-template-columns:repeat(2,minmax(0,1fr))}}</style>
      <div class="panel">
        <h2>ما هذا الموقع، وكيف تصل الوظائف إلى هنا</h2>
        <p>${esc(site.brand.nameAr)} يعرض إعلانات التوظيف التي تنشرها الشركات بنفسها على صفحات التوظيف الخاصة بها في الخليج، ويضع على كل إعلان رابطًا إلى صفحة الشركة حيث التقديم. لا حساب ولا تسجيل، والتقديم دائمًا عند صاحب العمل.</p>
        <p><b>كيف يصل الإعلان إلى هذه الصفحة:</b></p>
        <ol>
          <li>الشركة تنشر الإعلان على نظام التوظيف الذي تستخدمه — <span dir="ltr">Greenhouse, Workable, Lever, Ashby, SmartRecruiters, Recruitee, Oracle, Teamtailor, Zoho Recruit</span> — أو على صفحة توظيف عامة.</li>
          <li>نقرأ قائمة الوظائف من الصفحة نفسها كل ساعة، وننقل نص الإعلان كما هو.</li>
          <li>نعيد التحقق أن الإعلان ما زال معروضًا عند الشركة. ما يختفي من مصدره يختفي من هنا في البناء التالي، وأي إعلان يبقى معروضًا 90 يومًا كحد أقصى ثم يُسحب.</li>
          <li>نعيد بناء الصفحات كل ساعة، فما يُنشر عند الشركة يظهر هنا في غضون ساعة تقريبًا.</li>
        </ol>
        <p>ما لا يظهر هنا: الوظائف التي لا تُنشر على صفحة توظيف إلكترونية — إعلانات الجرائد والمكاتب الحكومية والمتاجر التي تعلن على واتساب — لا نراها ولا نستطيع عرضها. لذلك هذا الموقع ليس كل سوق العمل الخليجي، بل الإعلانات التي تُنشر إلكترونيًا على صفحات الشركات، والتغطية أقوى في الإمارات والسعودية منها في بقية الدول.</p>
        <p class="muted-note" lang="en" dir="ltr"><b>In English:</b> ${esc(site.brand.nameEn)} republishes job ads that employers publish on their own careers pages across the Gulf — read from applicant tracking systems such as Greenhouse, Workable, Lever, Ashby, SmartRecruiters and Recruitee, and checked hourly. Each ad links to the employer's page, where you apply. Ads that disappear from the employer's page leave this site at the next rebuild, and nothing stays listed longer than 90 days. Jobs that are never published on a careers page are not covered.</p>
      </div>
      <div class="panel">
        <h2>الأرقام الآن (${arDayYear(TODAY_CAIRO)})</h2>
        <div class="hero__stats">
          <div class="stat"><b>${openJobs.length.toLocaleString('en')}</b><span>إعلانًا معروضًا الآن</span></div>
          <div class="stat"><b>${employerCount.toLocaleString('en')}</b><span>شركة وجهة توظيف</span></div>
          <div class="stat"><b>${countryOrder.filter((c) => byCountry[c]).length}</b><span>دول خليجية</span></div>
          <div class="stat"><b>${catCounts.size}</b><span>تخصصًا وظيفيًا</span></div>
        </div>
        <p>نُشر ${postedLast7.toLocaleString('en')} من هذه الإعلانات في الأيام السبعة الأخيرة (${arDay(WEEK_AGO)} – ${arDay(postedMax)}). التاريخ المذكور هو تاريخ نشر الإعلان نفسه كما أعلنته الشركة، لا تاريخ إضافته إلى الموقع.</p>
        ${tbl(['الدولة', 'إعلانات معروضة'], countryRows, countryNote)}
        <p class="muted-note">كل رقم في هذه الصفحة محسوب من الإعلانات المعروضة على الموقع لحظة البناء. ليست تقديرات ولا إحصاءات رسمية للسوق.</p>
      </div>
      <div class="panel">
        <h2>ابدأ من الإمارة أو التخصص</h2>
        <p class="hub-links"><b>الإمارات والمدن:</b> ${emirateHubs.map(([c, sl, n]) => `<a href="city/${sl}.html">وظائف ${esc(c)} (${n})</a>`).join(' · ')}</p>
        <p class="hub-links"><b>التخصصات:</b> ${topCats.map(([c, n]) => `<a href="category/${c}.html">${esc(catName(c))} (${n})</a>`).join(' · ')}</p>
        <p class="hub-links"><b>بقية التخصصات:</b> ${[...catCounts].sort((a, b) => b[1] - a[1]).slice(6).map(([c, n]) => `<a href="category/${c}.html">${esc(catName(c))} (${n})</a>`).join(' · ')}</p>
      </div>
      <div class="panel">
        <h2>أكثر الشركات والقطاعات إعلانًا الآن</h2>
        ${tbl(['الشركة', 'إعلانات مفتوحة'], topEmps.map(([c, n]) => [esc(c), n.toLocaleString('en')]), 'أكثر الشركات إعلانًا بين الإعلانات المعروضة الآن. العدد يشمل كل إعلانات الشركة المفتوحة عندنا، لا وظيفة واحدة.')}
        ${tbl(['التخصص', 'إعلانات مفتوحة'], topCats.map(([c, n]) => [`<a href="category/${c}.html">${esc(catName(c))}</a>`, `${n.toLocaleString('en')} (${Math.round((n / openJobs.length) * 100)}٪)`]), 'النسبة من إجمالي الإعلانات المعروضة الآن. التصنيف يأتي من الإعلان نفسه أو من عنوانه، وهو تصنيفنا لا تصنيف رسمي.')}
      </div>
      <div class="panel">
        <h2>آخر تحديث: ماذا يعني هذا الختم</h2>
        <p>هذه الصفحة بُنيت في ${dataStamp} بتوقيت القاهرة. آخر قراءة فعلية لصفحات الشركات كانت في ${ingestRunAt ? ingestStampAr : 'وقت غير مسجل'}${ingestAgeH !== null ? ` (قبل ${ageWordsAr(ingestAgeH)})` : ''}.</p>
        <p>الفرق بين الوقتين هو عمر البيانات: إعلان نُشر عند الشركة بعد وقت القراءة لن يظهر هنا حتى البناء التالي، وإعلان أُغلق عندها قد يبقى معروضًا حتى ذلك الحين.${dataStaleNote}</p>
        <p class="muted-note">نعرض تاريخ النشر المعلن في الإعلان وتاريخ آخر تحقق منه حيث تتوفر، ولا نكتب تاريخًا لا يقابله حدث.</p>
      </div>
    </div>
  </section>
`;

// كتلة تعريفية لصفحة الإمارات: نفس مبدأ الصفحة الرئيسية، بأرقام محسوبة من قائمة هذه الصفحة
function countryPitch(list, cc) {
  const open = list.filter((j) => !j.closed);
  const emps = new Set(open.map((j) => j.company)).size;
  const cov = new Map();
  let unclassified = 0;
  for (const j of open) {
    const hay = `${j.addr?.region || ''} ${j.city || ''}`;
    let hit = false;
    for (const [ar, re] of EMIRATES) if (re.test(hay)) { cov.set(ar, (cov.get(ar) || 0) + 1); hit = true; break; }
    if (!hit) unclassified++;
  }
  const cityCnt = new Map();
  for (const j of open) if (j.city) cityCnt.set(j.city, (cityCnt.get(j.city) || 0) + 1);
  const hubs = [...cityCnt].filter(([c, n]) => n >= 8 && Object.keys(CITY_AR).some((e) => CITY_AR[e] === c))
    .sort((a, b) => b[1] - a[1]).slice(0, 7)
    .map(([c, n]) => { const k = Object.keys(CITY_AR).find((e) => CITY_AR[e] === c); return [c, k.replace(/\s+/g, '-'), n]; });
  const cats = [...new Set(open.map((j) => j.category))]
    .map((c) => [c, open.filter((j) => j.category === c).length]).sort((a, b) => b[1] - a[1]);
  const empsTop = Object.entries(open.reduce((m, j) => { m[j.company] = (m[j.company] || 0) + 1; return m; }, {})).sort((a, b) => b[1] - a[1]).slice(0, 10);
  const posted7 = open.filter((j) => j.posted && j.posted >= WEEK_AGO && j.posted <= postedMax).length;
  const emirateRows = [...cov].sort((a, b) => b[1] - a[1]).map(([ar, n]) => [ar, n.toLocaleString('en'), `${Math.round((n / open.length) * 100)}٪`]);
  if (unclassified) emirateRows.push(['غير محدّد الإمارة', unclassified.toLocaleString('en'), `${Math.round((unclassified / open.length) * 100)}٪`]);
  return `<div class="panel google-anno-skip">
      <h2>وظائف ${esc(cc)} اليوم: كيف تُجمع هذه القائمة</h2>
      <p>نجمع هذه الإعلانات من صفحات التوظيف الرسمية للشركات وجهات التوظيف — <span dir="ltr">Greenhouse, Workable, Lever, Ashby, SmartRecruiters, Recruitee, Oracle, Teamtailor, Zoho Recruit</span> — ونعيد قراءتها كل ساعة. ما يختفي من صفحة الشركة يختفي من هنا في البناء التالي، وأي إعلان يبقى 90 يومًا كحد أقصى. لا حساب ولا تسجيل، والتقديم دائمًا على صفحة الشركة.</p>
      <div class="hero__stats" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:14px 0 6px">
        <div class="stat" style="text-align:center;padding:10px 6px"><b>${open.length.toLocaleString('en')}</b><span>إعلانًا معروضًا الآن</span></div>
        <div class="stat" style="text-align:center;padding:10px 6px"><b>${emps.toLocaleString('en')}</b><span>شركة وجهة توظيف</span></div>
        <div class="stat" style="text-align:center;padding:10px 6px"><b>${posted7.toLocaleString('en')}</b><span>نُشر في آخر 7 أيام</span></div>
        <div class="stat" style="text-align:center;padding:10px 6px"><b>${cov.size}</b><span>من ${EMIRATES.length} إمارات</span></div>
      </div>
      <h3>الإعلانات حسب الإمارة</h3>
      ${tbl(['الإمارة', 'إعلانات', 'النسبة'], emirateRows, 'الإمارة مأخوذة من حقل المدينة أو المنطقة في الإعلان بمطابقة اسم الإمارة كما هو. سطر «غير محدّد» يعني أن الحقلين لم يطابقا اسم أي من الإمارات السبع، لا أن الإعلان بلا مكان، ولا نوزّعه بالتخمين.')}
      <p class="hub-links"><b>مدن لها صفحات:</b> ${hubs.map(([c, sl, n]) => `<a href="../city/${sl}.html">${esc(c)} (${n})</a>`).join(' · ')}</p>
      <h3>أكثر التخصصات إعلانًا</h3>
      ${tbl(['التخصص', 'إعلانات', 'النسبة'], cats.slice(0, 8).map(([c, n]) => [`<a href="../category/${c}.html">${esc(catName(c))}</a>`, n.toLocaleString('en'), `${Math.round((n / open.length) * 100)}٪`]), 'التصنيف من الإعلان نفسه أو من عنوانه، وهو تصنيفنا لا تصنيف رسمي.')}
      <h3>أكثر الشركات إعلانًا</h3>
      ${tbl(['الشركة', 'إعلانات مفتوحة'], empsTop.map(([c, n]) => [COMP_SLUG.has(c) ? `<a href="../company/${COMP_SLUG.get(c)}.html">${esc(c)}</a>` : esc(c), n.toLocaleString('en')]), 'العدد يشمل كل إعلانات الشركة المفتوحة عندنا الآن.')}
      <p class="muted-note">آخر بناء لهذه الصفحة: ${dataStamp} بتوقيت القاهرة. آخر قراءة لصفحات الشركات: ${ingestRunAt ? ingestStampAr : 'غير مسجل'}${ingestAgeH !== null ? ` (قبل ${ageWordsAr(ingestAgeH)})` : ''}.${dataStaleNote}</p>
      ${cc === 'الإمارات' ? '<p><a href="../en/uae/index.html" lang="en" dir="ltr">This list in English</a></p>' : ''}
    </div>`;
}


const indexBody = `
<main>
  <section class="hero">
    <div class="container">
      <span class="hero__eyebrow">وظائف محدَّثة من إعلانات الشركات</span>
      <h1>وظائف الخليج <span>في مكان واحد</span></h1>
      <p class="lead">ابحث في إعلانات التوظيف المنشورة على صفحات الشركات في الإمارات والسعودية وبقية دول الخليج، وانتقل مباشرة إلى الإعلان الأصلي للتقديم.</p>
      <div class="hero__stats">
        <div class="stat"><b>${jobs.length}</b><span>وظيفة معروضة</span></div>
        <div class="stat"><b>${new Set(jobs.map((j) => j.company)).size}</b><span>شركة</span></div>
        <div class="stat"><b>${countryOrder.filter((c) => byCountry[c]).length}</b><span>دول خليجية</span></div>
      </div>
      ${site.demoMode ? `<div class="notice"><b>تنبيه:</b> ${esc(site.demoNote)}</div>` : ''}
    </div>
  </section>
${homePitch}

  <section class="section section--tight" id="countries">
    <div class="container">
      <div class="section-head"><div><h2>وظائف حسب الدولة</h2><p>اختر الدولة لعرض الوظائف المتاحة فيها.</p></div></div>
      <div class="countries">${countryCards}</div>
      <p class="coverage-note">${esc(site.coverageNote)}</p>
    </div>
  </section>

  <section class="section section--tight" id="savedJobsSec" hidden>
    <div class="container">
      <p class="saved-link"><a href="saved.html">⭐ وظائفي المحفوظة</a> <span class="muted-note">محفوظة في متصفحك للرجوع والتقديم لاحقًا.</span></p>
      <div id="savedJobsList" class="jobs-grid"></div>
    </div>
  </section>

  <section class="section" id="jobs">
    <div class="container">
      <div class="section-head"><div><h2>أحدث الوظائف</h2><p>مرتبة من الأحدث إعلانًا.</p></div></div>
      ${enLegend(homeJobs)}
      <div class="toolbar">
        <div class="chips">
          <button class="chip is-active" data-cat="">كل التخصصات</button>
          ${catChips}
        </div>
        <select id="langFilter" aria-label="لغة الإعلان">
          <option value="">كل اللغات</option>
          <option value="ar">إعلانات بالعربية</option>
          <option value="en">إعلانات بالإنجليزية</option>
        </select>
        <select id="typeFilter" aria-label="نوع الدوام">
          <option value="">كل أنواع الدوام</option>
          <option value="دوام كامل">دوام كامل</option>
          <option value="دوام جزئي">دوام جزئي</option>
          <option value="عن بعد">عن بعد</option>
          <option value="عقد">عقد</option>
          <option value="تدريب">تدريب</option>
        </select>
        <span class="toolbar__count" id="count">${jobs.length} وظيفة</span>
      </div>
      <div class="jobs-grid" id="grid">
        ${homeJobs.map((j) => card(j)).join('\n')}
      </div>
      <div class="more-wrap" style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><a class="btn btn--ghost" id="moreBtn" href="jobs/index.html">عرض كل الوظائف (${jobs.length})</a><a class="btn btn--ghost" href="fresh-graduates/index.html">وظائف حديثي التخرج</a></div>
      <div class="empty" id="empty" hidden>لا توجد وظائف مطابقة للبحث. جرّب كلمة أخرى أو أزل الفلاتر.</div>
    </div>
  </section>

  <section class="section section--tight" id="guides">
    <div class="container">
      <div class="section-head"><div><h2>مقالات ومنشئ السيرة الذاتية</h2><p>إرشادات مبنية على مصادر رسمية، وأداة مجانية لإنشاء سيرتك.</p></div><a class="btn btn--ghost" href="articles/index.html">كل المقالات</a></div>
      <div class="articles-grid">
        <a class="article-card" href="cv.html"><h3>منشئ السيرة الذاتية المجاني</h3><p>املأ النموذج وحمّل سيرتك PDF بدون حساب.</p></a>
        <a class="article-card" href="ats-check.html"><h3>فاحص توافق السيرة الذاتية مع ATS</h3><p>قارن سيرتك بإعلان الوظيفة واكتشف الكلمات المفتاحية الناقصة فورًا.</p></a>
        <a class="article-card" href="articles/how-to-write-a-cv.html"><h3>كيف تكتب سيرة ذاتية واضحة</h3><p>الأقسام والتنسيق والتخصيص للوظيفة.</p></a>
        <a class="article-card" href="articles/interview-preparation.html"><h3>التحضير للمقابلة الوظيفية</h3><p>الأسئلة والأمثلة وما تفعله يوم المقابلة.</p></a>
        <a class="article-card" href="articles/uae-end-of-service-gratuity.html"><h3>مكافأة نهاية الخدمة في الإمارات</h3><p>الشروط وطريقة الحساب من المصدر الرسمي.</p></a>
      </div>
    </div>
  </section>

  <section class="section section--tight">
    <div class="container">
      <div class="section-head"><div><h2>كيف يعمل الموقع</h2><p>ثلاث خطوات فقط.</p></div></div>
      <div class="steps">
        <div class="step"><i>1</i><b>ابحث بالدولة أو التخصص</b><p>اختر الدولة والتخصص، أو اكتب اسم الوظيفة أو الشركة.</p></div>
        <div class="step"><i>2</i><b>راجع تفاصيل الإعلان</b><p>كل وظيفة لها صفحة توضح المسمى والشركة والمدينة ونوع الدوام.</p></div>
        <div class="step"><i>3</i><b>قدّم على الموقع الأصلي</b><p>زر التقديم ينقلك إلى إعلان الشركة نفسه، لتقدّم مباشرة عندهم.</p></div>
      </div>
    </div>
  </section>

  

  <section class="section section--tight" id="walk-in-guide">
    <div class="container">
      <div class="section-head"><div><h2>المقابلات المباشرة</h2><p>في الضيافة والتجزئة والخدمات تُعلن شركات كثيرة في الإمارات مقابلات مباشرة في مقرها دون موعد مسبق.</p></div></div>
      <div class="panel google-anno-skip"><p>الدليل يشرح كيف تُعلن هذه المقابلات، وما تأخذه معك، وكيف تتأكد أن الإعلان ليس مقابل رسوم: <a href="/walk-in/">المقابلات المباشرة في الإمارات: دليل عملي</a></p></div>
    </div>
  </section>

  <section class="section section--tight">
    <div class="container">
      <div class="cta">
        <div>
          <h2>عندك وظيفة شاغرة؟</h2>
          <p>أرسل تفاصيل الوظيفة وسنضيفها إلى الموقع.</p>
        </div>
        <a class="btn" href="post.html">انشر وظيفة</a>
      </div>
    </div>
  </section>
</main>`;

// Main، 1 يناير 2027: بناءٌ خطؤه الممكن حذف ثلاثة آلاف صفحة حيّة لا يجوز أن يحسب ذلك العدد من مدخل
// قد يعود فارغًا بصمت. نأخذ قائمة الصفحات المعروضة قبل المسح، ونقارنها بما بُني بعده.
const pagesBefore = (() => { try { return fs.readdirSync(path.join(OUT, 'jobs')).filter((f) => f.endsWith('.html')); } catch { return []; } })();
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, 'jobs'), { recursive: true });

fs.writeFileSync(
  path.join(OUT, 'index.html'),
  page({
    title: `وظائف الخليج اليوم: توظيف محدّث يوميًا من مواقع الشركات | ${site.brand.nameAr}`,
    desc: `وظائف الخليج محدَّثة يوميًا: الإمارات والسعودية والكويت وقطر والبحرين وعُمان، ووظائف عن بعد. ابحث عن وظيفتك وقدّم على الإعلان الأصلي.`,
    body: indexBody,
    canonical: site.baseUrl + '/',
    jsonld: [
      { '@context': 'https://schema.org', '@type': 'WebSite', name: site.brand.nameAr, alternateName: site.brand.nameEn, url: site.baseUrl + '/', inLanguage: 'ar' },
      { '@context': 'https://schema.org', '@type': 'Organization', name: site.brand.nameAr, url: site.baseUrl + '/', logo: site.baseUrl + '/favicon.svg' },
      { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: homeJobs.map((j, i) => ({ '@type': 'ListItem', position: i + 1, url: `${site.baseUrl}/jobs/${j.id}.html`, name: j.titleAr || j.title })) },
    ],
  })
);



// ---- صفحات الشركات وعناوين فريدة ----
const slugify = (t) => String(t || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40);
const compCount = new Map();
for (const j of jobs) compCount.set(j.company, (compCount.get(j.company) || 0) + 1);
const COMP_SLUG = new Map();
// أسماء العرض: اسم الشركة يأتي أحيانًا من معرّف لوحة التوظيف (AECOM2, EtihadAirways5) فتبدو الصفحة
// مولّدة. نعرض الاسم النظيف فقط حين نكون واثقين منه، وإلا يبقى كما هو (19 Dec, أحمد).
const DISPLAY = new Map([['AECOM2', 'AECOM'], ['AccorHotel', 'Accor'], ['AccorCorpo', 'Accor'], ['EtihadAirways5', 'Etihad Airways']]);
const coName = (c) => DISPLAY.get(c) || c;
// شركات لها مقال «كيف أقدم» — يُربط صفحة الشركة بالمقال، والمقال يعود إلى صفحة الشركة.
const CO_ARTICLE = new Map([['AECOM', 'aecom-careers'], ['Accor', 'accor-careers'], ['Rotana Hotels', 'rotana-careers']]);
{ const used = new Set();
  for (const [c, n] of compCount) { if (!slugify(c)) continue; let sl = slugify(c); while (used.has(sl)) sl += '-2'; used.add(sl); COMP_SLUG.set(c, sl); } }

// ---- مراكز المدن والدولة × المجال ----
const CITY_SLUG = new Map();
{ const cnt = new Map(); for (const j of jobs) cnt.set(j.city, (cnt.get(j.city) || 0) + 1);
  const used = new Set();
  for (const [c, n] of cnt) { if (n < 8) continue; const k = Object.keys(CITY_AR).find((e) => CITY_AR[e] === c && !used.has(e.replace(/\s+/g, '-'))); if (!k) continue; const sl = k.replace(/\s+/g, '-'); used.add(sl); CITY_SLUG.set(c, sl); } }
const COMBO = new Map();
{ const cnt = new Map(); for (const j of jobs) { const k = j.country + '|' + j.category; cnt.set(k, (cnt.get(k) || 0) + 1); }
  for (const [k, n] of cnt) { if (n < 5) continue; const [c, cat] = k.split('|'); if (CSLUG[c]) COMBO.set(k, `${CSLUG[c]}-${cat}`); } }
const UAE_EN = uaeEnglish({ jobs, CITY_SLUG, COMBO });
const titleGroups = new Map();
for (const j of jobs) { const k = `${j.titleAr || j.title}|${j.company}|${j.city}`.toLowerCase(); (titleGroups.get(k) || titleGroups.set(k, []).get(k)).push(j); }
for (const g of titleGroups.values()) if (g.length > 1) g.forEach((j) => { j.titleSuffix = ` (رقم ${j.id.slice(-5)})`; });

// ---- ملخص عربي آلي مبني فقط على ما ورد في نص الإعلان ----
const SKILLS = ['Excel', 'SQL', 'Python', 'Java', 'JavaScript', 'TypeScript', 'React', 'Node.js', 'AWS', 'Azure', 'Kubernetes', 'Docker', 'Power BI', 'Tableau', 'SAP', 'Oracle', 'Salesforce', 'HubSpot', 'AutoCAD', 'Revit', 'Primavera', 'MS Project', 'Figma', 'Photoshop', 'Illustrator', 'SEO', 'Google Analytics', 'CRM', 'ERP', 'IFRS', 'PMP', 'CPA', 'ACCA', 'CFA', 'Agile', 'Scrum', 'Jira', 'Go', 'Kotlin', 'Swift', 'PHP', 'C++', '.NET', 'Linux', 'Terraform', 'Excel'];
const skillRe = (k) => new RegExp('(^|[^A-Za-z0-9+#.])' + k.replace(/[.+]/g, '\\$&') + '(?![A-Za-z0-9+#])', k === 'Go' ? '' : 'i');
const LEVELS = [[/\b(intern|internship|trainee)\b/i, 'تدريب'], [/\b(graduate|junior|entry)\b/i, 'مبتدئ / خريج جديد'], [/\b(head of|director|vp|vice president|chief)\b/i, 'إدارة عليا'], [/\b(manager|lead|principal|supervisor)\b/i, 'إشراف / إدارة'], [/\bsenior\b/i, 'خبرة متقدمة (Senior)']];
const PAY_UNIT = { YEAR: 'سنويًا', MONTH: 'شهريًا', HOUR: 'بالساعة', WEEK: 'أسبوعيًا', DAY: 'يوميًا' };
// مدة ظهور الإعلان: صاحب العمل لا يعلن موعد إغلاق، فنقول ذلك بصراحة بدل أن نقدّم نافذتنا كأنها موعده.
function expiryNote(j) {
  if (j.closed) return 'أغلقت الجهة المعلنة التقديم على هذه الوظيفة. الصفحة باقية للاطلاع، لكن التقديم مغلق.';
  if (j.own) return `${j.expires ? `آخر موعد للتقديم ذكره صاحب العمل: ${fmtDate(j.expires)}. ` : ''}لخصنا الإعلان من صفحة صاحب العمل، وكان مفتوحًا عند آخر مراجعة يوم ${fmtDate(j.checked)}.`;
  if (j.expires && /^\d{4}-\d{2}-\d{2}$/.test(j.expires)) return `صاحب العمل حدد موعد إغلاق التقديم: ${j.expires}.`;
  const declared = j.reviewUntil || addDays(j.posted || TODAY, 60);
  return declared > TODAY
    ? 'صاحب العمل لم يحدد موعد إغلاق. نُبقي الإعلان ظاهرًا 90 يومًا من تاريخ النشر، وهو نفس الحد الذي نزيل الإعلان عنده، ونمدّده فقط ما دام لا يزال منشورًا عند صاحب العمل.'
    : 'صاحب العمل لم يحدد موعد إغلاق. نتحقق من الإعلان يوميًا على صفحة صاحب العمل، ويبقى ظاهرًا هنا ما دام منشورًا هناك.';
}

// Facts the employer published itself, shown as written. A field the ad does not state is omitted
// rather than filled with a default. Rendered only on pages listed in data/enrich-cohort.json.
// The pay an employer actually stated, as HTML: the structured range when the source gave one, else the
// free-text salary, else empty (caller decides the fallback wording). Amount and currency sit in one
// dir="ltr" run because inside Arabic text the bidi algorithm would otherwise reverse the min and the max.
function payHtml(j) {
  if (j.pay && j.pay.cur && j.pay.min) {
    const amt = j.pay.min === j.pay.max ? j.pay.min.toLocaleString('en') : j.pay.min.toLocaleString('en') + ' - ' + j.pay.max.toLocaleString('en');
    const money = '<span dir="ltr">' + esc(amt) + ' ' + esc(j.pay.cur) + '</span>';
    const unit = PAY_UNIT[j.pay.unit] || '';
    const range = unit ? money + ' ' + esc(unit) : money;
    // The employer often states something next to the range ("Offers Equity", a shift allowance). That note
    // is part of what they published, so it stays: the range first, then the note, and only when stated.
    const note = payNote(j);
    return note ? range + ' · <span dir="ltr">' + esc(note) + '</span>' : range;
  }
  if (j.salary) return '<span dir="ltr">' + esc(j.salary) + '</span>';
  return '';
}

// Whatever the employer wrote after the range in its own salary line, e.g. "SAR 180K - SAR 275K • Offers Equity".
function payNote(j) {
  const parts = String(j.salary || '').split(/[\u2022|]/);
  return parts.length > 1 ? parts.slice(1).join(' ').replace(/\s+/g, ' ').trim() : '';
}

function employerFacts(j) {
  const rows = [];
  const apply = String(j.applyUrl || '').trim();
  if (/^https?:\/\//i.test(apply)) {
    let host = '';
    try { host = new URL(apply).host.replace(/^www\./, ''); } catch (e) { host = ''; }
    rows.push(['جهة التقديم', '<a href="' + esc(apply) + '" target="_blank" rel="noopener nofollow" dir="ltr">' + esc(host || apply) + '</a> - صفحة التقديم الرسمية لصاحب العمل']);
  }
  const pay = payHtml(j);
  if (pay) rows.push(['الراتب المعلن', pay]);
  const exp = /^\d{4}-\d{2}-\d{2}$/.test(j.expires || '') ? j.expires : '';
  if (exp && exp >= TODAY) rows.push(['آخر موعد للتقديم كما أعلنه صاحب العمل', esc(fmtDate(exp))]);
  if (!rows.length) return '';
  const dl = rows.map(([k, v]) => '<div><dt>' + esc(k) + '</dt><dd>' + v + '</dd></div>').join('');
  return '<div class="panel employer-facts" style="margin:18px 0;padding:16px 18px;border:1px solid #e6e8ec;border-radius:14px"><h2 style="margin:0 0 10px;font-size:1.05rem">حقائق معلنة من صاحب العمل</h2><dl class="facts" style="margin:0">' + dl + '</dl><p class="muted-note" style="margin:10px 0 0">هذه الحقول منقولة كما هي من إعلان صاحب العمل. ما لم يذكره الإعلان لا نكتبه هنا، والباقي في الإعلان الأصلي عبر الرابط أعلاه.</p></div>';
}

function arSummary(j) {
  const text = (j.paragraphs || []).join('\n');
  const out = [];
  const lv = LEVELS.find(([re]) => re.test(j.title));
  if (lv) out.push(['المستوى حسب العنوان', lv[1]]);
  if (j.pay) {
    const range = `${j.pay.min === j.pay.max ? j.pay.min.toLocaleString('en') : j.pay.min.toLocaleString('en') + ' - ' + j.pay.max.toLocaleString('en')} ${j.pay.cur} ${PAY_UNIT[j.pay.unit] || ''}`.trim();
    // Same rule as the sidebar: the range first, then whatever the employer wrote beside it, so the two
    // panels on one page can never state the salary differently.
    const note = payNote(j);
    out.push(['الراتب المعلن', note ? `${range} · ${note}` : range]);
  }
  else if (j.salary) out.push(['الراتب المعلن', j.salary]);
  let yrs = text.match(/(\d{1,2})\s*\+?\s*(?:years|yrs)\b[^.\n]{0,50}experience/i) || text.match(/experience[^.\n]{0,40}?(\d{1,2})\s*\+?\s*(?:years|yrs)/i) || text.match(/خبرة[^.\n]{0,30}?(\d{1,2})\s*(?:سنوات|سنة)/);
  if (yrs && +yrs[1] >= 1 && +yrs[1] <= 25) out.push(['الخبرة المذكورة', `${yrs[1]}${/\+/.test(yrs[0]) ? '+' : ''} سنوات، كما ورد في نص الإعلان`]);
  const edu = [];
  if (/\b(ph\.?d|doctorate)\b|دكتوراه/i.test(text)) edu.push('دكتوراه');
  if (/\bmaster'?s?\b|\bmba\b|ماجستير/i.test(text)) edu.push('ماجستير');
  if (/\bbachelor'?s?\b|\bb\.?sc\b|بكالوريوس/i.test(text)) edu.push('بكالوريوس');
  else if (/\b(university )?degree\b|درجة جامعية/i.test(text)) edu.push('درجة جامعية');
  if (/\bdiploma\b|دبلوم/i.test(text)) edu.push('دبلوم');
  if (edu.length) out.push(['المؤهل المذكور', edu.join('، ')]);
  const langs = [];
  if (/arabic[^.\n]{0,40}(fluen|native|proficien|speak|written|language)|(fluen|native|proficien|speak)[^.\n]{0,30}arabic/i.test(text)) langs.push('العربية');
  if (/english[^.\n]{0,40}(fluen|native|proficien|speak|written|language)|(fluen|native|proficien|speak)[^.\n]{0,30}english/i.test(text)) langs.push('الإنجليزية');
  if (langs.length) out.push(['اللغات المذكورة', langs.join('، ')]);
  const sk = [...new Set(SKILLS.filter((k) => skillRe(k).test(text)))].slice(0, 8);
  if (sk.length) out.push(['أدوات ومهارات مذكورة', sk.join('، ')]);
  if (/\b(saudi|emirati|kuwaiti|qatari|omani|bahraini) national/i.test(j.title + ' ' + text.slice(0, 600))) out.push(['ملاحظة', 'يذكر الإعلان مواطنين بعينهم (National). راجع نص الإعلان الأصلي لمعرفة الشرط بدقة']);
  return out;
}


// ---- شروط الأهلية كما وردت حرفيًا في الإعلان (جنسية، تأشيرة، إقامة، رخصة قيادة، تنقل، الخ) ----
const ELIG_RE = /(\bnational(s|ity)?\b|\bcitizen(s|ship)?\b|\bemirati\b|\bsaudi\b[^.]{0,25}\b(national|citizen)|\bvisa\b|\bresiden(cy|t)\b|\bwork permit\b|\bnoc\b|\bdriving licen[sc]e\b|\bown (car|vehicle|transport)\b|\b(willing|able|ready) to relocat|\brelocat(e|ion) (to|is|required)|\bright to work\b|\beligible\b|\bmust (be|hold|have) (a )?(valid|based|located|resident|available)|\bmale\b|\bfemale\b|\bage\b.{0,10}\d|جنسية|مواطن|إقامة|تأشيرة|رخصة قيادة)/i;
function eligibility(j) {
  const sents = (j.paragraphs || []).join('\n').split(/\n|(?<=[.!?؟])\s+/).map((x) => x.replace(/^[•\-*\s]+/, '').trim()).filter((x) => x.length >= 20 && x.length <= 260);
  const seen = new Set(); const out = [];
  for (const t of [j.title, ...sents]) {
    if (!ELIG_RE.test(t) || /equal opportunit|discriminat|regardless of|without regard|privacy|cookies|benefits (vary|include)|perks|may include|vary by (country|location)|we offer|health ?care|insurance|paid (leave|time)|wellness/i.test(t)) continue;
    const k = t.toLowerCase(); if (seen.has(k)) continue; seen.add(k); out.push(t);
    if (out.length >= 4) break;
  }
  return out;
}


// ---- دليل الوظيفة: محتوى منظم مبني على بيانات الإعلان فقط ----
function sectionLines(j, startRe, stopRe) {
  const ps = (j.paragraphs || []).map((x) => x.replace(/^[•\-*\s]+/, '').trim()).filter(Boolean);
  const i = ps.findIndex((p) => p.length < 60 && startRe.test(p));
  if (i < 0) return [];
  const out = [];
  for (const p of ps.slice(i + 1, i + 14)) {
    if (p.length < 60 && stopRe.test(p)) break;
    if (p.length >= 25 && p.length <= 220) out.push(p);
    if (out.length >= 3) break;
  }
  return out;
}
const DUTY_RE = /responsib|duties|what you.?ll do|the role|key tasks|your role|المهام|المسؤوليات/i;
const REQ_RE = /qualif|requirement|about you|what you.?ll bring|what we.?re looking|skills|experience|المؤهلات|المتطلبات/i;
const keyDuties = (j) => sectionLines(j, DUTY_RE, REQ_RE);
const keyReqs = (j) => sectionLines(j, REQ_RE, /benefit|what we offer|about us|why join|apply|المزايا/i);
const AR_TR = fs.existsSync(path.join(DATA, 'ar-translations.json')) ? JSON.parse(fs.readFileSync(path.join(DATA, 'ar-translations.json'), 'utf8')) : {};
// ترجمة سطر إعلان إنجليزي: نستخدم الترجمة المخزنة فقط إذا كان النص الإنجليزي مطابقًا تمامًا
// data/ar-lines.json: ترجمة آلية يفحصها scripts/ar-titles.mjs سطرًا سطرًا؛ الترجمة اليدوية تسبقها دائمًا.
const AR_AUTO = fs.existsSync(path.join(DATA, 'ar-lines.json')) ? JSON.parse(fs.readFileSync(path.join(DATA, 'ar-lines.json'), 'utf8')) : {};
// Both roles read every hand dictionary (1 Jan 2027): a line translated for one role and not the
// other stayed in the todo for ever, because the todo writer and the renderer disagreed about what
// "translated" means. Main asked for the disagreement to go, not for the todo to be silenced.
const trLine = (en) => AR_TR[en] || AR_AUTO[en] || AR_FB[en] || '';
const AR_FB = fs.existsSync(path.join(DATA, 'ar-fallback.json')) ? JSON.parse(fs.readFileSync(path.join(DATA, 'ar-fallback.json'), 'utf8')) : {};
const fbLine = (en) => AR_FB[en] || AR_TR[en] || AR_AUTO[en] || '';
// مقتطفات مترجمة: بعض الإعلانات لا تفصل المهام والمتطلبات في عناوين نتعرف عليها، فلا يجد المستخرج
// شيئًا. لهذه الصفحات نترجم أول ثلاث فقرات جوهرية من الإعلان. الترجمات تُحفظ في
// data/ar-fallback.json منفصلة عن data/ar-translations.json حتى يبقى واضحًا أي ملخص مبني على أسطر
// أقسام وأي ملخص مبني على مقتطفات، فنصلح المقتطفات وحدها إن قرأت بشكل سيئ.
const FB_SKIP = /:\s*$|\?\s*$|^\s*(join us|we.re|we are|about us|here.s what|the company is|our team)/i;
function fbLines(j) {
  return (j.paragraphs || []).map((x) => String(x).replace(/^[•\-*\s]+/, '').trim())
    .filter((t) => t.length >= 60 && t.length <= 240 && t !== j.title && !FB_SKIP.test(t))
    .slice(0, 3);
}
function arLines(j) {
  const d = keyDuties(j).map(trLine).filter(Boolean);
  const r = keyReqs(j).map(trLine).filter(Boolean);
  const fb = d.length + r.length === 0 ? fbLines(j).map(fbLine).filter(Boolean) : [];
  const auto = [...keyDuties(j), ...keyReqs(j)].some((l) => !AR_TR[l] && AR_AUTO[l]) || (fb.length > 0 && fbLines(j).some((l) => !AR_FB[l] && AR_AUTO[l]));
  return { d, r, fb, auto, n: d.length + r.length };
}
function roleGuide(j) {
  const sm = Object.fromEntries(arSummary(j));
  const tl = j.lang === 'ar' ? null : arLines(j);
  const duties = tl ? tl.d : keyDuties(j);
  const where = [...new Set([j.city, j.country && j.country !== 'عن بعد' ? j.country : ''].filter(Boolean))].join('، ');
  const steps = [
    'افتح الإعلان الأصلي عبر زر التقديم واقرأه كاملًا، فهو المرجع الوحيد للشروط.',
    sm['أدوات ومهارات مذكورة'] ? `عدّل سيرتك الذاتية لتبرز ما ينطبق عليك فعلًا من: ${sm['أدوات ومهارات مذكورة']}.` : 'عدّل سيرتك الذاتية لتطابق كلمات الإعلان التي تنطبق عليك فعلًا.',
    `${isAgency(j) ? 'هذا الإعلان عبر وكالة توظيف تنوب عن صاحب العمل، والتقديم يتم على صفحتها' : `قدّم عبر صفحة ${j.company} الرسمية`}. لا تدفع أي رسوم لأحد مقابل التقديم.`,
  ];
  return `<div class="panel role-guide"><h2>عن الوظيفة ولمن تناسب</h2>
    <p><b>${esc(j.titleAr || j.title)}</b> لدى ${esc(j.company)}، في ${esc(where)}، ${esc(j.type)}${j.remote ? '، ويذكر الإعلان العمل عن بعد' : ''}. الوظيفة ضمن مجال «${esc(catName(j.category))}».</p>
    ${duties.length ? `<h3>أبرز المهام${tl ? ' (ترجمة عربية لأسطر الإعلان)' : ' كما ذكرها الإعلان'}</h3><ul>${duties.map((d) => `<li dir="auto">${esc(d)}</li>`).join('')}</ul>` : ''}
    ${tl && tl.r.length ? `<h3>أبرز المتطلبات (ترجمة عربية لأسطر الإعلان)</h3><ul>${tl.r.map((d) => `<li dir="auto">${esc(d)}</li>`).join('')}</ul>` : ''}
    ${tl && tl.fb && tl.fb.length ? `<h3>مقتطفات مترجمة من نص الإعلان</h3><ul>${tl.fb.map((d) => `<li dir="auto">${esc(d)}</li>`).join('')}</ul><p class="muted-note">الإعلان لا يفصل المهام والمتطلبات في عناوين، فهذه مقتطفات من وصفه ترجمناها كما هي. النص الأصلي أدناه.</p>` : ''}
    ${tl && tl.auto ? '<p class="muted-note">الترجمة آلية وقد لا تكون دقيقة، والمرجع هو نص الإعلان الأصلي أدناه.</p>' : ''}
    ${!duties.length && !(tl && tl.r.length) && !(tl && tl.fb && tl.fb.length) ? '<p>المهام والمتطلبات التفصيلية في نص الإعلان الأصلي أدناه، منشورة كما كتبها صاحب العمل ولم نترجمها. اقرأها هناك قبل التقديم.</p>' : ''}
    <h3>خطوات التقديم</h3><ol>${steps.map((d) => `<li>${esc(d)}</li>`).join('')}</ol>
    <p class="muted-note">هذا الدليل مبني على بيانات الإعلان فقط. وقد تساعدك <a href="${'../'}articles/how-to-write-a-cv.html">كتابة السيرة الذاتية</a> و<a href="${'../'}articles/interview-preparation.html">التحضير للمقابلة</a>.</p></div>`;
}

// ---- سياسة الفهرسة: كل صفحة وظيفة مفهرسة ----
// (8 Dec 2026, قرار أحمد) Every job page is a real posting from a real employer, so every page is
// indexable and every job URL is listed in the sitemap. The board had been hiding 84% of its own
// pages from Google: 1,158 of 1,383 carried noindex and only 202 URLs reached sitemap-jobs. The old
// rule indexed a page only when a human had already translated 3+ ad lines into Arabic and 4+ facts
// could be extracted, so it measured our own enrichment, not the ad: 1,000 of the 1,154 hidden pages
// carried 1,500+ characters of the employer's text. Pages that are genuinely empty (a title and
// nothing else) are counted and reported by the keeper, not hidden here.
for (const j of jobs) {
  const desc = (j.paragraphs || []).join(' ').replace(/\s+/g, ' ').trim();
  const facts = arSummary(j).filter(([k]) => k !== 'المستوى حسب العنوان').length + (eligibility(j).length ? 1 : 0);
  j.facts = facts; j.arN = j.lang === 'ar' ? 99 : arLines(j).n;
  j.descLen = desc.length;
  j.lowValue = false;
}
// ---- أرقام محسوبة من قائمتنا، لا من الإعلان ----
// A job page that only repeats the employer's ad gives Google nothing it does not already have, and
// that is why these pages get indexed and then dropped. These are three facts that exist nowhere on
// the ad: how long it has been open, how many roles that employer has open with us right now, and how
// many open roles share its place and field. Every number prints the sample it came from, and a group
// under 10 renders nothing at all rather than a number with a caveat beside it. Computed per build, so
// they move with the list, and dated so a reader can tell how old the number is.
const FACTS_MIN = 10;
const coCount = new Map();
const grpCount = new Map();
const cityCount = new Map();
for (const j of jobs) {
  const co = (j.company || '').trim();
  if (co) coCount.set(co, (coCount.get(co) || 0) + 1);
  const g = j.country + '|' + j.category;
  grpCount.set(g, (grpCount.get(g) || 0) + 1);
  if (j.city) cityCount.set(j.city, (cityCount.get(j.city) || 0) + 1);
}
// صيغة عدد الأيام بالعربية: 1 «يوم»، 2 «يومين»، 3-10 جمع «أيام»، 11+ مفرد منصوب «يومًا».
const dayForm = (n) => {
  if (n === 1) return 'يوم';
  if (n === 2) return 'يومين';
  if (n >= 3 && n <= 10) return `${n} أيام`;
  return `${n} يومًا`;
};
const openDays = (iso) => {
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
  const d = new Date(iso + 'T00:00:00Z');
  if (isNaN(d)) return null;
  return Math.max(0, Math.floor((Date.now() - d.getTime()) / 86400000));
};
const factBlock = (j) => {
  const rows = [];
  const days = openDays(j.posted);
  if (days !== null) rows.push(`<li>إعلان صاحب العمل منشور <b>${days === 0 ? 'اليوم' : 'منذ ' + dayForm(days)}</b>، حسب تاريخ النشر الذي ذكره (${esc(fmtDate(j.posted))}).</li>`);
  const co = (j.company || '').trim();
  const coN = co ? (coCount.get(co) || 0) : 0;
  if (coN >= FACTS_MIN) rows.push(`<li><b>${esc(co)}</b> لديها <b>${coN.toLocaleString('en')} وظيفة مفتوحة</b> في قائمتنا الآن، وهذه واحدة منها.</li>`);
  const gN = grpCount.get(j.country + '|' + j.category) || 0;
  if (gN >= FACTS_MIN) rows.push(`<li>في مجال <b>${esc(catName(j.category))}</b> داخل <b>${esc(j.country)}</b>: <b>${gN.toLocaleString('en')} وظيفة مفتوحة</b> عندنا الآن، وهذه إحداها.</li>`);
  const cN = j.city ? (cityCount.get(j.city) || 0) : 0;
  if (cN >= FACTS_MIN) rows.push(`<li>في <b>${esc(cityClean(j.city))}</b> وحدها: <b>${cN.toLocaleString('en')} وظيفة مفتوحة</b> على موقعنا الآن.</li>`);
  if (!rows.length) return '';
  return `<div class="panel computed-facts" id="computed-facts"><h2>أرقام من قائمتنا، لا من الإعلان</h2><ul>${rows.join('')}</ul><p class="muted-note">محسوبة من ${jobs.length.toLocaleString('en')} إعلانًا في قائمتنا بتاريخ ${esc(fmtDate(TODAY))}، ولا تُقرأ من إعلان صاحب العمل. لا يظهر أي رقم إلا عندما تكون مجموعته ${FACTS_MIN} إعلانات أو أكثر. ليست إحصاءات سوق رسمية، وتتغير مع كل تحديث للقائمة. <a href="../about.html">كيف نجمع الإعلانات</a></p></div>`;
};

// ---------- صفحات الوظائف ----------
for (const j of jobs) {
  const related = [...jobs.filter((x) => x.id !== j.id && x.category === j.category && x.country === j.country), ...jobs.filter((x) => x.id !== j.id && x.category === j.category && x.country !== j.country)].slice(0, 4);
  const paras = (j.paragraphs || []).filter((p) => p && p.length > 1);
  const cleanEmoji = (t) => t.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, '').trim();
  const adLang = j.lang === 'en' || j.lang === 'ru' ? ` lang="${j.lang}"` : '';
  let bodyHtml = '';
  let listItems = [];
  const flushList = () => {
    if (listItems.length) {
      bodyHtml += `<ul${adLang}>${listItems.map((b) => `<li dir="auto">${esc(b)}</li>`).join('')}</ul>`;
      listItems = [];
    }
  };
  for (const raw of paras) {
    const p = raw.trim();
    if (/^[•\-*]\s/.test(p)) { listItems.push(cleanEmoji(p.replace(/^[•\-*]\s+/, ''))); continue; }
    flushList();
    bodyHtml += `<p dir="auto"${adLang}>${esc(cleanEmoji(p))}</p>`;
  }
  flushList();

  const jobUrl = site.baseUrl + `/jobs/${j.id}.html`;
  const cslug = CSLUG[j.country];
  const plain = paras.join('\n');
  const posting = {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: schemaTitle(j.title),
    description: (() => {
      const e = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      // The whole ad: Google asks for the full description, and the page shows it in full.
      const blocks = paras.map((x) => String(x).trim()).filter(Boolean);
      let html = blocks.map((x) => '<p>' + e(x) + '</p>').join('');
      if (html.replace(/<[^>]+>/g, '').length < 120) html += '<p>' + e(`${j.title} - ${j.company}${j.city ? '، ' + j.city : ''}${j.country ? '، ' + j.country : ''}. ${j.summary || ''} للتفاصيل الكاملة والتقديم راجع الإعلان الأصلي لدى صاحب العمل.`) + '</p>';
      return html;
    })(),
    identifier: { '@type': 'PropertyValue', name: j.company, value: j.id },
    datePosted: j.posted || TODAY,
    employmentType: (() => {
      if (j.type === 'دوام كامل') return 'FULL_TIME';
      if (j.type === 'دوام جزئي') return 'PART_TIME';
      if (j.type === 'عقد') return 'CONTRACTOR';
      if (j.type === 'تدريب') return 'INTERN';
      const hint = `${j.title || ''} ${plain.slice(0, 600)}`;
      if (/\b(intern|internship|trainee)\b|تدريب/i.test(hint)) return 'INTERN';
      if (/\b(part[\s-]?time)\b|دوام جزئي/i.test(hint)) return 'PART_TIME';
      if (/\b(contract|contractor|freelance|temporary)\b|عقد مؤقت/i.test(hint)) return 'CONTRACTOR';
      return 'FULL_TIME';
    })(),
    hiringOrganization: { '@type': 'Organization', name: j.company, ...(COMPANY_SITES[j.company] ? { sameAs: COMPANY_SITES[j.company] } : {}) },
    url: jobUrl,
    directApply: false,
  };
  const schemaLocality = (() => {
    if (j.city) return j.lang === 'ar' ? j.city : (CITY_EN[j.city] || j.city);
    const rawR = String(j.addr?.region || '').trim();
    if (rawR && !REGION_COUNTRY_ONLY.has(rawR.toLowerCase())) {
      return j.lang === 'ar' ? (arRegion(rawR) || undefined) : rawR;
    }
    return undefined;
  })();
  const schemaRegion = (() => {
    const rawR = String(j.addr?.region || '').trim();
    if (!rawR || REGION_COUNTRY_ONLY.has(rawR.toLowerCase())) return undefined;
    return j.lang === 'ar' ? (arRegion(rawR) || undefined) : rawR;
  })();
  const addrObj = {
    '@type': 'PostalAddress',
    addressLocality: schemaLocality || undefined,
    addressCountry: j.countryCode || undefined,
    streetAddress: j.addr?.street || undefined,
    addressRegion: schemaRegion || undefined,
    postalCode: j.addr?.postal || undefined,
  };
  if (addrObj.addressCountry || addrObj.addressLocality || addrObj.streetAddress || addrObj.addressRegion || addrObj.postalCode) {
    posting.jobLocation = { '@type': 'Place', address: addrObj };
  }
  // validThrough = موعد إغلاق أعلنه صاحب العمل فقط. بلا موعد معلن نحذف الحقل، كما تطلب جوجل؛
  // والإعلان الذي يختفي من مصدره تُزال كتلة JobPosting من صفحته في أول تحديث (صفحات الإعلان المختفي).
  if (/^\d{4}-\d{2}-\d{2}$/.test(j.expires || '') && j.expires >= TODAY) posting.validThrough = j.expires + 'T23:59:59+00:00';
  if (j.pay) posting.baseSalary = { '@type': 'MonetaryAmount', currency: j.pay.cur, value: j.pay.min === j.pay.max ? { '@type': 'QuantitativeValue', value: j.pay.min, unitText: j.pay.unit } : { '@type': 'QuantitativeValue', minValue: j.pay.min, maxValue: j.pay.max, unitText: j.pay.unit } };
  if (fullyRemote(j)) {
    posting.jobLocationType = 'TELECOMMUTE';
    posting.applicantLocationRequirements = j.countryCode
      ? { '@type': 'Country', name: j.countryCode }
      : ['SA', 'AE', 'QA', 'KW', 'BH', 'OM'].map((name) => ({ '@type': 'Country', name }));
  }
  const crumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: site.baseUrl + '/' },
      ...(cslug ? [{ '@type': 'ListItem', position: 2, name: `وظائف ${j.country}`, item: `${site.baseUrl}/country/${cslug}.html` }] : []),
      { '@type': 'ListItem', position: cslug ? 3 : 2, name: j.title, item: jobUrl },
    ],
  };
  // قرار 8 ديسمبر: أي صفحة تحمل نص إعلان صاحب العمل تُصدر JobPosting. كان الشرط 200 حرف، وهو
  // عتبة من عندنا لا من الإعلان، فمنعت الكتلة عن صفحات تحمل نص صاحب العمل فعلاً. الشرط الآن
  // وجود نص للإعلان أصلاً (40 حرفًا بعد التنظيف)؛ الصفحة التي لا نص لها لا تدّعي وظيفة.
  const realDesc = paras.join(' ').replace(/\s+/g, ' ').trim().length >= 40;
  // بلا دولة وبلا تصريح بالعمل عن بعد لا يكتمل الحقل الإلزامي للموقع، فلا نُصدر الكتلة.
  const placed = !!(posting.jobLocation?.address?.addressCountry || posting.jobLocationType);
  // An ad we summarised ourselves has no posting date from the employer; a made-up one would be worse than none.
  const jsonld = (realDesc && placed && !j.closed && !j.own) ? [posting, crumbs] : [crumbs];

  const body = `
<main>
  <section class="job-hero">
    <div class="container">
      <div class="breadcrumb"><a href="../index.html">الرئيسية</a> / ${cslug ? `<a href="../country/${cslug}.html">وظائف ${esc(j.country)}</a> / ` : ''}<a href="../category/${j.category}.html">${esc(catName(j.category))}</a> / ${esc(j.title)}</div>
      <h1 ${titleAttrs(j)}>${titleInner(j)}</h1>${j.titleAr && j.titleAr !== j.title ? `<p class="job-orig"><bdi>${esc(j.title)}</bdi></p>` : ''}
      ${j.lang === 'ru' || j.lang === 'unk' ? `<div class="job-card__tags" style="margin-top:10px"><span class="tag tag--lang">${esc(LANG_NOTE[j.lang])}</span></div>` : ''}
      <div class="job-hero__meta">
        <span>${esc(j.company)}</span>
        <span>·</span>
        <span>${esc([...new Set([j.city, j.country && j.country !== 'عن بعد' ? j.country : ''].filter(Boolean))].join('، '))}</span>
        <span>·</span>
        <span>${esc(j.type)}</span>
        ${j.posted ? `<span>·</span><span>${esc(fmtDate(j.posted))}</span>` : ''}
      </div>
      ${(() => { const ct = condTags(j); const ag = isAgency(j); return (ag || ct.length) ? `<div class="job-card__tags" style="margin-top:12px">${ag ? '<span class="tag tag--agency">عبر وكالة توظيف</span>' : ''}${ct.map((t) => `<span class="tag tag--cond">${esc(t)}</span>`).join('')}</div>` : ''; })()}
      <div class="job-hero__actions" style="margin-top:16px;display:flex;flex-wrap:wrap;gap:10px;align-items:center"><a class="btn apply-btn-top" href="${esc(j.applyUrl)}" target="_blank" rel="noopener nofollow">التقديم على الإعلان الأصلي${j.lang === 'en' ? ' · <span lang="en" dir="ltr">Apply</span>' : ''} ↗</a>${j.country === 'الإمارات' && j.lang === 'en' ? '<a lang="en" dir="ltr" style="color:#fff;text-decoration:underline;font-weight:600;padding:8px 4px" href="../en/uae/index.html">UAE jobs in English</a>' : ''}<button type="button" class="save-job-btn" data-save-job="${esc(j.id)}" data-save-title="${esc(j.titleAr || j.title)}" data-save-co="${esc(j.company)}">☆ حفظ الوظيفة</button><a class="save-job-btn" style="text-decoration:none" href="https://wa.me/?text=${encodeURIComponent((j.titleAr || j.title) + ' — ' + j.company + '\n' + jobUrl.replace(/\.html$/, ''))}" target="_blank" rel="noopener">💬 شارك واتساب</a><a class="save-job-btn" style="text-decoration:none" href="https://t.me/share/url?url=${encodeURIComponent(jobUrl.replace(/\.html$/, ''))}&text=${encodeURIComponent((j.titleAr || j.title) + ' — ' + j.company)}" target="_blank" rel="noopener">✈ شارك تيليجرام</a></div>
    </div>
  </section>

  <div class="container">
    <div class="job-layout">
      <div>
        ${ENRICH_IDS.has(j.id) ? employerFacts(j) : ''}
        ${j.lang !== 'ar' ? (() => { const sm = arSummary(j); return `<div class="panel summary-ar"><h2>ملخص سريع بالعربية</h2><p>${esc(j.titleAr || j.title)} لدى ${esc(j.company)} في ${esc(j.city)}${j.country && j.country !== 'عن بعد' && j.city !== j.country ? '، ' + esc(j.country) : ''}، ${esc(j.type)}. نص الإعلان أدناه ${LANG_LABEL[j.lang] || 'بالإنجليزية'}.</p>${sm.length ? `<ul class="facts-list">${sm.map(([k, v]) => `<li><b>${esc(k)}:</b> <span dir="auto">${esc(v)}</span></li>`).join('')}</ul>` : ''}<p class="muted-note">ملخص آلي لما ورد في الإعلان الأصلي فقط، ولا نضيف من عندنا شروطًا أو مهامًا. المرجع الوحيد هو الإعلان الأصلي لدى صاحب العمل.</p></div>`; })() : ''}
        ${roleGuide(j)}
        ${(() => { const el = eligibility(j); return el.length ? `<div class="panel elig-box"><h2>شروط ذكرها الإعلان (جنسية، تأشيرة، إقامة، تنقل)</h2><ul>${el.map((t) => `<li dir="auto">${esc(t)}</li>`).join('')}</ul><p class="muted-note">جمل منقولة حرفيًا من الإعلان الأصلي لتسهيل الانتباه لها. اقرأ الإعلان كاملًا قبل التقديم.</p></div>` : ''; })()}
        <div class="panel google-anno-skip">
          <h2>تفاصيل الوظيفة ${j.lang !== 'ar' ? `<span class="lang-badge">الإعلان ${LANG_LABEL[j.lang] || 'بالإنجليزية'}</span>` : ''}</h2>
          ${j.lang !== 'ar' && j.arN >= 3 && bodyHtml ? `<details class="orig-ad" open><summary>عرض نص الإعلان الأصلي ${LANG_LABEL[j.lang] || 'بالإنجليزية'}</summary>${bodyHtml}</details>` : ''}
          ${!(j.lang !== 'ar' && j.arN >= 3 && bodyHtml) ? (bodyHtml || `<p dir="auto">${esc(j.title)} لدى ${esc(j.company)}${j.city ? '، ' + esc(j.city) : ''}. صاحب العمل لم ينشر وصفًا مفصلًا لهذه الوظيفة، والتفاصيل الكاملة والتقديم في الإعلان الأصلي.</p>`) : ''}
          <div class="apply-box">
            <a class="btn btn--block apply-btn" href="${esc(j.applyUrl)}" target="_blank" rel="noopener nofollow">التقديم على الإعلان الأصلي</a>
            <p class="apply-note">يفتح في نافذة جديدة على موقع الشركة.</p>
          </div>
        </div>
        ${factBlock(j)}
        <div class="panel google-anno-skip">
          <h2>تنبيه من الاحتيال</h2>
          <p><b>لا تدفع أي مبلغ</b> مقابل التقديم أو المقابلة أو التأشيرة أو «ضمان الوظيفة». الشركات الجادة لا تطلب ذلك من المتقدم. لا ترسل صور جواز السفر أو بيانات البنك قبل التأكد من العرض الرسمي، وتحقق أن رابط التقديم على موقع الشركة نفسه. وإن بدا لك الإعلان مريبًا فلا تتقدم عليه، وأبلغنا عنه من صفحة <a href="../contact.html">تواصل معنا</a>.</p>
          ${isAgency(j) ? '<p>هذا الإعلان منشور عبر وكالة توظيف تنوب عن صاحب العمل، وقد يتوقف أو يُغلق في أي وقت. زر التقديم ينقلك إلى إعلان الوكالة حيث تكمل الطلب.</p>' : '<p>هذا الإعلان منشور على صفحة التوظيف الرسمية للشركة، وقد يتوقف أو يُغلق في أي وقت. زر التقديم ينقلك إلى الإعلان الأصلي حيث تكمل الطلب.</p>'}
        </div>
        <div class="panel guides-box"><h2>أدلة وحاسبات تفيدك قبل التقديم</h2><ul class="guide-links">
          <li><a href="../articles/how-to-write-a-cv.html">كيف تكتب سيرة ذاتية واضحة</a></li>
          <li><a href="../articles/cover-letter-guide.html">دليل خطاب التقديم</a></li>
          <li><a href="../articles/interview-preparation.html">التحضير للمقابلة الوظيفية</a></li>
          <li><a href="../guides/job-ad-terms.html">مصطلحات إعلانات الوظائف بالإنجليزية بالعربية</a></li>
          <li><a href="../cv.html">أنشئ سيرتك الذاتية مجانًا</a></li>
          <li><a href="../ats-check.html">افحص توافق سيرتك مع أنظمة ATS لهذا الإعلان</a></li>
          <li><a href="https://tools.maelumatii.com/calc/${j.country === 'الإمارات' ? 'end-of-service-uae/' : j.country === 'الكويت' ? 'end-of-service-kuwait/' : 'end-of-service/'}">حاسبة مكافأة نهاية الخدمة${j.country && j.country !== 'عن بعد' ? ' في ' + esc(j.country) : ''}</a></li>
          <li><a href="https://tools.maelumatii.com/calc/annual-leave/">حاسبة رصيد الإجازة السنوية ومستحقاتها</a></li>
          ${j.country === 'السعودية' ? '<li><a href="https://tools.maelumatii.com/calc/gosi-saudi/">حاسبة التأمينات الاجتماعية السعودية (GOSI)</a></li>' : ''}
          ${cslug ? `<li><a href="../country/${cslug}.html">كل وظائف ${esc(j.country)}</a></li>` : ''}
          <li><a href="../category/${j.category}.html">كل وظائف ${esc(catName(j.category))}</a></li>
        </ul></div>
        
        ${(() => {
          const L = (x) => `<li><a dir="auto" href="${x.id}.html">${esc(x.titleAr || x.title)}${x.company !== j.company ? ' — ' + esc(x.company) : ''}</a></li>`;
          const used = new Set([j.id, ...related.map((x) => x.id)]);
          const pick = (arr, n) => arr.filter((x) => !used.has(x.id)).slice(0, n).map((x) => (used.add(x.id), x));
          const sameCo = pick(jobs.filter((x) => x.company === j.company), 6);
          const sameCat = pick(jobs.filter((x) => x.category === j.category && x.country === j.country), 6);
          const sameCity = j.city ? pick(jobs.filter((x) => x.city === j.city), 6) : [];
          const grp = (h, arr) => (arr.length ? `<div><h3>${h}</h3><ul class="link-list">${arr.map(L).join('')}</ul></div>` : '');
          const cs = COMP_SLUG.get(j.company);
          const hub = [`<a href="../category/${j.category}.html">كل وظائف ${esc(catName(j.category))}</a>`, cslug ? `<a href="../country/${cslug}.html">كل وظائف ${esc(j.country)}</a>` : '', cs ? `<a href="../company/${cs}.html">كل وظائف ${esc(j.company)}</a>` : '', CITY_SLUG.get(j.city) ? `<a href="../city/${CITY_SLUG.get(j.city)}.html">وظائف ${esc(j.city)}</a>` : '', COMBO.get(j.country + '|' + j.category) ? `<a href="../hub/${COMBO.get(j.country + '|' + j.category)}.html">وظائف ${esc(catName(j.category))} في ${esc(j.country)}</a>` : '', '<a href="../articles/how-to-write-a-cv.html">كتابة السيرة الذاتية</a>', '<a href="../articles/interview-preparation.html">التحضير للمقابلة</a>', '<a href="../articles/salary-negotiation.html">التفاوض على الراتب</a>', '<a href="../guides/job-ad-terms.html">مصطلحات إعلانات الوظائف</a>', '<a href="../cv.html">منشئ السيرة الذاتية</a>', '<a href="../scholarships/index.html">منح دراسية</a>', '<a href="../visas/index.html">تأشيرات وهجرة</a>'].filter(Boolean);
          return `<div class="panel more-links"><h2>استكشف المزيد</h2>${grp(`وظائف أخرى لدى ${esc(j.company)}`, sameCo)}${grp(`في مجال ${esc(catName(j.category))} داخل ${esc(j.country)}`, sameCat)}${grp(`وظائف في ${esc(cityClean(j.city))}`, sameCity)}<div><h3>صفحات مفيدة</h3><p class="hub-links">${hub.join(' · ')}</p></div></div>`;
        })()}
        ${related.length ? `<div class="panel google-anno-skip"><h2>وظائف مشابهة</h2><div class="jobs-grid">${related.map((x) => card(x, '../')).join('')}</div></div>` : ''}
      </div>
      <aside class="aside">
        <div class="panel google-anno-skip">
          <h2>ملخص الوظيفة</h2>
          <dl class="facts">
            <div><dt>الشركة</dt><dd>${esc(j.company)}</dd></div>
            <div><dt>المدينة</dt><dd>${esc(j.city || 'غير محددة في الإعلان')}</dd></div>
            <div><dt>الدولة</dt><dd>${esc(j.country)}</dd></div>
            <div><dt>نوع الدوام</dt><dd>${esc(j.type)}</dd></div>
            <div><dt>التخصص</dt><dd>${esc(catName(j.category))}</dd></div>
            <div><dt>الراتب</dt><dd>${payHtml(j) || 'حسب الإعلان'}</dd></div>
            ${j.posted ? `<div><dt>تاريخ النشر</dt><dd>${esc(fmtDate(j.posted))}</dd></div>` : ''}
            <div><dt>${j.closed ? 'حالة الإعلان' : 'مدة بقاء الإعلان عندنا'}</dt><dd>${esc(expiryNote(j))}</dd></div>
          </dl>
          <a class="btn btn--block" style="margin-top:14px" href="${esc(j.applyUrl)}" target="_blank" rel="noopener nofollow">التقديم على الإعلان الأصلي ↗</a>
        </div>
      </aside>
    </div>
  </div>
</main>`;

  fs.writeFileSync(
    path.join(OUT, 'jobs', `${j.id}.html`),
    page({
      title: `${j.titleAr && j.titleAr !== j.title && j.titleAr.length + j.title.length <= 70 ? `${j.titleAr} | ${j.title}` : (j.titleAr || j.title)}${j.titleSuffix || ''} — ${j.company}، ${j.city || j.country} | ${site.brand.nameAr}`,
      desc: `وظيفة ${j.title} لدى ${j.company} في ${j.city || ''}${j.country ? '، ' + j.country : ''}. ${j.summary}`.replace(/\s+/g, ' ').slice(0, 158),
      ogType: 'article',
      body,
      rel: '../',
      canonical: `${site.baseUrl}/jobs/${j.id}.html`,
      jsonld, noindex: !!j.lowValue,
    })
  );
}


// ---------- صفحات الدول والتخصصات ----------
// ---------- صفحات الإعلان المختفي ----------
// حالتان فقط، ولكل منهما نصها: غير مؤكدة بعد غياب واحد، ومغلقة بعد تحديثين متتاليين. النص لا
// يدّعي سببًا لا نعرفه: لا «الشركة أغلقته» ولا «اكتمل التعيين» إلا إذا قال المصدر ذلك.
let tombstoned = 0;
let uncertainPages = 0;
for (const [id, e] of Object.entries(closedState.items)) {
  if (liveIds.has(id)) continue;
  const closed = isClosed(e);
  if (closed) tombstoned++; else uncertainPages++;
  const tUrl = `${site.baseUrl}/jobs/${id}.html`;
  const cat = e.g || 'other';
  const heroTitle = closed ? `الإعلان غير متاح: ${e.ta || e.t || 'وظيفة'}` : `لم نتحقق من أن الإعلان ما زال مفتوحًا: ${e.ta || e.t || 'وظيفة'}`;
  // 14 ديسمبر، بتوجيه من المالك: صفحة الحالة غير المؤكدة تعيد رابط التقديم لأن وظيفتها
  // أن توصل الزائر إلى إعلان صاحب العمل نفسه، مع تنبيه صريح أننا لم نتحقق من أنه ما زال مفتوحًا.
  // لا نستبدله بإعلان آخر، ولا نضع JobPosting. المغلق المؤكد يبقى بلا رابط.
  const applyBlock = closed || !e.u
    ? (closed ? '' : '<p class="muted-note">لم نحفظ رابط الإعلان لهذه الوظيفة، فلا نضع رابطًا لا نثق فيه.</p>')
    : `<div class="apply-box"><a class="btn btn--block apply-btn" href="${esc(e.u)}" target="_blank" rel="noopener nofollow">التقديم على الإعلان الأصلي ↗</a><p class="apply-note">يفتح إعلان صاحب العمل نفسه في نافذة جديدة. لم نتحقق من أن هذا الإعلان ما زال مفتوحًا، فتأكد من حالته هناك.</p></div>`;
  const panel = closed
    ? `<p><b>أزلنا هذا الإعلان من قوائمنا.</b> لم يعد ظاهرًا في مصدره في تحديثين متتاليين، وآخر مرة رأيناه كانت في ${esc(fmtDate(e.last_seen))}.</p>
      <p>لا نعرف سبب الإزالة: قد يكون الطلب أُغلق أو اكتمل التعيين، وقد يكون الإعلان سُحب أو أُعيد نشره في مكان آخر. لا نملك تأكيدًا من الشركة، وليس لدينا رابط تقديم صالح له الآن، ولا نحوّلك إلى إعلان آخر ونقول إنه هو.</p>`
    : `<p><b>لم نتحقق من حالة هذا الإعلان.</b> اختفى من مصدره في آخر تحديث لنا، وآخر مرة رأيناه كانت في ${esc(fmtDate(e.last_seen))}، ولم نتأكد بعد أن الشركة أغلقته.</p>
      <p>قد يكون الإعلان ما زال مفتوحًا عند صاحب العمل، والرابط أدناه ينقلك إلى إعلانه نفسه لتتأكد من حالته هناك. لا نستبدله بإعلان آخر.</p>`;
  const tBody = `
<main>
  <section class="job-hero">
    <div class="container">
      <div class="breadcrumb"><a href="../index.html">الرئيسية</a> / <a href="../jobs/index.html">كل الوظائف</a> / ${closed ? 'إعلان غير متاح' : 'إعلان غير مؤكد'}</div>
      <h1 dir="auto">${esc(heroTitle)}</h1>
      ${e.ta && e.t ? `<p class="job-orig"><bdi>${esc(e.t)}</bdi></p>` : ''}
      <div class="job-hero__meta">
        ${e.c ? `<span>${esc(e.c)}</span>` : ''}
        ${e.l || e.k ? `<span>·</span><span>${esc([e.l, e.k].filter(Boolean).join('، '))}</span>` : ''}
      </div>
    </div>
  </section>
  <div class="container">
    <div class="panel">
      ${panel}
      ${applyBlock}
      <p>الوظائف المفتوحة اليوم بدلًا منه:</p>
      <p class="hub-links"><a href="../category/${esc(cat)}.html">كل وظائف ${esc(catName(cat))}</a> · <a href="../jobs/index.html">كل الوظائف المفتوحة</a> · <a href="../index.html">الصفحة الرئيسية</a></p>
      <p class="muted-note">${closed ? `نُبقي هذه الصفحة ${TOMBSTONE_DAYS} يومًا من آخر ظهور للإعلان لمن وصل إليها من رابط قديم، ثم يعطي المسار 404.` : 'هذه صفحة مؤقتة بينما نتحقق. إن عاد الإعلان إلى مصدره عادت صفحته الطبيعية برابط التقديم وبيانات الوظيفة.'}</p>
    </div>
  </div>
</main>`;
  fs.writeFileSync(path.join(OUT, 'jobs', `${id}.html`), page({
    title: `${closed ? 'إعلان غير متاح' : 'لم نتحقق من حالة الإعلان'}: ${e.ta || e.t || 'وظيفة'}${e.c ? ' — ' + e.c : ''} | ${site.brand.nameAr}`,
    desc: closed
      ? `أزلنا هذا الإعلان من قوائمنا بعد غيابه في تحديثين متتاليين. آخر ظهور له: ${fmtDate(e.last_seen)}.`
      : `اختفى هذا الإعلان من مصدرنا في آخر تحديث ولم نتحقق بعد أن الشركة أغلقته. آخر ظهور له: ${fmtDate(e.last_seen)}.`,
    body: tBody,
    rel: '../',
    canonical: tUrl,
    // 14 ديسمبر: noindex للمغلق المؤكد فقط. الحالة غير المؤكدة تبقى قابلة للفهرسة: مع 11 من 24
    // إعلانًا تدخل وتخرج بين بناء وآخر، فإن noindex يشتعل وينطفئ أسوأ من صفحة صريحة تقول إننا
    // لم نتحقق. الصفحة لا تدّعي أن الوظيفة ميتة، ولا تعرض رابط تقديم ولا JobPosting.
    noindex: closed,
  }));
}
fs.writeFileSync(CLOSED_STATE_FILE, `${JSON.stringify({ updated: TODAY, tombstone_days: TOMBSTONE_DAYS, min_miss_hours: MIN_MISS_MS / 3600000, min_miss_passes: MIN_MISS_PASSES, items: closedState.items }, null, 1)}
`);

fs.mkdirSync(path.join(OUT, 'country'), { recursive: true });
fs.mkdirSync(path.join(OUT, 'category'), { recursive: true });
const LAND_N = 120;
const extraSitemapPages = [];
const topCompanies = (list, n = 8) => {
  const m = {};
  for (const j of list) m[j.company] = (m[j.company] || 0) + 1;
  return Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, n);
};

// ---- نظرة على السوق: أرقام محسوبة من إعلاناتنا نحن فقط ----
const med = (a) => { const b = [...a].sort((x, y) => x - y); const m = b.length >> 1; return b.length % 2 ? b[m] : Math.round((b[m - 1] + b[m]) / 2); };
function marketNotes(list) {
  if (list.length < 5) return '';
  const rows = [];
  const cities = {}; list.forEach((j) => { if (j.city) cities[j.city] = (cities[j.city] || 0) + 1; });
  const topC = Object.entries(cities).sort((a, b) => b[1] - a[1]).slice(0, 4);
  rows.push(`أكثر المدن إعلانًا: ${topC.map(([c, n]) => `${esc(c)} (${n})`).join('، ')}.`);
  const remote = list.filter((j) => j.remote).length;
  if (remote) rows.push(`${remote} من ${list.length} إعلانًا (${Math.round((remote / list.length) * 100)}٪) يذكر العمل عن بعد.`);
  const en = list.filter((j) => j.lang === 'en').length;
  const ru = list.filter((j) => j.lang === 'ru').length;
  rows.push(`${Math.round((en / list.length) * 100)}٪ من الإعلانات مكتوبة بالإنجليزية، فاحرص على سيرة ذاتية إنجليزية محدثة. ${list.filter((j) => /arabic[^.\n]{0,40}(fluen|native|proficien|speak)|(fluen|native|proficien|speak)[^.\n]{0,30}arabic/i.test((j.paragraphs || []).join(' '))).length} إعلانًا منها يذكر إتقان العربية.${ru ? (ru === 1 ? ' وإعلان واحد منشور بالروسية.' : ` و${ru} إعلانًا منشورة بالروسية.`) : ''}`);
  const ys = []; list.forEach((j) => { const t = (j.paragraphs || []).join('\n'); const m = t.match(/(\d{1,2})\s*\+?\s*(?:years|yrs)\b[^.\n]{0,50}experience/i) || t.match(/experience[^.\n]{0,40}?(\d{1,2})\s*\+?\s*(?:years|yrs)/i); if (m && +m[1] >= 1 && +m[1] <= 25) ys.push(+m[1]); });
  if (ys.length >= 10) rows.push(`ذكر ${ys.length} إعلانًا عدد سنوات الخبرة المطلوبة، والرقم المتوسط بينها ${med(ys)} سنوات.`);
  const sk = {}; list.forEach((j) => { const t = (j.paragraphs || []).join('\n'); for (const k of SKILLS) if (skillRe(k).test(t)) sk[k] = (sk[k] || 0) + 1; });
  const topS = Object.entries(sk).filter(([, n]) => n >= 5).sort((a, b) => b[1] - a[1]).slice(0, 6);
  if (topS.length) rows.push(`أكثر الأدوات والشهادات ذكرًا في نصوص الإعلانات: ${topS.map(([k, n]) => `${esc(k)} (${n})`).join('، ')}.`);
  const pays = list.filter((j) => j.pay);
  const g = {}; pays.forEach((j) => { const k = j.pay.cur + '|' + j.pay.unit; (g[k] = g[k] || []).push(j.pay); });
  const best = Object.entries(g).sort((a, b) => b[1].length - a[1].length)[0];
  if (best && best[1].length >= 3) { const [cur, unit] = best[0].split('|'); const lo = Math.min(...best[1].map((x) => x.min)); const hi = Math.max(...best[1].map((x) => x.max)); rows.push(`الرواتب المعلنة قليلة: ${pays.length} إعلانًا فقط. في ${best[1].length} منها بالعملة ${cur} ${PAY_UNIT[unit] || ''} تراوح الراتب بين ${lo.toLocaleString('en')} و${hi.toLocaleString('en')}. هذه أرقام إعلانات محددة وليست متوسط سوق.`); }
  else rows.push('معظم الإعلانات لا تذكر الراتب، لذلك لا نعرض متوسطات رواتب لا يسندها مصدر.');
  return `<div class="panel market-box"><h2>نظرة على السوق من إعلاناتنا (حتى ${esc(fmtDate(TODAY))})</h2><ul>${rows.map((r) => `<li>${r}</li>`).join('')}</ul><p class="muted-note">الأرقام محسوبة من الإعلانات المعروضة عندنا الآن فقط وتتغير كل ساعة. ليست إحصاءات رسمية للسوق.</p></div>`;
}
const CAT_GUIDE = {
  tech: ['وظائف التقنية تطلب غالبًا أمثلة عملية: رابط مشاريع أو مستودع أكواد أو وصفًا لنظام عملت عليه ونتيجته. اذكر الأدوات بأسمائها كما تظهر في الإعلان لأن أنظمة الفرز تبحث عنها.', 'جهّز نفسك لمقابلة تقنية ومقابلة سلوكية. اقرأ دليل المقابلة وتدرّب على شرح قرار تقني اتخذته ولماذا.'],
  engineering: ['في الهندسة والإنشاءات اذكر نوع المشاريع وحجمها ودورك فيها، والبرامج التي تتقنها، وأي ترخيص أو عضوية مهنية. الإعلانات تذكر غالبًا سنوات الخبرة في الموقع نفسه.', 'قارن شروط الإعلان بخبرتك بدقة، فبعض الإعلانات تحدد جنسية أو إقامة أو خبرة خليجية.'],
  sales: ['في المبيعات الأرقام هي سيرتك: حجم المبيعات والنسبة التي حققتها من الهدف وعدد العملاء. اكتبها بصيغة قابلة للتحقق.', 'جهّز مثالًا لصفقة صعبة أغلقتها وكيف تابعت العميل، فهذا السؤال متكرر في المقابلات.'],
  marketing: ['في التسويق اعرض حملات حقيقية بنتائجها: وصول، تحويلات، تكلفة. أرفق روابط أعمالك أو ملفًا قصيرًا بها.', 'تأكد من لغة الإعلان: بعض الوظائف تطلب محتوى عربيًا وبعضها إنجليزيًا، ولكل منها سيرة مناسبة.'],
  finance: ['في المالية والمحاسبة اذكر المعايير والأنظمة التي عملت بها (مثل IFRS وSAP) والشهادات المهنية إن وجدت، وحجم الميزانيات أو الحسابات التي أدرتها.', 'أرقام الدقة والالتزام بالمواعيد مهمة: اذكر إنجازًا مثل تقليص زمن الإقفال الشهري إن كان صحيحًا.'],
  design: ['في التصميم يسبق ملف الأعمال السيرة: رابط واضح وأفضل 4 إلى 6 أعمال مع شرح المشكلة والحل.', 'اقرأ الإعلان لتعرف الأدوات المطلوبة مثل Figma أو Photoshop وركّز عليها في السيرة.'],
  healthcare: ['في الوظائف الصحية تتحقق الجهات المعنية عادةً من التراخيص والمؤهلات. اقرأ شروط الإعلان وجهّز المستندات المطلوبة قبل التقديم، ولا تفترض أن ترخيصًا في بلد يعمل في بلد آخر.', 'اذكر التخصص وسنوات الخبرة والمرافق التي عملت فيها بوضوح.'],
  logistics: ['في اللوجستيات والمشتريات اذكر حجم العمليات التي أدرتها: عدد الشحنات أو الموردين أو قيمة المشتريات، والأنظمة التي تستخدمها.', 'جهّز مثالًا لحل مشكلة تأخير أو نقص في سلسلة الإمداد.'],
  hospitality: ['في الضيافة والفنادق تهتم الشركات بالمظهر والخبرة مع الضيوف واللغات. اذكر أسماء الفنادق أو المطاعم السابقة ومستواها ومدة العمل في كل منها.', 'تحقق من نظام العمل بالورديات والسكن إن ذكره الإعلان.'],
  admin: ['في الوظائف الإدارية اذكر إتقان برامج المكتب واللغات وسرعة الكتابة إن كانت مطلوبة، وأمثلة على تنظيم مواعيد أو ملفات لمدير أو فريق.', 'السيرة المرتبة بلا أخطاء إملائية هي أهم ما تُقيَّم به هذه الوظائف.'],
  hr: ['في الموارد البشرية والتوظيف اذكر عدد الوظائف التي أغلقتها والقطاعات التي وظفت فيها والأنظمة المستخدمة.', 'جهّز أمثلة على التعامل مع موقف صعب مع موظف أو مدير.'],
  education: ['في التعليم اذكر المراحل والمناهج التي درّستها والشهادات والتراخيص التعليمية، وأمثلة على نتائج طلابك.', 'اقرأ شروط الإعلان بشأن الجنسية واللغة قبل التقديم.'],
  other: ['راجع شروط كل إعلان بدقة: المؤهل وسنوات الخبرة واللغة وأي شرط للجنسية أو الإقامة، وخصّص سيرتك على أساسها.', 'تأكد دائمًا أن رابط التقديم يقود إلى موقع الشركة نفسه ولا تدفع أي مبلغ.'],
};


function hubSnapshot(list, skip = {}) {
  const top = (f, n = 8) => { const m = new Map(); for (const j of list) { const k = f(j); if (k) m.set(k, (m.get(k) || 0) + 1); } return [...m].sort((a, b) => b[1] - a[1]).slice(0, n); };
  const cats = skip.cat ? [] : top((j) => j.category);
  const cities = skip.city ? [] : top((j) => j.city);
  const comps = skip.co ? [] : top((j) => (COMP_SLUG.has(j.company) ? j.company : ''), 8);
  const parts = [];
  if (cats.length) parts.push(`<div><h3>المجالات</h3><p class="hub-links">${cats.map(([c, n]) => `<a href="../category/${c}.html">${esc(catName(c))} (${n})</a>`).join(' · ')}</p></div>`);
  if (cities.length) parts.push(`<div><h3>المدن</h3><p class="hub-links">${cities.map(([c, n]) => (CITY_SLUG.has(c) ? `<a href="../city/${CITY_SLUG.get(c)}.html">${esc(c)} (${n})</a>` : `${esc(c)} (${n})`)).join(' · ')}</p></div>`);
  if (comps.length) parts.push(`<div><h3>شركات توظّف هنا</h3><p class="hub-links">${comps.map(([c, n]) => `<a href="../company/${COMP_SLUG.get(c)}.html">${esc(c)} (${n})</a>`).join(' · ')}</p></div>`);
  const lv = list.filter((j) => /\b(intern|trainee|graduate|junior|entry)\b/i.test(j.title)).length;
  const sr = list.filter((j) => /\b(senior|lead|manager|head|director|principal)\b/i.test(j.title)).length;
  parts.push(`<div><h3>مستوى الوظائف حسب العناوين</h3><p>${sr} وظيفة بمسمى إشرافي أو أول من ${list.length}، و${lv} للمبتدئين أو الخريجين أو المتدربين. التصنيف من عناوين الإعلانات فقط.</p></div>`);
  return `<div class="panel more-links"><h2>نظرة سريعة على الوظائف المعروضة</h2>${parts.join('')}</div>`;
}
const PAGE_SIZE = 60;
function landingPage(o) {
  const np = Math.max(1, Math.ceil(o.list.length / PAGE_SIZE));
  for (let pg = 1; pg <= np; pg++) landingOne(o, pg, np);
}
function landingOne({ file, cid, cc, extraHtml = '', h1, title, desc, list, intro, extraLinks, crumbName, crumbUrl, noindex = false }, pg, np) {
  const first = pg === 1;
  const base = file.replace(/\.html$/, '').split('/').pop();
  const pfile = (n) => (n === 1 ? `${base}.html` : `${base}-p${n}.html`);
  const fileP = first ? file : file.replace(/\.html$/, `-p${pg}.html`);
  const urlP = first ? crumbUrl : crumbUrl.replace(/\.html$/, `-p${pg}.html`);
  if (!first && !noindex) landingUrls.push(urlP);
  const pageList = list.slice((pg - 1) * PAGE_SIZE, pg * PAGE_SIZE);
  const pager = np > 1 ? `<nav class="pager" aria-label="صفحات الوظائف" style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:24px 0">${pg > 1 ? `<a class="btn" href="${pfile(pg - 1)}">السابق</a>` : ''}${Array.from({ length: np }, (_, i) => i + 1).map((n) => (n === pg ? `<b class="btn btn--primary" aria-current="page">${n}</b>` : `<a class="btn" href="${pfile(n)}">${n}</a>`)).join('')}${pg < np ? `<a class="btn" href="${pfile(pg + 1)}">التالي</a>` : ''}</nav>` : '';
  if (!first) {
    h1 = `${h1} - صفحة ${pg}`;
    title = `${title.split(' | ')[0]} - صفحة ${pg} | ${site.brand.nameAr}`;
    const from = (pg - 1) * PAGE_SIZE + 1;
    const to = Math.min(pg * PAGE_SIZE, list.length);
    desc = `صفحة ${pg} من ${np}: الوظائف من ${from} إلى ${to} ضمن ${list.length} إعلانًا. ${desc}`;
  }
  const comps = topCompanies(list);
  const body = `
<main>
  <section class="job-hero">
    <div class="container">
      <div class="breadcrumb"><a href="../index.html">الرئيسية</a> / ${esc(crumbName)}</div>
      <h1>${esc(h1)}</h1>
      <div class="job-hero__meta"><span>${list.length} وظيفة</span><span>·</span><span>${new Set(list.map((j) => j.company)).size} شركة</span>${first && UAE_EN.pairs.has(file) ? `<span>·</span><a href="../${UAE_EN.pairs.get(file)}" lang="en" dir="ltr" style="color:#fff;text-decoration:underline">English</a>` : ''}</div>
    </div>
  </section>
  <div class="container">
    <div class="panel google-anno-skip" style="margin-top:20px"><p>${esc(intro)}</p>
      ${comps.length ? `<p><b>أكثر الشركات إعلانًا:</b> ${comps.map(([c, n]) => `${esc(c)} (${n})`).join('، ')}</p>` : ''}
    </div>
    ${first && cc === 'الإمارات' ? countryPitch(list, cc) : ''}
    ${first ? marketNotes(list) : ''}
    ${first ? extraHtml : ''}
    ${first && cc ? `<div class="panel google-anno-skip"><p>بعد استلام أول راتب، يمكنك مقارنة طرق إرسال الأموال إلى بلدك في صفحة <a href="https://www.maelumatii.com/tahweel-folous/">تحويل الفلوس</a> على معلوماتي.</p></div>` : ''}
    ${first && cid ? `<div class="panel google-anno-skip"><h2>نصائح للتقديم في مجال ${esc(catName(cid))}</h2>${(CAT_GUIDE[cid] || CAT_GUIDE.other).map((t) => `<p>${esc(t)}</p>`).join('')}<p>اقرأ أيضًا: <a href="../articles/how-to-write-a-cv.html">كتابة السيرة الذاتية</a> · <a href="../articles/cover-letter-guide.html">خطاب التقديم</a> · <a href="../articles/interview-preparation.html">التحضير للمقابلة</a> · <a href="../articles/salary-negotiation.html">التفاوض على الراتب</a> · <a href="../guides/job-ad-terms.html">مصطلحات الإعلانات</a></p></div>` : ''}
    ${first && cc === 'الإمارات' ? `<div class="panel google-anno-skip"><h2>قبل التقديم في الإمارات</h2><p>مقالاتنا المبنية على مصادر حكومية رسمية: <a href="../articles/uae-job-offer-contract-work-permit.html">عرض العمل والعقد وتصريح العمل</a> · <a href="../articles/uae-end-of-service-gratuity.html">مكافأة نهاية الخدمة</a>.</p></div>` : ''}
    ${first && cc === 'قطر' ? `<div class="panel google-anno-skip"><h2>قبل التقديم في قطر</h2><p>مقالنا المبني على مصدر رسمي: <a href="../articles/qatar-end-of-service-gratuity.html">مكافأة نهاية الخدمة في قطر</a>.</p></div>` : ''}
    ${first && cc === 'البحرين' ? `<div class="panel google-anno-skip"><h2>قبل التقديم في البحرين</h2><p>مقالنا المبني على مصدر رسمي: <a href="../articles/bahrain-end-of-service-gratuity-expats.html">مكافأة نهاية الخدمة للعاملين غير البحرينيين</a>.</p></div>` : ''}
    ${first && cc === 'عُمان' ? `<div class="panel google-anno-skip"><h2>قبل التقديم في عُمان</h2><p>مقالنا المبني على مصدر رسمي: <a href="../articles/oman-end-of-service-gratuity-labour-law-2023.html">مكافأة نهاية الخدمة في قانون العمل العُماني</a>.</p></div>` : ''}
    ${first && cc === 'السعودية' ? `<div class="panel google-anno-skip"><h2>قبل التقديم في السعودية</h2><p>مقالنا المبني على مصادر وزارة الموارد البشرية: <a href="../articles/saudi-end-of-service-and-transfer.html">مكافأة نهاية الخدمة ونقل الخدمات</a>.</p></div>` : ''}
    ${enLegend(pageList)}
    <div class="jobs-grid" style="margin-top:20px">${pageList.map((j) => card(j, '../')).join('\n')}</div>
    ${pager}
        
    <div class="panel google-anno-skip"><h2>تصفح حسب</h2><p>${extraLinks}</p></div>
  </div>
</main>`;
  const crumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: site.baseUrl + '/' },
      { '@type': 'ListItem', position: 2, name: crumbName, item: crumbUrl },
    ],
  };
  // Every card that renders on this page is in the list, and the list says which slice of the whole
  // set it is. It used to stop at 20 while the page rendered 60, which is a mismatch a crawler reads
  // as "this page has fewer jobs than it claims" (found 28 Dec).
  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    numberOfItems: list.length,
    itemListOrder: 'https://schema.org/ItemListOrderDescending',
    itemListElement: pageList.map((j, i) => ({ '@type': 'ListItem', position: (pg - 1) * PAGE_SIZE + i + 1, url: `${site.baseUrl}/jobs/${j.id}.html`, name: j.title })),
  };
  // hreflang on the head pages only. The paginated Arabic pages are slices of a different list from the English
  // ones, so page N is not a translation of page N; they keep self-canonical and rel prev/next instead
  // (Main, 29 Dec 2026).
  const enFile = first && UAE_EN.pairs.get(file);
  const alternates = enFile ? [{ hreflang: 'ar', href: urlP }, { hreflang: 'en', href: `${site.baseUrl}/${enFile}` }, { hreflang: 'x-default', href: `${site.baseUrl}/${enFile}` }] : [];
  const dirUrl = crumbUrl.slice(0, crumbUrl.lastIndexOf('/') + 1);
  const absP = (n) => `${dirUrl}${pfile(n)}`;
  fs.writeFileSync(path.join(OUT, fileP), page({ title, desc, body, rel: '../', canonical: urlP, jsonld: [crumbs, itemList], noindex, alternates, relPrev: pg > 1 ? absP(pg - 1) : '', relNext: pg < np ? absP(pg + 1) : '' }));
}
const countryLinks = countryOrder.filter((c) => byCountry[c]).map((c) => `<a href="../country/${CSLUG[c]}.html">وظائف ${esc(c)}</a>`).join(' · ');
const catLinks = presentCats.map((c) => `<a href="../category/${c}.html">${esc(catName(c))}</a>`).join(' · ');
const landingUrls = [];
for (const c of countryOrder) {
  const list = jobs.filter((j) => j.country === c);
  if (!list.length) continue;
  const url = `${site.baseUrl}/country/${CSLUG[c]}.html`;
  landingUrls.push(url);
  landingPage({
    file: `country/${CSLUG[c]}.html`, cc: c,
    h1: `وظائف ${c}`,
    title: `وظائف ${c} اليوم: ${list.length} وظيفة محدّثة | ${site.brand.nameAr}`,
    desc: `${list.length} وظيفة في ${c} من ${new Set(list.map((j) => j.company)).size} جهة، منقولة من صفحات التوظيف للشركات وجهات التوظيف مع رابط التقديم الأصلي.`,
    list,
    extraHtml: `<div class="panel google-anno-skip"><h2>حاسبات الموظفين في ${esc(c)}</h2><p class="hub-links"><a href="https://tools.maelumatii.com/calc/${c === 'الإمارات' ? 'end-of-service-uae/' : c === 'الكويت' ? 'end-of-service-kuwait/' : 'end-of-service/'}">حاسبة نهاية الخدمة</a> · <a href="https://tools.maelumatii.com/calc/annual-leave/">حاسبة الإجازة السنوية</a>${c === 'السعودية' ? ' · <a href="https://tools.maelumatii.com/calc/gosi-saudi/">التأمينات السعودية GOSI</a>' : ''} · <a href="https://tools.maelumatii.com/calc/salary-convert/">تحويل الراتب الشهري/السنوي</a></p></div>`,
    intro: `إعلانات الوظائف المتاحة حاليًا في ${c}، مجمّعة من صفحات التوظيف للشركات وجهات التوظيف. كل وظيفة تنقلك إلى الإعلان الأصلي للتقديم.`,
    extraLinks: `${countryLinks}<br>${catLinks}<br>${[...COMBO].filter(([k]) => k.startsWith(c + '|')).map(([k, sl]) => `<a href="../hub/${sl}.html">${esc(catName(k.split('|')[1]))} في ${esc(c)}</a>`).join(' · ')}<br>${[...CITY_SLUG].filter(([ct]) => jobs.find((j) => j.city === ct)?.country === c).map(([ct, sl]) => `<a href="../city/${sl}.html">وظائف ${esc(ct)}</a>`).join(' · ')}`,
    crumbName: `وظائف ${c}`,
    crumbUrl: url,
  });
}
for (const cid of presentCats) {
  const list = jobs.filter((j) => j.category === cid);
  const url = `${site.baseUrl}/category/${cid}.html`;
  landingUrls.push(url);
  landingPage({
    file: `category/${cid}.html`, cid,
    h1: `وظائف ${catName(cid)} في الخليج`,
    title: `وظائف ${catName(cid)} في دول الخليج: ${list.length} وظيفة | ${site.brand.nameAr}`,
    desc: `${list.length} وظيفة في مجال ${catName(cid)} في الإمارات والسعودية وقطر والبحرين والكويت وعُمان، مع رابط التقديم الأصلي لكل إعلان.`,
    list,
    intro: `وظائف مجال ${catName(cid)} المنشورة حاليًا في دول الخليج على صفحات التوظيف للشركات وجهات التوظيف.`,
    extraLinks: `${countryLinks}<br>${catLinks}<br>${[...COMBO].filter(([k]) => k.endsWith('|' + cid)).map(([k, sl]) => `<a href="../hub/${sl}.html">${esc(catName(cid))} في ${esc(k.split('|')[0])}</a>`).join(' · ')}`,
    crumbName: `وظائف ${catName(cid)}`,
    crumbUrl: url,
  });
}

// ---------- كل الوظائف ----------
{
  const url = `${site.baseUrl}/jobs/index.html`;
  landingUrls.push(url);
  landingPage({
    file: 'jobs/index.html',
    h1: 'كل الوظائف في الخليج',
    title: `كل الوظائف: ${jobs.length} وظيفة محدّثة في دول الخليج | ${site.brand.nameAr}`,
    desc: `تصفح ${jobs.length} إعلان وظيفة في الإمارات والسعودية وقطر والبحرين والكويت وعُمان مرتبة بالأحدث، مع رابط التقديم الأصلي لكل إعلان.`,
    list: diversify([...jobs].sort(byNewest), HOME_N),
    intro: 'كل إعلانات الوظائف المتاحة حاليًا في دول الخليج مرتبة من الأحدث، مجمعة من صفحات التوظيف للشركات وجهات التوظيف. كل وظيفة تنقلك إلى الإعلان الأصلي للتقديم.',
    extraLinks: `${countryLinks}<br>${catLinks}`,
    crumbName: 'كل الوظائف',
    crumbUrl: url,
  });
}

// ---------- صفحة وظائف عن بعد ----------
{
  const list = jobs.filter((j) => j.remote || j.type === 'عن بعد');
  if (list.length) {
    fs.mkdirSync(path.join(OUT, 'remote'), { recursive: true });
    const url = `${site.baseUrl}/remote/index.html`;
    landingUrls.push(url);
    const csRemote = list.filter((j) => /customer|عميل|عملاء|دعم فني/i.test(j.title));
    const remoteExtra = `<div class="panel google-anno-skip"><h2>وظائف خدمة عملاء عن بعد</h2>${csRemote.length ? `<div class="jobs-grid">${csRemote.slice(0, 6).map((j) => card(j, '../')).join('\n')}</div>` : '<p>لا توجد حاليًا إعلانات خدمة عملاء عن بعد في قاعدتنا، والإعلانات تتغير يوميًا فتابع هذه الصفحة.</p>'}</div>
<div class="panel google-anno-skip"><h2>وظائف عن بعد للنساء والرجال</h2><p>العمل عن بعد لا يشترط الحضور إلى مقر الشركة، لذلك يناسب من يبحث عن عمل من المنزل نساءً ورجالًا. شروط القبول من مؤهل وخبرة ولغة تختلف من إعلان لآخر، فراجع نص الإعلان الأصلي على موقع الشركة قبل التقديم.</p></div>
<div class="panel google-anno-skip"><h2>بوابة العمل عن بعد الرسمية في السعودية</h2><p>إضافة إلى إعلانات الشركات هنا، توفر منصة <a href="https://www.taqat.sa/" target="_blank" rel="noopener nofollow">طاقات</a> التابعة لصندوق تنمية الموارد البشرية (هدف) قناة رسمية للوظائف داخل السعودية ومنها برامج العمل عن بعد. اقرأ أيضًا في قسم المقالات: <a href="../articles/saudi-government-jobs.html">دليل الوظائف الحكومية السعودية</a>.</p></div>`;
    landingPage({
      file: 'remote/index.html',
      h1: 'وظائف عن بعد',
      title: `وظائف عن بعد اليوم: ${list.length} وظيفة عمل عن بعد من المنزل | ${site.brand.nameAr}`,
      desc: `${list.length} وظيفة عن بعد (عمل عن بعد من المنزل) في الخليج من صفحات التوظيف للشركات وجهات التوظيف، مع رابط التقديم الأصلي. تحديث يومي.`,
      list,
      intro: `وظائف عن بعد محدثة يوميًا: ${list.length} إعلان عمل عن بعد ووظائف أون لاين من المنزل، مجمعة من مواقع التوظيف للشركات وجهات التوظيف. زر التقديم ينقلك إلى الإعلان الأصلي.`,
      extraHtml: remoteExtra,
      extraLinks: `${countryLinks}<br>${catLinks}`,
      crumbName: 'وظائف عن بعد',
      crumbUrl: url,
    });
  }
}

// ---------- وظائف حديثي التخرج وبدون خبرة ----------
{
  const GRAD_RE = /\b(intern|internship|graduate|fresh|junior|entry[\s-]?level|trainee|apprentice)\b|متدرب|حديث(?:ي|و)? التخرج|بدون خبرة|مبتدئ/i;
  const gradAll = jobs.filter((j) => GRAD_RE.test(`${j.title || ''} ${j.titleAr || ''}`));
  if (gradAll.length) {
    fs.mkdirSync(path.join(OUT, 'fresh-graduates'), { recursive: true });
    const gradSpecs = [
      {
        file: 'fresh-graduates/index.html',
        h1: 'وظائف حديثي التخرج وبدون خبرة في الخليج',
        title: `وظائف حديثي التخرج والتدريب في الخليج: ${gradAll.length} فرصة | ${site.brand.nameAr}`,
        desc: `${gradAll.length} فرصة لحديثي التخرج والمتدربين والمبتدئين في السعودية والإمارات ودول الخليج من صفحات التوظيف الرسمية للشركات.`,
        list: gradAll,
        intro: `فرص العمل والتدريب المناسبة لحديثي التخرج والمبتدئين في دول الخليج (${gradAll.length} إعلانًا)، مجمّعة من صفحات التوظيف الرسمية للشركات.`,
        crumbName: 'وظائف حديثي التخرج',
      },
      {
        file: 'fresh-graduates/saudi.html',
        cc: 'السعودية',
        h1: 'وظائف حديثي التخرج في السعودية',
        title: `وظائف حديثي التخرج في السعودية اليوم | ${site.brand.nameAr}`,
        desc: `فرص حديثي التخرج والتدريب التعاوني والمبتدئين في السعودية من صفحات التوظيف الرسمية للشركات.`,
        list: gradAll.filter((j) => j.country === 'السعودية'),
        intro: 'فرص حديثي التخرج والتدريب والمبتدئين المعلنة حاليًا في السعودية من صفحات التوظيف الرسمية للشركات.',
        crumbName: 'حديثي التخرج في السعودية',
      },
      {
        file: 'fresh-graduates/uae.html',
        cc: 'الإمارات',
        h1: 'وظائف حديثي التخرج في الإمارات',
        title: `وظائف حديثي التخرج في الإمارات اليوم | ${site.brand.nameAr}`,
        desc: `فرص حديثي التخرج والتدريب والمبتدئين في دبي وأبوظبي والإمارات من صفحات التوظيف الرسمية للشركات.`,
        list: gradAll.filter((j) => j.country === 'الإمارات'),
        intro: 'فرص حديثي التخرج والتدريب والمبتدئين المعلنة حاليًا في الإمارات من صفحات التوظيف الرسمية للشركات.',
        crumbName: 'حديثي التخرج في الإمارات',
      },
    ];
    const gradNav = '<a href="../fresh-graduates/index.html">كل وظائف حديثي التخرج</a> · <a href="../fresh-graduates/saudi.html">حديثي التخرج في السعودية</a> · <a href="../fresh-graduates/uae.html">حديثي التخرج في الإمارات</a>';
    for (const sp of gradSpecs) {
      if (!sp.list.length) continue;
      const url = `${site.baseUrl}/${sp.file}`;
      landingUrls.push(url);
      landingPage({
        ...sp,
        extraLinks: `${gradNav}<br>${countryLinks}<br>${catLinks}`,
        crumbUrl: url,
      });
    }
  }
}

// فهرس البحث الخفيف (يُحمّل عند أول بحث أو فلتر)
fs.writeFileSync(
  path.join(OUT, 'jobs-index.json'),
  JSON.stringify(jobs.map((j) => ({ i: j.id, t: j.title, ta: j.titleAr || '', c: j.company, l: j.city, k: j.country, g: j.category, y: j.type, a: j.lang || 'en', p: j.posted || '', src: j.source || '', u: j.applyUrl || '', s: ((j.titleAr || '') + ' ' + j.title + ' ' + j.company + ' ' + j.city + ' ' + catName(j.category)).toLowerCase() })))
);


// ---------- المقالات ومنشئ السيرة ----------
const { articles, REVIEW_DATE } = await import('./data/articles.mjs');
const { ARTICLE_ENRICHMENT } = await import('./data/articles-enrichment.mjs');
fs.mkdirSync(path.join(OUT, 'articles'), { recursive: true });
fs.mkdirSync(path.join(OUT, 'en', 'articles'), { recursive: true });
const artUrl = (a, l) => `${site.baseUrl}/${l === 'en' ? 'en/' : ''}articles/${a.slug}.html`;
const articleSitemap = [];
const sourcesHtml = (a, l) => `<h2>${l === 'ar' ? 'المصادر' : 'Sources'}</h2><ul class="sources">${a.sources.map((x) => `<li><a href="${x.url}" target="_blank" rel="noopener nofollow">${esc(x.name)}</a></li>`).join('')}</ul><p class="article-meta">${l === 'ar' ? 'تمت مراجعة المصادر بتاريخ' : 'Sources reviewed on'} ${REVIEW_DATE}. ${l === 'ar' ? 'المحتوى إرشادي وليس استشارة قانونية أو ضمانًا للحصول على وظيفة.' : 'The content is informational. It is not legal advice and not a promise of any hiring result.'}</p>`;
for (const a of articles) {
  for (const l of ['ar', 'en']) {
    const t = a[l];
    const enr = ARTICLE_ENRICHMENT[a.slug]?.[l] || {};
    const allSections = [...(t.sections || []), ...(enr.extraSections || [])];
    const faq = [...(t.faq || []), ...(enr.faq || [])];
    const rel = l === 'ar' ? '../' : '../../';
    const cslug = a.country;
    const latest = jobs.filter((j) => (cslug ? CSLUG[j.country] === cslug : true) && (cslug || j.category === a.cat)).slice(0, 4);
    const sameTopic = articles.filter((x) => x.slug !== a.slug && ((a.cat && x.cat === a.cat) || (a.country && x.country === a.country)));
    const otherArts = [...sameTopic, ...articles.filter((x) => x.slug !== a.slug && !sameTopic.includes(x))].slice(0, 5);
    const tocHtml = allSections.length >= 4
      ? `<nav class="article-toc" aria-label="${l === 'ar' ? 'محتويات المقال' : 'Table of contents'}"><strong>${l === 'ar' ? 'محتويات الدليل' : 'In this guide'}</strong><ol>${allSections.map((sec, idx) => `<li><a href="#sec-${idx + 1}">${esc(sec.h)}</a></li>`).join('')}${faq.length ? `<li><a href="#faq">${l === 'ar' ? 'الأسئلة الشائعة' : 'Frequently Asked Questions'}</a></li>` : ''}</ol></nav>`
      : '';
    const faqHtml = faq.length
      ? `<div class="panel prose" id="faq"><h2>${l === 'ar' ? 'الأسئلة الشائعة' : 'Frequently Asked Questions'}</h2><div class="faq-list">${faq.map(([q, ans], idx) => `<details${idx === 0 ? ' open' : ''}><summary>${esc(q)}</summary><p>${esc(ans)}</p></details>`).join('')}</div></div>`
      : '';
    // سطر المسار: من أين يتم التقديم فعلًا، وأكثر المدن، محسوبًا من الإعلانات لا مكتوبًا.
    const routeLine = (open) => {
      const host = (open[0].applyUrl || '').replace(/^https?:\/\/([^/]+).*$/, '$1');
      const route = /smartrecruiters/.test(host) ? (l === 'ar' ? 'بوابة SmartRecruiters الرسمية' : 'the official SmartRecruiters portal')
        : /workable/.test(host) ? (l === 'ar' ? 'بوابة Workable الرسمية' : 'the official Workable portal')
        : /greenhouse/.test(host) ? (l === 'ar' ? 'بوابة Greenhouse الرسمية' : 'the official Greenhouse portal')
        : /lever/.test(host) ? (l === 'ar' ? 'بوابة Lever الرسمية' : 'the official Lever portal') : host;
      const cc = new Map();
      for (const j of open) { const cty = cityClean(j.city); if (cty) cc.set(cty, (cc.get(cty) || 0) + 1); }
      const top = [...cc].sort((x, y) => y[1] - x[1]).slice(0, 4).map(([cty, n]) => `${esc(cty)} (${n})`).join(l === 'ar' ? '، ' : ', ');
      return l === 'ar'
        ? `التقديم عبر ${route}، وكل إعلان ننقله برابطه الأصلي.${top ? ` أكثر المدن: ${top}.` : ''}`
        : `Applications go through ${route}, and every ad links to its original posting.${top ? ` Most openings are in ${top}.` : ''}`;
    };
    // Live openings for an employer article (19 Dec): the article answers "how do I apply", and this
    // block carries the openings we actually hold, or says plainly that we hold none right now.
    const employerBlock = (() => {
      if (!a.employer) return '';
      let re;
      try { re = new RegExp(a.employer, 'i'); } catch { return ''; }
      const open = jobs.filter((j) => re.test(j.company || '') && !j.closed);
      const name = a.employerName || '';
      if (l === 'ar') {
        if (!open.length) return `<div class="panel"><h2>الشواغر الحالية</h2><p>لا نحمل حاليًا إعلانًا مفتوحًا لدى ${esc(name)}. التقديم يتم من الصفحة الرسمية للفرص الوظيفية، ورابطها في المصادر أسفل الصفحة، ونضيف الإعلانات هنا تلقائيًا حين تنشرها الشركة.</p></div>`;
        const co = open[0].company;
        const cs = COMP_SLUG.get(co);
        return `<div class="panel"><h2>الشواغر الحالية لدى ${esc(name)} (${open.length})</h2><p>${routeLine(open)}</p><ul>${open.slice(0, 8).map((j) => `<li><a href="${rel}jobs/${j.id}.html">${esc(j.titleAr || j.title)}</a>${j.city ? ` — ${esc(j.city)}` : ''}</li>`).join('')}</ul>${cs ? `<p><a href="${rel}company/${cs}.html">كل وظائف ${esc(coName(co))}</a></p>` : ''}</div>`;
      }
      if (!open.length) return `<div class="panel"><h2>Current openings</h2><p>We hold no open ad for ${esc(name)} right now. Applications go through the company's official job opportunities page, linked in the sources below, and ads appear here automatically when the company publishes them.</p></div>`;
      const co = open[0].company;
      const cs = COMP_SLUG.get(co);
      return `<div class="panel"><h2>Current openings at ${esc(name)} (${open.length})</h2><ul>${open.slice(0, 8).map((j) => `<li><a href="${rel}jobs/${j.id}.html">${esc(j.title)}</a>${j.city ? ` — ${esc(j.city)}` : ''}</li>`).join('')}</ul>${cs ? `<p><a href="${rel}company/${cs}.html">All ${esc(co)} jobs</a></p>` : ''}</div>`;
    })();
    let body = `
<main>
  <section class="job-hero"><div class="container">
    <div class="breadcrumb"><a href="${rel}index.html">${l === 'ar' ? 'الرئيسية' : 'Home'}</a> / <a href="index.html">${l === 'ar' ? 'المقالات' : 'Career guides'}</a></div>
    <h1>${esc(t.title)}</h1>
    <p class="article-meta">${l === 'ar' ? 'آخر مراجعة' : 'Last reviewed'}: ${a.reviewed || REVIEW_DATE}</p>
  </div></section>
  <div class="container"><div class="panel prose">
    <p><b>${esc(t.intro)}</b></p>
    ${employerBlock}
    ${tocHtml}
    ${allSections.map((sec, idx) => `<h2 id="sec-${idx + 1}">${esc(sec.h)}</h2>${(sec.p || []).map((p) => `<p>${esc(p)}</p>`).join('')}${sec.ul && sec.ul.length ? `<ul>${sec.ul.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}`).join('\n')}
    ${['salary-negotiation', 'uae-end-of-service-gratuity', 'saudi-end-of-service-and-transfer', 'qatar-end-of-service-gratuity', 'bahrain-end-of-service-gratuity-expats', 'oman-end-of-service-gratuity-labour-law-2023'].includes(a.slug) ? (l === 'ar' ? `<p>إذا كنت ستحوّل جزءًا من راتبك أو مكافأتك إلى بلدك، فقارن الطرق والرسوم في صفحة <a href="https://www.maelumatii.com/tahweel-folous/">تحويل الفلوس من الخليج</a> على معلوماتي.</p>` : `<p>If you plan to send part of your pay home, compare the options on the <a href="https://www.maelumatii.com/tahweel-folous/">money transfer page</a> (Arabic) on Maelumatii.</p>`) : ''}
    ${sourcesHtml(a, l)}
    <p><a class="btn" href="${rel}cv.html">${l === 'ar' ? 'أنشئ سيرتك الذاتية الآن' : 'Build your CV now'}</a> <a class="btn btn--ghost" href="${rel}ats-checker.html">${l === 'ar' ? 'افحص سيرتك مع ATS' : 'Check CV vs ATS'}</a></p>
  </div>
  ${faqHtml}
  
  ${latest.length ? `<div class="panel google-anno-skip"><h2>${l === 'ar' ? (cslug ? 'وظائف حديثة في هذه الدولة' : 'وظائف حديثة في هذا المجال') : 'Recent jobs on the Arabic site'}</h2><div class="jobs-grid">${latest.map((j) => card(j, rel)).join('')}</div>
    <p>${cslug ? `<a href="${rel}country/${cslug}.html">${l === 'ar' ? 'كل وظائف ' + esc(Object.keys(CSLUG).find((k) => CSLUG[k] === cslug)) : 'All jobs in ' + CEN[cslug]}</a>` : `<a href="${rel}category/${a.cat}.html">${l === 'ar' ? 'كل وظائف ' + esc(catName(a.cat)) : 'All jobs in this field'}</a>`}</p></div>` : ''}
  <div class="panel google-anno-skip"><h2>${l === 'ar' ? 'اقرأ أيضًا' : 'Read next'}</h2><ul>${otherArts.map((x) => `<li><a href="${x.slug}.html">${esc(x[l].title)}</a></li>`).join('')}</ul></div>
  </div>
</main>`;
    body = placeArticleAds(body);
    const url = artUrl(a, l);
    const ld = [
      { '@context': 'https://schema.org', '@type': 'Article', headline: t.title, description: t.desc, inLanguage: l, datePublished: REVIEW_DATE, dateModified: REVIEW_DATE, mainEntityOfPage: url, author: { '@type': 'Organization', name: site.brand.nameAr }, publisher: { '@type': 'Organization', name: site.brand.nameAr } },
      { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: l === 'ar' ? 'الرئيسية' : 'Home', item: site.baseUrl + '/' }, { '@type': 'ListItem', position: 2, name: l === 'ar' ? 'المقالات' : 'Career guides', item: `${site.baseUrl}/${l === 'en' ? 'en/' : ''}articles/index.html` }, { '@type': 'ListItem', position: 3, name: t.title, item: url }] },
    ];
    if (faq.length) {
      ld.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faq.map(([q, ans]) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: ans },
        })),
      });
    }
    fs.writeFileSync(path.join(OUT, l === 'en' ? 'en' : '', 'articles', `${a.slug}.html`), page({ title: `${t.title} | ${l === 'ar' ? site.brand.nameAr : site.brand.nameEn}`, desc: t.desc, body, rel, canonical: url, jsonld: ld, lang: l, ogType: 'article', alternates: [{ hreflang: 'ar', href: artUrl(a, 'ar') }, { hreflang: 'en', href: artUrl(a, 'en') }, { hreflang: 'x-default', href: artUrl(a, 'ar') }] }));
    articleSitemap.push([url, REVIEW_DATE]);
  }
}
for (const l of ['ar', 'en']) {
  const rel = l === 'ar' ? '../' : '../../';
  const body = `<main><section class="job-hero"><div class="container"><div class="breadcrumb"><a href="${rel}index.html">${l === 'ar' ? 'الرئيسية' : 'Home'}</a> / ${l === 'ar' ? 'المقالات' : 'Career guides'}</div><h1>${l === 'ar' ? 'مقالات التوظيف والسيرة الذاتية' : 'Job search and CV guides'}</h1><p class="article-meta">${l === 'ar' ? 'إرشادات مبنية على مصادر رسمية، بتاريخ مراجعة معلن.' : 'Guidance based on official sources, with a stated review date.'}</p></div></section>
  <div class="container"><div class="articles-grid" style="margin-top:20px">${articles.map((a) => `<a class="article-card" href="${a.slug}.html"><h3>${esc(a[l].title)}</h3><p>${esc(a[l].desc)}</p></a>`).join('')}</div>
  <div class="panel google-anno-skip" style="margin-top:20px"><p><a href="${l === 'en' ? rel + 'en/' : rel}guides/job-ad-terms.html">${l === 'ar' ? 'مصطلحات إعلانات الوظائف بالعربية' : 'Job ad terms with Arabic translations'}</a></p><p><a class="btn" href="${rel}cv.html">${l === 'ar' ? 'منشئ السيرة الذاتية' : 'CV builder'}</a> <a class="btn btn--ghost" href="${l === 'ar' ? '../en/articles/index.html' : '../../articles/index.html'}">${l === 'ar' ? 'English guides' : 'الأدلة بالعربية'}</a></p></div></div></main>`;
  const url = `${site.baseUrl}/${l === 'en' ? 'en/' : ''}articles/index.html`;
  fs.writeFileSync(path.join(OUT, l === 'en' ? 'en' : '', 'articles', 'index.html'), page({ title: l === 'ar' ? `مقالات التوظيف والسيرة الذاتية | ${site.brand.nameAr}` : `Job search and CV guides | ${site.brand.nameEn}`, desc: l === 'ar' ? 'مقالات عن كتابة السيرة الذاتية وخطاب التقديم والمقابلة والتفاوض على الراتب وأساسيات العمل في الإمارات والسعودية.' : 'Guides on CV writing, cover letters, interviews, salary negotiation and work basics in the UAE and Saudi Arabia.', body, rel, canonical: url, lang: l, alternates: [{ hreflang: 'ar', href: `${site.baseUrl}/articles/index.html` }, { hreflang: 'en', href: `${site.baseUrl}/en/articles/index.html` }, { hreflang: 'x-default', href: `${site.baseUrl}/articles/index.html` }] }));
  articleSitemap.push([url, REVIEW_DATE]);
}
// منشئ السيرة الذاتية
const cvBody = `<main><section class="job-hero"><div class="container"><div class="breadcrumb"><a href="index.html">الرئيسية</a> / منشئ السيرة الذاتية</div><h1>منشئ السيرة الذاتية المجاني</h1><p class="article-meta">CV builder · بدون حساب · بياناتك تبقى في متصفحك ولا تُرسل لأي مكان</p></div></section>
<div class="container"><div class="cv-layout">
<form class="panel cv-form" id="cvForm" onsubmit="return false">
<label>لغة السيرة / CV language<select name="lang"><option value="ar">العربية (RTL)</option><option value="en">English (LTR)</option></select></label>
<label>الاسم الكامل / Full name<input name="name" autocomplete="name"></label>
<label>المسمى المهني / Professional title<input name="title"></label>
<label>الهاتف / Phone<input name="phone" autocomplete="tel"></label>
<label>البريد الإلكتروني / Email<input name="email" type="email" autocomplete="email"></label>
<label>المدينة والدولة / City, country<input name="city"></label>
<label>رابط LinkedIn أو موقع / Profile link<input name="link"></label>
<label>نبذة قصيرة / Summary<textarea name="summary" rows="4"></textarea></label>
<h2 style="margin-top:20px">الخبرة العملية / Experience</h2><div id="expList"></div><button type="button" class="btn btn--ghost" id="addExp" style="margin-top:10px">+ إضافة خبرة / Add</button>
<h2 style="margin-top:20px">التعليم / Education</h2><div id="eduList"></div><button type="button" class="btn btn--ghost" id="addEdu" style="margin-top:10px">+ إضافة تعليم / Add</button>
<label>المهارات (افصل بفاصلة) / Skills<textarea name="skills" rows="2"></textarea></label>
<label>اللغات (افصل بفاصلة) / Languages<textarea name="langs" rows="2"></textarea></label>
<div class="cv-actions"><button type="button" class="btn" id="printBtn">طباعة / حفظ PDF</button><button type="button" class="btn btn--ghost" id="htmlBtn">تنزيل HTML</button><button type="button" class="btn btn--ghost" id="clearBtn">مسح الكل</button></div>
<p class="article-meta">للحفظ كملف PDF اختر "حفظ كـ PDF" من نافذة الطباعة. تُحفظ مسودتك تلقائيًا في هذا المتصفح فقط.</p>
</form>
<div class="cv-preview-wrap"><div class="cv-paper" id="cvOut" aria-live="polite"></div></div>
</div>
<div class="panel prose" style="margin-top:24px"><h2>نصائح قبل أن تحمّل سيرتك</h2><p>راجع <a href="articles/how-to-write-a-cv.html">دليل كتابة السيرة الذاتية</a> و<a href="articles/cover-letter-guide.html">خطاب التقديم</a>. خصّص السيرة لكل وظيفة، وراجع الإملاء، واجعل كل معلومة صحيحة وقابلة للتحقق. هذه الأداة تنسّق ما تكتبه أنت ولا تضيف معلومات من عندها.</p></div>
</div></main>`;
fs.writeFileSync(path.join(OUT, 'cv.html'), page({ title: `منشئ السيرة الذاتية المجاني بدون حساب | ${site.brand.nameAr}`, desc: 'أنشئ سيرة ذاتية عربية أو إنجليزية نظيفة من نموذج بسيط، وحمّلها PDF أو HTML. بدون تسجيل، وبياناتك تبقى في متصفحك.', body: cvBody, canonical: site.baseUrl + '/cv.html', jsonld: { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'منشئ السيرة الذاتية', url: site.baseUrl + '/cv.html', applicationCategory: 'BusinessApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } } }).replace('</body>', `<script src="cv.js" defer></script>\n</body>`));
articleSitemap.push([site.baseUrl + '/cv.html', TODAY]);

// ---------- فاحص توافق السيرة الذاتية مع أنظمة ATS (يعمل محليًا في المتصفح بدون رفع بيانات) ----------
const atsBody = `<main><section class="job-hero"><div class="container"><div class="breadcrumb"><a href="index.html">الرئيسية</a> / فاحص توافق السيرة الذاتية مع ATS</div><h1>فاحص توافق السيرة الذاتية مع أنظمة الفرز (ATS)</h1><p>الصق نص سيرتك الذاتية ونص إعلان الوظيفة المستهدفة لقياس نسبة التطابق واكتشاف الكلمات المفتاحية والمهارات الناقصة فورًا — كل التحليل يتم داخل متصفحك دون إرسال بياناتك لأي خادم.</p></div></section>
<div class="container" style="padding:26px 0 40px">
<div class="panel google-anno-skip">
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:16px">
<div><label style="display:block;font-weight:700;margin-bottom:6px">1. نص سيرتك الذاتية (CV / Resume)</label><textarea id="atsCv" rows="10" style="width:100%;padding:12px;border:1px solid var(--line,#dbe3ea);border-radius:12px;font:inherit;background:var(--surface,#fff);color:var(--ink,#0f172a)" placeholder="الصق نص سيرتك الذاتية هنا بالعربية أو الإنجليزية..."></textarea></div>
<div><label style="display:block;font-weight:700;margin-bottom:6px">2. نص إعلان الوظيفة المستهدفة (Job Description)</label><textarea id="atsJd" rows="10" style="width:100%;padding:12px;border:1px solid var(--line,#dbe3ea);border-radius:12px;font:inherit;background:var(--surface,#fff);color:var(--ink,#0f172a)" placeholder="الصق وصف الوظيفة والمتطلبات والمهارات المطلوبة هنا..."></textarea></div>
</div>
<div style="margin-top:14px;display:flex;gap:10px;flex-wrap:wrap"><button type="button" class="btn" id="atsRun">فحص التوافق الآن</button><button type="button" class="btn btn--ghost" id="atsSample">تجربة مثال جاهز</button><button type="button" class="btn btn--ghost" id="atsClear">مسح الحقول</button></div>
</div>
<div id="atsResult" class="panel google-anno-skip" style="display:none;margin-top:18px" aria-live="polite">
<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
<div><h2 style="margin:0">نتيجة التوافق مع الإعلان</h2><p id="atsVerdict" style="margin:6px 0 0;color:var(--muted)"></p></div>
<div id="atsScore" style="font-size:2.4rem;font-weight:900;color:var(--primary,#0f766e)">0%</div>
</div>
<div style="height:12px;border-radius:999px;background:#e2e8f0;overflow:hidden;margin:14px 0 20px"><div id="atsBar" style="height:100%;width:0%;background:#0f766e;transition:width .3s"></div></div>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px">
<div><h3>✅ كلمات ومهارات مطابقة (<span id="atsHitN">0</span>)</h3><div id="atsHits" style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px"></div></div>
<div><h3>⚠️ كلمات مفتاحية ناقصة في سيرتك (<span id="atsMissN">0</span>)</h3><div id="atsMiss" style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px"></div></div>
</div>
<div style="margin-top:20px;border-top:1px solid var(--line,#dbe3ea);padding-top:14px"><h3>📋 فحص الجاهزية التقنية لأنظمة ATS</h3><ul id="atsChecks" style="margin:8px 0 0;padding-inline-start:20px;line-height:1.9"></ul></div>
</div>
<div class="panel prose" style="margin-top:18px"><h2>نصائح لتجاوز أنظمة ATS في شركات الخليج</h2><ul><li>استخدم تنسيق عمود واحد نظيف بدون جداول معقدة أو صور للنصوص — يمكنك بناء نسخة متوافقة مباشرة عبر <a href="cv.html">منشئ السيرة الذاتية المجاني</a>.</li><li>أضف الكلمات المفتاحية التقنية والأدوات المذكورة في الإعلان بصدق داخل قسمي «الخبرات» و«المهارات».</li><li>اذكر إنجازاتك بالأرقام والنسب (مثل: زيادة المبيعات 25% أو إدارة فريق من 8 أشخاص).</li><li>احفظ ملفك بصيغة PDF نصية (يمكن تحديد النص فيها) أو DOCX.</li></ul></div>
</div>
<script>(function(){
var STOP=new Set(['the','and','for','with','that','this','from','your','you','are','our','will','have','has','can','not','all','who','more','about','into','such','their','they','them','its','been','being','also','other','than','over','under','work','working','role','team','job','position','company','experience','years','year','strong','ability','skills','required','preferred','including','across','within','using','based','new','high','well','must','should','may','would','could','what','how','why','when','where','which','both','each','every','most','some','any','many','much','very','good','great','best','make','build','support','help','ensure','manage','develop','provide','drive','deliver','looking','seeking','join','apply','candidate','successful','ideal','responsibilities','requirements','qualifications','benefits','salary','location','full','time','part','remote','hybrid','في','من','على','إلى','الى','عن','مع','أن','ان','إن','التي','الذي','الذين','هذا','هذه','ذلك','تلك','كما','أو','او','ولا','لم','لن','قد','كان','تكون','يكون','لدى','لديه','لديها','خلال','ضمن','حول','بين','عبر','أكثر','اكثر','جميع','كل','بعض','غير','بعد','قبل','حيث','وهو','وهي','وذلك','بشكل','العمل','وظيفة','شركة','خبرة','مهارات','المطلوبة','الشروط','التقديم','المهام','المسؤوليات','المؤهلات','المرشح','فريق','دور','بيئة','القدرة','العملية']);
function tok(s){
  var clean=String(s||'').toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');
  var m=clean.match(/[a-z0-9][a-z0-9+#.-]{1,28}|[\\u0621-\\u064a]{3,28}/g)||[];
  var freq={};
  m.forEach(function(w){
    w=w.replace(/^[.-]+|[.-]+$/g,'');
    if(w.length<2||/^\\d+$/.test(w)||STOP.has(w))return;
    freq[w]=(freq[w]||0)+1;
  });
  return freq;
}
function pill(txt,ok){
  return '<span style="display:inline-block;padding:4px 10px;border-radius:999px;font-size:.86rem;font-weight:700;background:'+(ok?'rgba(16,185,129,.14);color:#047857;border:1px solid rgba(16,185,129,.35)':'rgba(239,68,68,.12);color:#b91c1c;border:1px solid rgba(239,68,68,.3)')+'">'+txt.replace(/</g,'&lt;')+'</span>';
}
function run(){
  var cv=document.getElementById('atsCv').value.trim(), jd=document.getElementById('atsJd').value.trim();
  if(!cv||!jd){alert('الرجاء لصق نص السيرة الذاتية ونص إعلان الوظيفة أولًا.');return;}
  var fCv=tok(cv), fJd=tok(jd);
  var jdKeys=Object.keys(fJd).sort(function(a,b){return fJd[b]-fJd[a];}).slice(0,40);
  var hits=[], miss=[];
  jdKeys.forEach(function(k){ if(fCv[k]) hits.push(k); else miss.push(k); });
  var pct=jdKeys.length?Math.round((hits.length/jdKeys.length)*100):0;
  document.getElementById('atsResult').style.display='block';
  document.getElementById('atsScore').textContent=pct+'%';
  document.getElementById('atsBar').style.width=pct+'%';
  document.getElementById('atsBar').style.background=pct>=70?'#059669':pct>=45?'#d97706':'#dc2626';
  document.getElementById('atsVerdict').textContent=pct>=70?'تطابق ممتاز! سيرتك تغطي أغلب متطلبات الإعلان.':pct>=45?'تطابق متوسط — أضف الكلمات الناقصة المناسبة لخبرتك الفعلية لرفع فرص القبول.':'تطابق منخفض — يُنصح بتخصيص سيرتك الذاتية لتعكس المصطلحات والمهارات المذكورة في الإعلان.';
  document.getElementById('atsHitN').textContent=hits.length;
  document.getElementById('atsMissN').textContent=miss.length;
  document.getElementById('atsHits').innerHTML=hits.map(function(k){return pill(k,true);}).join('')||'—';
  document.getElementById('atsMiss').innerHTML=miss.slice(0,25).map(function(k){return pill(k,false);}).join('')||'لا توجد كلمات ناقصة بارزة!';
  var words=cv.split(/\\s+/).filter(Boolean).length;
  var checks=[
    [/[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,}/i.test(cv),'وجود بريد إلكتروني احترافي في السيرة الذاتية'],
    [/(\\+?\\d[\\d\\s()-]{7,})/.test(cv),'وجود رقم هاتف للتواصل'],
    [/linkedin\\.com|github\\.com|portfolio/i.test(cv),'وجود رابط LinkedIn أو معرض أعمال (موصى به في الخليج)'],
    [/\\d+%|\\$\\d+|\\d+\\s*(sar|aed|usd|ريال|درهم|عميل|مشروع|سنة|years)/i.test(cv),'وجود أرقام وإنجازات مقاسة (تزيد فرص اجتياز الفرز)'],
    [words>=180&&words<=1200,'طول نص السيرة مناسب ('+words+' كلمة — المثالي 250 إلى 900 كلمة)']
  ];
  document.getElementById('atsChecks').innerHTML=checks.map(function(c){return '<li>'+(c[0]?'✅ ':'⚠️ ')+c[1]+'</li>';}).join('');
}
document.getElementById('atsRun').onclick=run;
document.getElementById('atsSample').onclick=function(){
  document.getElementById('atsCv').value='Ahmed Al-Harbi | ahmed@example.com | +966 50 123 4567 | linkedin.com/in/ahmed\\nSenior Data Analyst with 5 years experience in Riyadh. Skills: SQL, Python, Power BI, Excel, Tableau, KPI Dashboards, ETL. Increased reporting speed by 40% across retail operations.';
  document.getElementById('atsJd').value='We are hiring a Senior Data Analyst in Riyadh, Saudi Arabia. Required skills: SQL, Python, Power BI, Looker, dbt, Snowflake, stakeholder management, KPI reporting, and Arabic/English communication.';
  run();
};
document.getElementById('atsClear').onclick=function(){
  document.getElementById('atsCv').value=''; document.getElementById('atsJd').value='';
  document.getElementById('atsResult').style.display='none';
};
})();</script></main>`;
fs.writeFileSync(path.join(OUT, 'ats-check.html'), page({ title: `فاحص توافق السيرة الذاتية مع أنظمة ATS مجانًا | ${site.brand.nameAr}`, desc: 'قارن سيرتك الذاتية بإعلان الوظيفة واكتشف نسبة التطابق والكلمات المفتاحية الناقصة لتجاوز أنظمة ATS في شركات الخليج مجانًا وبدون تسجيل.', body: atsBody, canonical: site.baseUrl + '/ats-check.html', jsonld: { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'فاحص توافق السيرة الذاتية مع ATS', url: site.baseUrl + '/ats-check.html', applicationCategory: 'BusinessApplication', operatingSystem: 'Any', inLanguage: 'ar', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } } }));
articleSitemap.push([site.baseUrl + '/ats-check.html', TODAY]);

// ---------- صفحة الوظائف المحفوظة (محليًا على جهاز المستخدم) ----------
const savedBody = `<main><section class="job-hero"><div class="container"><div class="breadcrumb"><a href="index.html">الرئيسية</a> / الوظائف المحفوظة</div><h1>الوظائف المحفوظة</h1><p>الوظائف التي حفظتها للعودة إليها لاحقًا (مخزّنة على متصفحك فقط دون حساب).</p></div></section>
<div class="container" style="padding:26px 0 40px">
<div id="savedJobsSec"><div id="savedJobsList" class="jobs-grid"></div></div>
<div id="savedEmpty" class="panel google-anno-skip" style="display:none;text-align:center;padding:34px"><h2>لا توجد وظائف محفوظة بعد</h2><p>اضغط زر «☆ حفظ» في أي إعلان وظيفة لتظهر هنا فورًا وتعود إليها متى شئت.</p><p style="margin-top:14px"><a class="btn" href="index.html#jobs">تصفح أحدث وظائف الخليج ←</a></p></div>
</div>
<script>(function(){
  function checkEmpty(){
    var empty=document.getElementById('savedEmpty'), list=[];
    try{list=JSON.parse(localStorage.getItem('gj-saved-v1')||'[]')||[];}catch(e){}
    if(empty) empty.style.display=list.length?'none':'block';
  }
  document.addEventListener('click',function(e){if(e.target&&e.target.closest&&e.target.closest('.save-job-btn'))setTimeout(checkEmpty,50);});
  checkEmpty();
})();</script></main>`;
fs.writeFileSync(path.join(OUT, 'saved.html'), page({ title: `الوظائف المحفوظة | ${site.brand.nameAr}`, desc: 'قائمة الوظائف التي حفظتها على جهازك للعودة إليها والتقديم لاحقًا.', body: savedBody, canonical: site.baseUrl + '/saved.html', noindex: true }));
extraSitemapPages.push(...articleSitemap);
import { buildSections } from './sections.mjs';

// ---------- دليل مصطلحات إعلانات الوظائف (عربي / English) ----------
const TERMS = [
  ['Full-time', 'دوام كامل', 'ساعات عمل كاملة حسب سياسة الشركة.'],
  ['Part-time', 'دوام جزئي', 'ساعات أقل من الدوام الكامل.'],
  ['Contract / Fixed-term', 'عقد محدد المدة', 'وظيفة لمدة معلنة في الإعلان أو العقد.'],
  ['Permanent', 'عقد دائم / غير محدد المدة', 'وظيفة بلا تاريخ انتهاء محدد.'],
  ['Internship', 'تدريب', 'فترة تدريب غالبًا للطلاب والخريجين الجدد.'],
  ['Remote', 'عن بعد', 'العمل من خارج مقر الشركة.'],
  ['Hybrid', 'نظام هجين', 'جزء من الأسبوع في المكتب وجزء عن بعد.'],
  ['On-site', 'في موقع العمل', 'الحضور الفعلي مطلوب.'],
  ['Job description', 'الوصف الوظيفي', 'شرح للمهام والمتطلبات.'],
  ['Responsibilities / Duties', 'المسؤوليات / المهام', 'ما ستقوم به يوميًا في الوظيفة.'],
  ['Requirements / Qualifications', 'المتطلبات / المؤهلات', 'الشروط التي يطلبها صاحب العمل.'],
  ['Preferred / Nice to have', 'يُفضّل / ميزة إضافية', 'ليس شرطًا إلزاميًا عادةً، لكنه يعزز طلبك.'],
  ['Must have', 'شرط أساسي', 'ما يتوقعه صاحب العمل من كل متقدم.'],
  ['Years of experience', 'سنوات الخبرة', 'عدد السنوات المطلوبة في المجال أو الدور.'],
  ['Bachelor\'s degree', 'درجة البكالوريوس', 'مؤهل جامعي أول.'],
  ['Master\'s degree / MBA', 'ماجستير / ماجستير إدارة أعمال', 'دراسة عليا.'],
  ['Fluent in Arabic and English', 'إتقان العربية والإنجليزية', 'تحدثًا وكتابة، حسب نص الإعلان.'],
  ['Compensation package', 'الراتب والمزايا', 'الراتب مع البدلات والمزايا الأخرى.'],
  ['Benefits', 'المزايا', 'مثل التأمين الصحي أو الإجازات أو بدلات أخرى، كما يحددها الإعلان.'],
  ['Housing allowance', 'بدل سكن', 'مبلغ أو ميزة للسكن إن ذكرها الإعلان.'],
  ['Transportation allowance', 'بدل مواصلات', 'بدل للتنقل إن ذكره الإعلان.'],
  ['Annual leave', 'الإجازة السنوية', 'اسأل عن عدد الأيام في العرض الرسمي.'],
  ['Probation period', 'فترة التجربة', 'مدة أولية في بداية العمل، تُحدد في العقد.'],
  ['Notice period', 'فترة الإشعار', 'المدة بين إبلاغ الإدارة بالاستقالة وآخر يوم عمل. راجع العقد.'],
  ['Visa sponsorship', 'رعاية التأشيرة', 'يعني عادةً أن الشركة تتولى إجراءات التأشيرة. تأكد من الإعلان وعرض العمل.'],
  ['Reporting to', 'يتبع إداريًا لـ', 'المدير المباشر للوظيفة.'],
  ['Cross-functional', 'متعدد الأقسام', 'عمل مع فرق من أقسام مختلفة.'],
  ['Stakeholders', 'الأطراف المعنية', 'من يتأثرون بالعمل أو يتابعونه من داخل الشركة وخارجها.'],
  ['KPIs', 'مؤشرات الأداء الرئيسية', 'أرقام تقيس نجاحك في الوظيفة.'],
  ['Shortlisted', 'ضمن القائمة المختصرة', 'اختارتك الشركة لمرحلة المقابلات.'],
  ['ATS (Applicant Tracking System)', 'نظام تتبع المتقدمين', 'برنامج تستخدمه الشركات لاستقبال السير وفرزها.'],
  ['Join immediately / ASAP', 'الالتحاق فورًا', 'تحتاج الشركة موظفًا في أقرب وقت.'],
  ['Saudi nationals / Emiratis only', 'للمواطنين فقط', 'وظيفة مخصصة لجنسية معينة. اقرأ الإعلان لتعرف الشرط.'],
];
for (const l of ['ar', 'en']) {
  const rel = l === 'en' ? '../../' : '../';
  const dir = path.join(OUT, l === 'en' ? 'en' : '', 'guides');
  fs.mkdirSync(dir, { recursive: true });
  const url = `${site.baseUrl}/${l === 'en' ? 'en/' : ''}guides/job-ad-terms.html`;
  const title = l === 'ar' ? 'مصطلحات إعلانات الوظائف بالإنجليزية وترجمتها العربية' : 'Job ad terms in English with Arabic translations';
  const desc = l === 'ar' ? 'قاموس مختصر لأشهر مصطلحات إعلانات الوظائف في الخليج بالإنجليزية مع معناها بالعربية: الدوام، المتطلبات، بدل السكن، فترة التجربة، رعاية التأشيرة وغيرها.' : 'A short glossary of common Gulf job-ad terms in English with Arabic meanings: contract types, requirements, allowances, probation, visa sponsorship and more.';
  const rows = TERMS.map(([en, ar, note]) => l === 'ar' ? `<tr><td dir="ltr">${esc(en)}</td><td>${esc(ar)}</td><td>${esc(note)}</td></tr>` : `<tr><td>${esc(en)}</td><td dir="rtl">${esc(ar)}</td></tr>`).join('');
  const body = `<main>
<section class="job-hero"><div class="container"><div class="breadcrumb"><a href="${rel}index.html">${l === 'ar' ? 'الرئيسية' : 'Home'}</a> / <a href="${rel}articles/index.html">${l === 'ar' ? 'المقالات' : 'Guides'}</a></div><h1>${esc(title)}</h1></div></section>
<div class="container"><div class="panel prose" style="margin-top:20px"><p>${l === 'ar' ? 'معظم إعلانات الوظائف في الخليج مكتوبة بالإنجليزية. هذا الجدول يشرح العبارات الأكثر تكرارًا بمعناها العام. المعنى الدقيق يحدده نص الإعلان وعقد العمل، وليس هذا الجدول، وهو ليس استشارة قانونية.' : 'Most Gulf job ads are written in English. This table explains the phrases you will see most often. The exact meaning is set by the ad and your contract, and this is not legal advice.'}</p>
<div style="overflow-x:auto"><table class="terms"><thead><tr><th>English</th><th>${l === 'ar' ? 'بالعربية' : 'Arabic'}</th>${l === 'ar' ? '<th>المعنى العام</th>' : ''}</tr></thead><tbody>${rows}</tbody></table></div>
<p>${l === 'ar' ? `جاهز للتقديم؟ <a href="${rel}cv.html">أنشئ سيرتك الذاتية</a> ثم راجع <a href="${rel}articles/how-to-write-a-cv.html">دليل كتابة السيرة</a> و<a href="${rel}articles/interview-preparation.html">التحضير للمقابلة</a>، ثم <a href="${rel}index.html#jobs">تصفح الوظائف</a>.` : `Ready to apply? <a href="${rel}cv.html">Build your CV</a>, read the <a href="${rel}en/articles/how-to-write-a-cv.html">CV guide</a>, then <a href="${rel}index.html#jobs">browse jobs</a>.`}</p></div></div></main>`;
  fs.writeFileSync(path.join(dir, 'job-ad-terms.html'), page({ title: `${title} | ${l === 'ar' ? site.brand.nameAr : site.brand.nameEn}`, desc, body, rel, canonical: url, lang: l, jsonld: [{ '@context': 'https://schema.org', '@type': 'Article', headline: title, description: desc, inLanguage: l, datePublished: REVIEW_DATE, dateModified: REVIEW_DATE, mainEntityOfPage: url, author: { '@type': 'Organization', name: site.brand.nameAr }, publisher: { '@type': 'Organization', name: site.brand.nameAr } }], alternates: [{ hreflang: 'ar', href: `${site.baseUrl}/guides/job-ad-terms.html` }, { hreflang: 'en', href: `${site.baseUrl}/en/guides/job-ad-terms.html` }, { hreflang: 'x-default', href: `${site.baseUrl}/guides/job-ad-terms.html` }] }));
  extraSitemapPages.push([url, REVIEW_DATE]);
}


// ---------- عن الموقع والمنهجية ----------
{
  const url = `${site.baseUrl}/about.html`;
  const nCo = new Set(jobs.map((j) => j.company)).size;
  const body = `<main>
<section class="job-hero"><div class="container"><div class="breadcrumb"><a href="index.html">الرئيسية</a> / عن الموقع</div><h1>عن ${esc(site.brand.nameAr)} وكيف نجمع الوظائف</h1></div></section>
<div class="container"><div class="panel prose" style="margin-top:20px">
<h2>من نحن</h2><p>${esc(site.brand.nameAr)} موقع عربي يجمع إعلانات التوظيف في الإمارات والسعودية وقطر والبحرين والكويت وعُمان في مكان واحد، ويرسلك إلى الإعلان الأصلي لدى الشركة للتقديم. نحن لسنا شركة توظيف ولا نستقبل طلبات التقديم ولا نأخذ أي مقابل من الباحثين عن عمل.</p>
<h2>كيف نجمع الإعلانات</h2><ul>
<li>نقرأ صفحات التوظيف العامة لشركات وجهات توظيف محددة (${nCo} جهة حاليًا) عبر الواجهات العامة التي توفرها أنظمة التوظيف نفسها مثل Greenhouse وLever وAshby وWorkable وSmartRecruiters وRecruitee. بعض الجهات وكالات توظيف تنوب عن أصحاب العمل، ونوضح ذلك بوسم «عبر وكالة توظيف» على الإعلان.</li>
<li>لا ننسخ إعلانات من مواقع وسطاء أو لوحات وظائف أخرى، ولا نختلق إعلانات. كل وظيفة لها رابط تقديم أصلي على موقع صاحب العمل.</li>
<li>نحدد الدولة من الموقع المكتوب في الإعلان. ونستبعد الإعلانات التي يشير عنوانها إلى منطقة خارج الخليج أو يصف وصفها منشأة في دولة خليجية أخرى.</li>
<li>التحديث تلقائي كل ساعة. نستبعد الإعلانات التي مر على نشرها أكثر من 90 يومًا، وتختفي الوظيفة من الموقع عندما تسحبها الشركة من صفحتها.</li>
<li>نعرض نص الإعلان كما نشرته الشركة، وغالبًا بالإنجليزية. نضيف ملخصًا عربيًا آليًا يقتصر على ما ورد في النص (المستوى والخبرة والمؤهل واللغات والأدوات)، ونبرز الجمل المتعلقة بالجنسية والتأشيرة والإقامة بنصها الأصلي. لا نضيف شروطًا من عندنا.</li>
<li>تاريخ النشر المعروض هو التاريخ الذي يعطيه المصدر. وبعض المصادر تعطي تاريخ آخر تعديل.</li></ul>
<h2>المحتوى الإرشادي</h2><p>المقالات وصفحات المنح والتأشيرات مبنية على مصادر رسمية مذكورة في أسفل كل صفحة مع تاريخ آخر مراجعة. نكتب "لم يُعلن بعد" عندما لا يكون الموعد معلنًا، ولا نخمّن مواعيد أو رسومًا.</p>
<h2>تنبيه من الاحتيال</h2><p>لا تدفع أي مبلغ لأي جهة مقابل وظيفة أو مقابلة أو تأشيرة. تأكد أن رابط التقديم يقود إلى موقع الشركة نفسه، ولا ترسل بيانات جواز السفر أو الحساب البنكي قبل التأكد من العرض الرسمي.</p>
<h2>تصحيح أو إزالة إعلان</h2><p>تختفي الوظيفة تلقائيًا من الموقع عند سحبها من صفحة التوظيف الأصلية للشركة خلال ساعات. وإن وجدت خطأ في إعلان أو تريد إزالة إعلان يخص شركتك فراسلنا من صفحة <a href="contact.html">تواصل معنا</a>.</p>
<h2>الإعلانات والخصوصية</h2><p>يعرض الموقع إعلانات Google AdSense. التفاصيل في <a href="privacy.html">سياسة الخصوصية</a>.</p>
</div></div></main>`;
  fs.writeFileSync(path.join(OUT, 'about.html'), page({ title: `عن الموقع وكيف نجمع الوظائف | ${site.brand.nameAr}`, desc: 'كيف يجمع الموقع إعلانات الوظائف من صفحات التوظيف للشركات وجهات التوظيف في الخليج، وكيف نحدد الدولة ونستبعد الإعلانات القديمة، وتنبيه من الاحتيال.', body, canonical: url, jsonld: [{ '@context': 'https://schema.org', '@type': 'AboutPage', name: `عن ${site.brand.nameAr}`, url, inLanguage: 'ar' }] }));
  extraSitemapPages.push([url, TODAY]);
}


// ---------- تواصل معنا ----------
{
  const url = `${site.baseUrl}/contact.html`;
  const body = `<main>
<section class="job-hero"><div class="container"><div class="breadcrumb"><a href="index.html">الرئيسية</a> / تواصل معنا</div><h1>تواصل معنا</h1></div></section>
<div class="container"><div class="panel prose" style="margin-top:20px">
<p>للتصحيحات وطلبات إزالة الإعلانات والإبلاغ عن إعلان مريب أو أي استفسار، راسلنا على البريد التالي:</p>
<p class="contact-mail">${mailWidget()}</p>
<h2>ماذا نفعل بالرسالة</h2><ul>
<li><b>تصحيح بيانات إعلان:</b> اذكر رابط صفحة الوظيفة عندنا وما الخطأ. نراجعه مع الإعلان الأصلي.</li>
<li><b>إزالة إعلان:</b> إن كنت صاحب العمل وتريد إزالة إعلان، اذكر رابط الصفحة. الإعلان يختفي أيضًا تلقائيًا حين تسحبه من صفحة التوظيف عندك.</li>
<li><b>إعلان مريب أو احتيال:</b> أرسل الرابط ولا تدفع شيئًا لأي جهة.</li></ul>
<p>نقرأ الرسائل بالعربية والإنجليزية. لا نستقبل سيرًا ذاتية للتوظيف: التقديم يتم دائمًا على موقع الشركة الأصلي. اقرأ أيضًا <a href="about.html">كيف نجمع الوظائف</a>.</p>
</div></div></main>`;
  fs.writeFileSync(path.join(OUT, 'contact.html'), page({ title: `تواصل معنا | ${site.brand.nameAr}`, desc: 'تواصل مع فريق الموقع لتصحيح إعلان أو إزالته أو الإبلاغ عن إعلان مريب.', body, canonical: url, jsonld: [{ '@context': 'https://schema.org', '@type': 'ContactPage', name: 'تواصل معنا', url, inLanguage: 'ar' }] }));
  extraSitemapPages.push([url, TODAY]);
}

extraSitemapPages.push(...buildSections({ page, esc, site, OUT }));

// ---------- انشر وظيفة ----------
const postBody = `
<main>
  <section class="job-hero">
    <div class="container">
      <div class="breadcrumb"><a href="index.html">الرئيسية</a> / انشر وظيفة</div>
      <h1>انشر وظيفة على الموقع</h1>
      <div class="job-hero__meta"><span>الإضافة مجانية</span><span>المراجعة قبل النشر</span></div>
    </div>
  </section>
  <div class="container">
    <div class="job-layout">
      <div class="panel google-anno-skip">
        <h2>أرسل تفاصيل الوظيفة</h2>
        <p>اكتب تفاصيل الوظيفة في النموذج، ثم انسخ النص وأرسله لنا على القناة التي نتفق عليها. سنراجع الإعلان وننشره.</p>
        <form id="postForm" class="post-form">
          <label>المسمى الوظيفي<input type="text" name="title" required placeholder="مثال: محاسب عام" /></label>
          <label>اسم الشركة<input type="text" name="company" required placeholder="اسم الشركة" /></label>
          <label>المدينة<input type="text" name="city" required placeholder="دبي" /></label>
          <label>الدولة
            <select name="country">
              ${countryOrder.map((c) => `<option>${c}</option>`).join('')}
            </select>
          </label>
          <label>نوع الدوام
            <select name="type"><option>دوام كامل</option><option>دوام جزئي</option><option>عن بعد</option><option>عقد</option><option>تدريب</option></select>
          </label>
          <label>الراتب (اختياري)<input type="text" name="salary" placeholder="مثال: 8,000 – 10,000 درهم" /></label>
          <label>تفاصيل الوظيفة<textarea name="details" rows="6" required placeholder="المهام، المتطلبات، طريقة التقديم"></textarea></label>
          <button class="btn" type="submit">جهّز نص الإعلان</button>
        </form>
        <div id="postResult" hidden>
          <h2 style="margin-top:22px">نص الإعلان جاهز</h2>
          <pre id="postText" class="post-preview"></pre>
          <button class="btn btn--ghost" type="button" id="copyBtn">انسخ النص</button>
        </div>
      </div>
      <aside class="aside">
        <div class="panel google-anno-skip">
          <h2>قبل الإرسال</h2>
          <ul>
            <li>اكتب المهام والمتطلبات بشكل واضح ومختصر.</li>
            <li>اذكر طريقة التقديم (إيميل أو رابط).</li>
            <li>لا تُرسل بيانات شخصية لأشخاص آخرين.</li>
          </ul>
        </div>
      </aside>
    </div>
  </div>
</main>`;
fs.writeFileSync(
  path.join(OUT, 'post.html'),
  page({ title: `انشر وظيفة | ${site.brand.nameAr}`, desc: 'أضف إعلان وظيفة مجانًا على موقع وظائف الخليج.', body: postBody, canonical: site.baseUrl + '/post.html', noindex: true })
);

// ---------- الخصوصية ----------
const privacyBody = `
<main>
  <section class="job-hero">
    <div class="container">
      <div class="breadcrumb"><a href="index.html">الرئيسية</a> / سياسة الخصوصية</div>
      <h1>سياسة الخصوصية</h1>
      <div class="job-hero__meta"><span>آخر تحديث: ${TODAY}</span></div>
    </div>
  </section>
  <div class="container">
    <div class="job-layout">
      <div class="panel google-anno-skip">
        <h2>البيانات التي نجمعها</h2>
        <p>الموقع صفحة ثابتة، ولا يطلب منك تسجيل حساب ولا يخزّن سيرتك الذاتية. لا نجمع بيانات شخصية عند التصفح.</p>
        <h2>الإعلانات وملفات تعريف الارتباط</h2>
        <p>نستخدم Google AdSense لعرض الإعلانات. تستخدم Google وشركاؤها ملفات تعريف الارتباط (Cookies) لعرض إعلانات بناءً على زياراتك السابقة لهذا الموقع ومواقع أخرى.</p>
        <h2>الجهات الخارجية</h2>
        <p>قد تعرض صفحات الموقع خدمات من جهات خارجية مثل شبكات الإعلان وأدوات قياس الزيارات. هذه الجهات قد تجمع معلومات تقنية عن زيارتك وفق سياسات الخصوصية الخاصة بها، ولا نتحكم في تلك البيانات. يمكنك تعطيل ملفات تعريف الارتباط من إعدادات متصفحك في أي وقت.</p>
        <h2>الوظائف ومصادرها</h2>
        <p>إعلانات الوظائف تُجمع من صفحات التوظيف الرسمية للشركات، والتقديم يتم على موقع الشركة الأصلي. لا نتحكم في محتوى تلك الصفحات أو في طريقة معالجتها لبياناتك.</p>
        <h2>التواصل</h2>
        <p>إذا أرسلت إلينا إعلان وظيفة، نستخدم البيانات التي أرسلتها لنشر الإعلان فقط.</p>
      </div>
      <aside class="aside">
        <div class="panel google-anno-skip">
          <h2>ملاحظة</h2>
          <p>هذه الصفحة توضح سياسة الموقع الحالية، ويتم تحديثها عند إضافة خدمات جديدة.</p>
        </div>
      </aside>
    </div>
  </div>
</main>`;
fs.writeFileSync(
  path.join(OUT, 'privacy.html'),
  page({ title: `سياسة الخصوصية | ${site.brand.nameAr}`, desc: 'سياسة الخصوصية وملفات تعريف الارتباط.', body: privacyBody, canonical: site.baseUrl + '/privacy.html' })
);

// ---------- الشروط وإخلاء المسؤولية ----------
{
  const url = `${site.baseUrl}/terms.html`;
  const body = `<main>
<section class="job-hero"><div class="container"><div class="breadcrumb"><a href="index.html">الرئيسية</a> / الشروط وإخلاء المسؤولية</div><h1>الشروط وإخلاء المسؤولية</h1></div></section>
<div class="container"><div class="panel prose" style="margin-top:20px">
<h2>طبيعة الخدمة</h2><p>${esc(site.brand.nameAr)} دليل يجمع روابط إعلانات الوظائف من صفحات التوظيف العامة للشركات وجهات التوظيف، ومنها وكالات توظيف تنشر إعلاناتها عبر أنظمة التوظيف نفسها، وينقلك إلى الإعلان الأصلي للتقديم. نحن لسنا صاحب عمل ولا وكالة توظيف ولا طرفًا في أي عقد عمل، ولا نستقبل سيرًا ذاتية ولا طلبات توظيف.</p>
<h2>دقة الإعلانات</h2><p>نعرض بيانات الإعلان كما تنشرها الجهة الأصلية: المسمى والمدينة ونوع الدوام والوصف وتاريخ النشر. قد تتغير تفاصيل الإعلان أو يُغلق في أي وقت دون علمنا، والمرجع النهائي هو صفحة الإعلان الأصلي لدى صاحب العمل أو جهة التوظيف. لا نضمن استمرار أي إعلان ولا نتعهد بنتيجة أي تقديم.</p>
<h2>إخلاء المسؤولية</h2><p>الرواتب والبدلات والشروط الواردة في الإعلانات مسؤولية الجهة المعلنة وحدها. محتوى المقالات والأدلة للاسترشاد العام ولا يعد استشارة قانونية أو مهنية، ومصادره مذكورة في أسفل كل مقال مع تاريخ المراجعة.</p>
<h2>تحذير من الاحتيال</h2><p>لا تدفع أي مبلغ مقابل التقديم أو المقابلة أو التأشيرة أو «ضمان الوظيفة»، ولا ترسل بيانات جواز السفر أو الحساب البنكي قبل التحقق من الجهة. الجهة الجادة لا تطلب رسومًا من المتقدم.</p>
<h2>الإبلاغ عن إعلان مريب</h2><p>إذا وجدت إعلانًا يطلب رسومًا أو يبدو احتياليًا أو ينتحل اسم شركة، فراسلنا من صفحة <a href="contact.html">تواصل معنا</a> مع رابط الإعلان، وسنراجعه ونحذفه عند التحقق. وللشركات طلب تصحيح أو إزالة إعلاناتها من الصفحة نفسها.</p>
<h2>حقوق المحتوى</h2><p>نصوص الإعلانات ملك لأصحابها وتُعرض بغرض الإحالة إلى الإعلان الأصلي. المقالات والأدلة من إعداد فريق الموقع ومبنية على مصادر مذكورة فيها.</p>
</div></div></main>`;
  fs.writeFileSync(path.join(OUT, 'terms.html'), page({ title: `الشروط وإخلاء المسؤولية | ${site.brand.nameAr}`, desc: 'شروط استخدام الموقع وإخلاء المسؤولية: دقة إعلانات الوظائف ومصادرها، وتحذير من الاحتيال وطريقة الإبلاغ عن إعلان مريب.', body, canonical: url, jsonld: [{ '@context': 'https://schema.org', '@type': 'WebPage', name: 'الشروط وإخلاء المسؤولية', url, inLanguage: 'ar' }] }));
  extraSitemapPages.push([url, TODAY]);
}

// ---------- 404 ----------
fs.writeFileSync(
  path.join(OUT, '404.html'),
  page({
    title: `الصفحة غير موجودة | ${site.brand.nameAr}`,
    desc: 'الصفحة غير موجودة.',
    body: `<main><div class="container" style="padding:80px 20px;text-align:center"><h1>الصفحة غير موجودة</h1><p style="color:var(--muted)">ربما تغيّر الرابط أو أُغلقت الوظيفة.</p><a class="btn" href="/index.html">العودة للرئيسية</a></div></main>`,
    noindex: true,
  })
);

// ---------- ملفات مساعدة ----------
{ const slugs = new Set(CATS.map((c) => c.id));
  for (const j of jobs) if (!slugs.has(j.category)) throw new Error('unknown category ' + j.category);
  fs.writeFileSync(path.join(OUT, 'categories.json'), JSON.stringify(CATS.map((c) => ({ slug: c.id, label: c.ar, url: `${site.baseUrl}/category/${c.id}.html`, jobs: jobs.filter((j) => j.category === c.id).length })), null, 1)); }
fs.copyFileSync(path.join(ROOT, 'src', 'styles.css'), path.join(OUT, 'styles.css'));
fs.copyFileSync(path.join(ROOT, 'src', 'app.js'), path.join(OUT, 'app.js'));
fs.copyFileSync(path.join(ROOT, 'src', 'cv.js'), path.join(OUT, 'cv.js'));
fs.copyFileSync(path.join(ROOT, 'src', 'favicon.ico'), path.join(OUT, 'favicon.ico'));
fs.copyFileSync(path.join(ROOT, 'src', 'og-image.png'), path.join(OUT, 'og-image.png'));
fs.copyFileSync(path.join(ROOT, 'src', '_headers'), path.join(OUT, '_headers'));
fs.writeFileSync(
  path.join(OUT, 'favicon.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#0e7c66"/><g fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="11" y="17" width="26" height="20" rx="3"/><path d="M19 17v-3a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3"/><path d="M11 26h26"/></g></svg>`
);
fs.writeFileSync(path.join(OUT, 'ads.txt'), 'google.com, pub-1982414703735990, DIRECT, f08c47fec0942fa0\n');
fs.writeFileSync(path.join(OUT, 'e4a9f2c8b1d047e6a3c58f12d9e7b401.txt'), 'e4a9f2c8b1d047e6a3c58f12d9e7b401\n');
fs.writeFileSync(path.join(OUT, 'manifest.json'), JSON.stringify({
  name: site.brand.nameAr,
  short_name: 'وظائف الخليج',
  description: site.brand.tagline,
  start_url: '/',
  display: 'standalone',
  dir: 'rtl',
  lang: 'ar',
  background_color: '#f7fafb',
  theme_color: '#0e7c66',
  icons: [
    { src: '/og-image.png', sizes: '1200x630', type: 'image/png' },
    { src: '/favicon.ico', sizes: 'any', type: 'image/x-icon' }
  ]
}, null, 2));
fs.writeFileSync(path.join(OUT, 'sw.js'), `const C='gj-v1';self.addEventListener('install',e=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const cl=r.clone();caches.open(C).then(c=>c.put(e.request,cl));}return r;}).catch(()=>caches.match(e.request)));});`);
fs.writeFileSync(path.join(OUT, 'google6238420309e24f36.html'), 'google-site-verification: google6238420309e24f36.html');
fs.writeFileSync(
  path.join(OUT, 'robots.txt'),
  `User-Agent: *\nAllow: /\n\nSitemap: ${site.baseUrl}/sitemap.xml\n`
);
fs.writeFileSync(
  path.join(OUT, 'llms.txt'),
  `# وظائف معلوماتي | Gulf Jobs (jobs.maelumatii.com)
> محرك وظائف خليجي يجمع ${jobs.length} وظيفة حية ومحققة من أنظمة التوظيف الرسمية للشركات (Greenhouse, Lever, Workable, Ashby وغيرها) بدون وسطاء أو سمسرة، محدثة يوميًا.

## صفحات الدول والتخصصات الرئيسية
- الرئيسية (كل وظائف الخليج): ${site.baseUrl}/
- وظائف السعودية: ${site.baseUrl}/saudi
- وظائف الإمارات: ${site.baseUrl}/uae
- وظائف قطر: ${site.baseUrl}/qatar
- وظائف الكويت: ${site.baseUrl}/kuwait
- وظائف البحرين: ${site.baseUrl}/bahrain
- وظائف عُمان: ${site.baseUrl}/oman
- وظائف حديثي التخرج: ${site.baseUrl}/fresh-graduates/
- وظائف عن بعد: ${site.baseUrl}/remote/
- أكثر الشركات توظيفًا هذا الأسبوع: ${site.baseUrl}/hiring/this-week

## التغذية البرمجية والشفافية
- خلاصة RSS: ${site.baseUrl}/feed.xml
- بيانات JSON: ${site.baseUrl}/jobs.json
- خريطة الموقع: ${site.baseUrl}/sitemap.xml
`
);
const urlset = (items) => `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items.map(([u, m]) => `  <url><loc>${u}</loc>${m ? `<lastmod>${m}</lastmod>` : ''}</url>`).join('\n')}\n</urlset>\n`;

fs.mkdirSync(path.join(OUT, 'company'), { recursive: true });
const coJobs = new Map();
for (const j of jobs) { if (!COMP_SLUG.has(j.company)) continue; if (!coJobs.has(j.company)) coJobs.set(j.company, []); coJobs.get(j.company).push(j); }
const coByCountry = new Map();
for (const [rc, rl] of coJobs) { for (const ctry of new Set(rl.map((j) => j.country))) { if (!coByCountry.has(ctry)) coByCountry.set(ctry, []); coByCountry.get(ctry).push(rc); } }
for (const arr of coByCountry.values()) arr.sort();
for (const [c, sl] of COMP_SLUG) {
  const list = jobs.filter((j) => j.company === c);
  const url = `${site.baseUrl}/company/${sl}.html`;
  const thinCo = list.length < 3;
  if (!thinCo) landingUrls.push(url);
  const cities = [...new Set(list.map((j) => cityClean(j.city)).filter(Boolean))].slice(0, 4).join('، ');
  const coCountry = (() => { const m = new Map(); for (const j of list) m.set(j.country, (m.get(j.country) || 0) + 1); return [...m].sort((a, b) => b[1] - a[1])[0]?.[0] || ''; })();
  const ring = coByCountry.get(coCountry) || [];
  const related = [];
  if (ring.length > 1) { const idx = ring.indexOf(c); for (let k = 1; k <= Math.min(8, ring.length - 1); k++) related.push(ring[(idx + k) % ring.length]); }
  const relPanel = related.length ? `<div class="panel google-anno-skip"><h2>شركات أخرى توظّف${coCountry ? ` في ${esc(coCountry)}` : ''}</h2><p class="hub-links">${related.map((rc) => `<a href="../company/${COMP_SLUG.get(rc)}.html">وظائف ${esc(coName(rc))}</a>`).join(' · ')}</p></div>` : '';
  const artSlug = CO_ARTICLE.get(c);
  const artPanel = artSlug ? `<div class="panel google-anno-skip"><h2>كيف تقدم</h2><p>خطوات التقديم على وظائف ${esc(coName(c))} والوصول إلى البوابة الرسمية: <a href="../articles/${artSlug}.html">دليل التقديم على وظائف ${esc(coName(c))}</a></p></div>` : '';
  landingPage({
    file: `company/${sl}.html`, noindex: thinCo, extraHtml: (thinCo ? '' : hubSnapshot(list, { co: true })) + artPanel + relPanel,
    h1: `وظائف ${coName(c)}`,
    title: `وظائف ${coName(c)}: ${list.length} وظيفة مفتوحة | ${site.brand.nameAr}`,
    desc: `${list.length} وظيفة لدى ${coName(c)} في ${cities}، ${isAgencyName(c) ? 'منقولة من صفحة وكالة التوظيف' : 'منقولة من صفحة التوظيف الرسمية للشركة'} مع رابط التقديم الأصلي.`,
    list,
    intro: `الوظائف المعلنة حاليًا لدى ${coName(c)} في ${cities}، كما وردت في ${isAgencyName(c) ? 'صفحة وكالة التوظيف' : 'صفحة التوظيف الرسمية للشركة'}. كل وظيفة تنقلك إلى الإعلان الأصلي للتقديم.`,
    extraLinks: `${countryLinks}<br>${catLinks}`,
    crumbName: `وظائف ${coName(c)}`,
    crumbUrl: url,
  });
}

// ---- أكثر الشركات توظيفًا هذا الأسبوع (تُبنى تلقائيًا من العدادات الحية في كل تحديث) ----
fs.mkdirSync(path.join(OUT, 'hiring'), { recursive: true });
{
  const wk = jobs.filter((j) => j.posted && (Date.now() - new Date(j.posted + 'T00:00:00Z').getTime()) / 864e5 <= 7);
  const rows = new Map();
  for (const j of jobs) { const r = rows.get(j.company) || { c: j.company, all: 0, wk: 0, cities: {}, cats: {}, ctry: {} }; r.all++; if (wk.includes(j)) r.wk++; if (j.city) r.cities[j.city] = (r.cities[j.city] || 0) + 1; r.cats[j.category] = (r.cats[j.category] || 0) + 1; r.ctry[j.country] = (r.ctry[j.country] || 0) + 1; rows.set(j.company, r); }
  const top1 = (o) => Object.entries(o).sort((a, b) => b[1] - a[1])[0]?.[0];
  const ranked = [...rows.values()].filter((r) => r.wk > 0).sort((a, b) => b.wk - a.wk || b.all - a.all).slice(0, 25);
  const url = `${site.baseUrl}/hiring/this-week.html`;
  const chartData = JSON.stringify(ranked.slice(0, 8).map((r) => ({ c: r.c, wk: r.wk, all: r.all, loc: top1(r.ctry) || '' })));
  const tr = ranked.map((r, i) => `<tr><td>${i + 1}</td><td>${COMP_SLUG.has(r.c) ? `<a href="../company/${COMP_SLUG.get(r.c)}.html">${esc(r.c)}</a>` : esc(r.c)}</td><td>${r.wk}</td><td>${r.all}</td><td>${esc(top1(r.ctry) || '')}${top1(r.cities) ? '، ' + esc(top1(r.cities)) : ''}</td><td><a href="../category/${top1(r.cats)}.html">${esc(catName(top1(r.cats)))}</a></td></tr>`).join('');
  const body = `<main><section class="job-hero"><div class="container"><div class="breadcrumb"><a href="../index.html">الرئيسية</a> / أكثر الشركات توظيفًا</div><h1>أكثر الشركات توظيفًا في الخليج هذا الأسبوع</h1><div class="job-hero__meta"><span>${wk.length} وظيفة جديدة خلال 7 أيام</span><span>·</span><span>آخر تحديث ${TODAY}</span></div></div></section>
<div class="container"><div class="panel google-anno-skip" style="margin-top:20px"><p>الترتيب محسوب تلقائيًا من الوظائف المنشورة خلال آخر 7 أيام على صفحات التوظيف الرسمية للشركات التي نتابعها، ويتجدد مع كل تحديث للموقع. هو عدّ لإعلاناتنا فقط وليس إحصاءً رسميًا لسوق العمل، وتاريخ كل إعلان هو تاريخ نشره في مصدره.</p><p style="margin-top:12px"><button type="button" id="dlInfog" style="background:#0e7c66;color:#fff;border:0;border-radius:10px;padding:10px 18px;font:inherit;font-weight:700;cursor:pointer">⬇ تحميل إنفوجرافيك أكثر الشركات توظيفاً (صورة)</button></p></div>
<div class="panel google-anno-skip"><div style="overflow-x:auto"><table class="data-table" style="width:100%;border-collapse:collapse"><thead><tr><th>#</th><th>الشركة</th><th>وظائف الأسبوع</th><th>إجمالي المفتوح</th><th>أكثر مكان</th><th>أكثر مجال</th></tr></thead><tbody>${tr}</tbody></table></div></div>
<div class="panel google-anno-skip"><h2>تصفح حسب</h2><p><a href="../remote/index.html">وظائف عن بعد من المنزل</a> · <a href="../fresh-graduates/index.html">وظائف حديثي التخرج</a><br>${countryLinks}<br>${catLinks}</p></div>
<div class="panel google-anno-skip"><p>بعض الشركات في هذه القائمة تستقبل باحثين عن عمل في مقرها دون موعد مسبق. إذا كان الإعلان يذكر مقابلة مباشرة، فهذا الدليل يشرح ما تحتاجه قبل الذهاب: <a href="/walk-in/">المقابلات المباشرة في الإمارات</a></p></div></div>
<script>
document.getElementById('dlInfog').addEventListener('click',function(){
  var data=${chartData};
  if(!data.length)return;
  var c=document.createElement('canvas');c.width=1080;c.height=720;
  var x=c.getContext('2d');
  var g=x.createLinearGradient(0,0,1080,720);g.addColorStop(0,'#062620');g.addColorStop(1,'#0c3b31');
  x.fillStyle=g;x.fillRect(0,0,1080,720);
  x.strokeStyle='rgba(255,255,255,0.16)';x.lineWidth=3;x.strokeRect(24,24,1032,672);
  x.fillStyle='#ffffff';x.font='bold 34px system-ui,sans-serif';x.textAlign='center';
  x.fillText('أكثر الشركات توظيفًا في الخليج هذا الأسبوع',540,86);
  x.fillStyle='#94d8c7';x.font='20px system-ui,sans-serif';
  x.fillText('وظائف موثقة من صفحات الشركات الرسمية | تحديث ${TODAY}',540,124);
  var mx=Math.max.apply(null,data.map(function(d){return d.wk;}))||1;
  data.forEach(function(d,i){
    var y=168+i*60,bw=Math.max(60,Math.round((d.wk/mx)*470));
    x.fillStyle='#ffffff';x.font='bold 21px system-ui,sans-serif';x.textAlign='left';
    x.fillText((i+1)+'. '+d.c,62,y+28);
    x.fillStyle='rgba(255,255,255,0.12)';x.fillRect(390,y+4,480,32);
    x.fillStyle='#10b981';x.fillRect(390,y+4,bw,32);
    x.fillStyle='#ffffff';x.font='bold 19px system-ui,sans-serif';x.textAlign='left';
    x.fillText(d.wk+' هذا الأسبوع ('+d.all+' مفتوحة)',884,y+27);
  });
  x.fillStyle='#94d8c7';x.font='bold 22px system-ui,sans-serif';x.textAlign='center';
  x.fillText('jobs.maelumatii.com',540,672);
  var a=document.createElement('a');a.download='top-hiring-gulf-jobs.png';a.href=c.toDataURL('image/png');a.click();
});
</script></main>`;
  fs.writeFileSync(path.join(OUT, 'hiring/this-week.html'), page({ title: `أكثر الشركات توظيفًا في الخليج هذا الأسبوع | ${site.brand.nameAr}`, desc: `ترتيب أكثر ${ranked.length} شركة نشرت وظائف في الخليج خلال آخر 7 أيام، من ${wk.length} وظيفة جديدة على صفحات التوظيف الرسمية.`, body, rel: '../', canonical: url, jsonld: { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'الرئيسية', item: site.baseUrl + '/' }, { '@type': 'ListItem', position: 2, name: 'أكثر الشركات توظيفًا', item: url }] } }));
  // The hiring page is a landing page like the city hubs: list it in the sitemap under its
  // clean URL (the .html form 308-redirects here) so Google discovers it without a quota request.
  extraSitemapPages.push([`${site.baseUrl}/hiring/this-week`, TODAY]);
  landingUrls.push(url);
}


// ---- صفحات المقابلات المباشرة (walk-in): دليل عربي وإنجليزي، ونسخة دبي مع وحدة أحداث ----
{
  const WALKIN = fs.existsSync(path.join(DATA, 'walk-ins.json')) ? JSON.parse(fs.readFileSync(path.join(DATA, 'walk-ins.json'), 'utf8')) : { events: [] };
  const eventsFor = (slug) => (WALKIN.events || []).filter((e) => e && (!e.city || e.city === slug));
  const render = (c, rel, canonical, events, city) => {
    const isEn = canonical.includes('/en/walk-in');
    const arHref = isEn ? canonical.replace('/en/walk-in', '/walk-in') : canonical;
    const enHref = isEn ? canonical : canonical.replace('/walk-in', '/en/walk-in');
    const alternates = [{ hreflang: 'ar', href: arHref }, { hreflang: 'en', href: enHref }, { hreflang: 'x-default', href: arHref }];
    const cc = city ? { ...c, ...city } : c;
    const sections = city ? [...city.sections, ...c.sections] : c.sections;
    const body = `<main><section class="job-hero"><div class="container"><div class="breadcrumb"><a href="${rel}index.html">${c.lang === 'ar' ? 'الرئيسية' : 'Home'}</a> / ${c.lang === 'ar' ? 'المقابلات المباشرة' : 'Walk-in interviews'}</div><h1>${esc(cc.h1)}</h1><div class="job-hero__meta"><span>${esc(c.notListingsNote)}</span><span>·</span><span>${esc(c.updatedLabel)} ${TODAY}</span></div></div></section>
<div class="container">${eventsBlock(events, c.lang)}<div class="panel google-anno-skip" style="margin-top:20px"><p>${esc(cc.lede)}</p></div>${sections.map((x) => `<div class="panel google-anno-skip"><h2>${esc(x.h2)}</h2>${x.html.replace(/\{base\}/g, site.baseUrl)}</div>`).join('')}<div class="panel google-anno-skip"><h2>${c.lang === 'ar' ? 'المصادر' : 'Sources'}</h2><ul>${c.sources.map(([t, u]) => `<li><a href="${u}" rel="nofollow noopener">${esc(t)}</a></li>`).join('')}</ul></div></div></main>`;
    return page({ title: `${cc.title} | ${site.brand.nameAr}`, desc: cc.desc, body, rel, canonical, lang: c.lang, alternates, jsonld: { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: c.lang === 'ar' ? 'الرئيسية' : 'Home', item: site.baseUrl + '/' }, { '@type': 'ListItem', position: 2, name: cc.h1, item: canonical }] } });
  };
  fs.mkdirSync(path.join(OUT, 'walk-in'), { recursive: true });
  fs.mkdirSync(path.join(OUT, 'en', 'walk-in'), { recursive: true });
  fs.writeFileSync(path.join(OUT, 'walk-in', 'index.html'), render(AR_WALKIN, '../', `${site.baseUrl}/walk-in/`, WALKIN.events || []));
  fs.writeFileSync(path.join(OUT, 'walk-in', 'dubai.html'), render(AR_WALKIN, '../', `${site.baseUrl}/walk-in/dubai`, eventsFor('dubai'), AR_CITY.dubai));
  fs.writeFileSync(path.join(OUT, 'en', 'walk-in', 'index.html'), render(EN_WALKIN, '../../', `${site.baseUrl}/en/walk-in/`, WALKIN.events || []));
  fs.writeFileSync(path.join(OUT, 'en', 'walk-in', 'dubai.html'), render(EN_WALKIN, '../../', `${site.baseUrl}/en/walk-in/dubai`, eventsFor('dubai'), EN_CITY.dubai));
  // sitemap must carry the URL that answers 200: the hubs are directory indexes, so list them with the
// trailing slash. The unslashed form 308s to it, and a sitemap entry that redirects wastes the entry.
extraSitemapPages.push([`${site.baseUrl}/walk-in/`, TODAY], [`${site.baseUrl}/walk-in/dubai`, TODAY], [`${site.baseUrl}/en/walk-in/`, TODAY], [`${site.baseUrl}/en/walk-in/dubai`, TODAY]);
}

fs.mkdirSync(path.join(OUT, 'city'), { recursive: true });
fs.mkdirSync(path.join(OUT, 'hub'), { recursive: true });
for (const [city, sl] of CITY_SLUG) {
  const list = jobs.filter((j) => j.city === city);
  const url = `${site.baseUrl}/city/${sl}.html`;
  landingUrls.push(url);
  const ctry = list[0].country;
  landingPage({
    file: `city/${sl}.html`, extraHtml: hubSnapshot(list, { city: true }),
    h1: `وظائف ${city}`,
    title: `وظائف ${city} اليوم: ${list.length} وظيفة | ${site.brand.nameAr}`,
    desc: `${list.length} وظيفة في ${city}، ${ctry}، من ${new Set(list.map((j) => j.company)).size} شركة، منقولة من صفحات التوظيف الرسمية مع رابط التقديم الأصلي.`,
    list, cid: undefined, cc: ctry,
    intro: `الوظائف المعلنة حاليًا في ${city} (${ctry}) من صفحات التوظيف الرسمية للشركات. كل وظيفة تنقلك إلى الإعلان الأصلي للتقديم.`,
    extraLinks: sl === 'dubai'
      ? `${countryLinks}<br>${catLinks}<br><a href="/walk-in/dubai">المقابلات المباشرة في دبي: كيف تعمل وماذا تأخذ معك</a>`
      : `${countryLinks}<br>${catLinks}`,
    crumbName: `وظائف ${city}`, crumbUrl: url,
  });
}
for (const [k, sl] of COMBO) {
  const [c, cat] = k.split('|');
  const list = jobs.filter((j) => j.country === c && j.category === cat);
  const url = `${site.baseUrl}/hub/${sl}.html`;
  landingUrls.push(url);
  landingPage({
    file: `hub/${sl}.html`, cid: cat, cc: c, extraHtml: hubSnapshot(list, { cat: true }),
    h1: `وظائف ${catName(cat)} في ${c}`,
    title: `وظائف ${catName(cat)} في ${c}: ${list.length} وظيفة | ${site.brand.nameAr}`,
    desc: `${list.length} وظيفة في مجال ${catName(cat)} داخل ${c} من ${new Set(list.map((j) => j.company)).size} شركة، مع رابط التقديم الأصلي ونصائح التقديم.`,
    list,
    intro: `وظائف مجال ${catName(cat)} المعلنة حاليًا في ${c}، مجمّعة من صفحات التوظيف الرسمية للشركات.`,
    extraLinks: `${countryLinks}<br>${catLinks}`,
    crumbName: `${catName(cat)} في ${c}`, crumbUrl: url,
  });
}
const enStamp = (d) => new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Cairo', day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false }).format(d);
const ingestStampEn = ingestRunAt ? enStamp(new Date(ingestRunAt)) : 'not recorded';
// English provenance block for /en/uae/: the same facts the Arabic hub states, in English, computed from the same list.
const enProvenance = `<div class="panel google-anno-skip"><h2>Where these jobs come from</h2>
<p>Every opening on this page is published by the employer on its own careers page — read from applicant tracking systems such as <span dir="ltr">Greenhouse, Workable, Lever, Ashby, SmartRecruiters, Recruitee, Oracle, Teamtailor and Zoho Recruit</span>, and from public careers pages.</p>
<ol style="padding-inline-start:22px;line-height:1.9">
<li>The employer publishes the ad on its own site.</li>
<li>We read that page every hour and copy the ad text as it is.</li>
<li>We re-check that the ad is still open. An ad that disappears from the employer's page leaves this list at the next rebuild, and nothing stays listed longer than 90 days.</li>
<li>The page is rebuilt every hour, so an ad published this morning is usually here within the hour.</li>
</ol>
<p>We do not receive applications and there is no account: every card links to the employer's page, where you apply.</p>
<p><b>What the update stamp means.</b> This page was built on ${enStamp(new Date())}. The last actual read of employer pages was ${ingestStampEn}${ingestAgeH !== null ? ` — ${Math.round(ingestAgeH)} hours before this build` : ''}. An ad published after that read appears at the next rebuild, and an ad closed since then may still be listed until then.</p>
<p class="muted-note">Every number on this page is counted from the ads listed here at build time. Nothing is estimated. <a href="${site.baseUrl}/country/uae.html" lang="ar" dir="rtl">القائمة بالعربية</a></p></div>`;
landingUrls.push(...buildUaeEnglish({ uae: UAE_EN, page, esc, site, OUT, CITY_EN, TODAY, addDays, hueOf, initials, perPage: PAGE_SIZE, provenance: enProvenance }));
const pageUrls = [[site.baseUrl + '/', TODAY], [site.baseUrl + '/privacy.html', TODAY], ...landingUrls.map((u) => [u, TODAY]), ...extraSitemapPages];
fs.writeFileSync(path.join(OUT, 'sitemap-pages.xml'), urlset(pageUrls));
const JOBS_PER_MAP = 1000;
{ // قائمة الأسطر التي تنتظر الترجمة (للمرشحين للفهرسة)
  const todo = new Set();
  const NON_LATIN = (j) => { const t = (j.paragraphs || []).join(' '); const cy = (t.match(/[\u0400-\u04FF]/g) || []).length; const la = (t.match(/[A-Za-z]/g) || []).length; return cy > 0 && cy / ((cy + la) || 1) > 0.2; };
  // كل إعلان إنجليزي، الأحدث أولًا: أسطر المهام والمتطلبات، وإن لم توجد فالمقتطفات التي تعرضها الصفحة.
  for (const j of [...jobs].sort((a, b) => String(b.posted || '').localeCompare(String(a.posted || '')))) {
    if (j.lang !== 'en' || NON_LATIN(j)) continue;
    const ls = [...keyDuties(j), ...keyReqs(j)];
    for (const l of ls) if (!trLine(l)) todo.add(l);
    if (!ls.length) for (const l of fbLines(j)) if (!fbLine(l)) todo.add(l);
  }
  fs.writeFileSync(path.join(DATA, 'translate-todo.json'), JSON.stringify([...todo], null, 1));
  // The four numbers (waiting, translated, dropped, arrived), measured here because this is the only
  // moment the previous committed backlog and this build exist side by side. A measurement must never
  // be able to break the build or the deploy.
  try { recordArabicMovement(); } catch (e) { console.log(`::warning title=arabic movement not measured::${e.message}`); }
}
const sitemapJobs = jobs.filter((j) => !j.lowValue).sort((a, b) => String(b.posted || '').localeCompare(String(a.posted || '')));
const jobMaps = [];
for (let i = 0; i * JOBS_PER_MAP < sitemapJobs.length; i++) {
  const name = `sitemap-jobs-${i + 1}.xml`;
  jobMaps.push(name);
  fs.writeFileSync(path.join(OUT, name), urlset(sitemapJobs.slice(i * JOBS_PER_MAP, (i + 1) * JOBS_PER_MAP).map((j) => [`${site.baseUrl}/jobs/${j.id}`, j.posted || TODAY])));
}
const maps = ['sitemap-pages.xml', ...jobMaps];
fs.writeFileSync(
  path.join(OUT, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${maps.map((m) => `  <sitemap><loc>${site.baseUrl}/${m}</loc><lastmod>${TODAY}</lastmod></sitemap>`).join('\n')}\n</sitemapindex>\n`
);
{
  const xEsc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const latest50 = [...jobs].sort((a, b) => String(b.posted || '').localeCompare(String(a.posted || ''))).slice(0, 50);
  const rss = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n<channel>\n<title>${xEsc(site.brand.nameAr)} — أحدث وظائف الخليج اليوم</title>\n<link>${site.baseUrl}/</link>\n<atom:link href="${site.baseUrl}/feed.xml" rel="self" type="application/rss+xml"/>\n<description>أحدث الوظائف الشاغرة في السعودية والإمارات والكويت وقطر والبحرين وعُمان والعمل عن بعد، منقولة من صفحات التوظيف الرسمية.</description>\n<language>ar</language>\n<lastBuildDate>${new Date().toUTCString()}</lastBuildDate>\n${latest50.map((j) => {
    const lnk = `${site.baseUrl}/jobs/${j.id}`;
    const ttl = `${j.titleAr || j.title} — ${j.company} (${j.city || j.country})`;
    const pd = j.posted ? new Date(j.posted + 'T09:00:00Z').toUTCString() : new Date().toUTCString();
    return `<item><title>${xEsc(ttl)}</title><link>${lnk}</link><guid isPermaLink="true">${lnk}</guid><pubDate>${pd}</pubDate><description>${xEsc(j.summary || '')}</description></item>`;
  }).join('\n')}\n</channel>\n</rss>\n`;
  fs.writeFileSync(path.join(OUT, 'feed.xml'), rss);
}
fs.writeFileSync(path.join(OUT, '_redirects'), 'https://gulf-jobs.pages.dev/* https://jobs.maelumatii.com/:splat 301!\n'
  // Company pages follow the company's name, so a corrected name leaves a redirect behind.
  + [...COMPANY_RENAMED].map(([was, now]) => [slugify(was), COMP_SLUG.get(now)]).filter(([a, b]) => a && b && a !== b && ![...COMP_SLUG.values()].includes(a))
    .map(([a, b]) => `/company/${a} /company/${b} 301\n/company/${a}.html /company/${b} 301\n`).join(''));

// صفحة الإعلان المستبعد تُحذف من الموقع: لا صفحة يتيمة، ولا شاهد قبر يبقي الرابط حيًّا.
for (const id of OFF_LANG_IDS) fs.rmSync(path.join(OUT, 'jobs', `${id}.html`), { force: true });
console.log(`built ${jobs.length} jobs -> ${OUT} (closed pages: ${tombstoned}, unverified pages: ${uncertainPages})`);
// أرضية الحذف: نقص أكثر من 2% من الصفحات التي كانت معروضة، أو مجموعة إغلاق فارغة بينما كان هناك
// الآلاف، هو عطل لا حالة. نتوقف قبل النشر، ونطبع عيّنات والمدخل الذي أنتجها. العلم الصريح
// --allow-large-deletion يمرّر حذفًا كبيرًا مقصودًا، ولا بد من كتابته.
{
  const after = (() => { try { return new Set(fs.readdirSync(path.join(OUT, 'jobs')).filter((f) => f.endsWith('.html'))); } catch { return new Set(); } })();
  const missing = pagesBefore.filter((f) => !after.has(f));
  const closedItems = Object.keys(closedState.items || {}).length;
  const share = pagesBefore.length ? missing.length / pagesBefore.length : 0;
  const emptyClosedSet = closedItems === 0 && pagesBefore.length > 1000;
  if ((missing.length > 5 && share > 0.02) || emptyClosedSet) {
    console.log(`::warning title=Large page deletion::${missing.length} of ${pagesBefore.length} job pages (${(share * 100).toFixed(1)}%) are not in this build; closed-jobs.json holds ${closedItems} items`);
    for (const f of missing.slice(0, 5)) console.log(`  would remove: docs/jobs/${f}`);
    console.log(`  input: ${CLOSED_STATE_FILE} (${closedItems} items), data/jobs.json (${jobs.length} jobs)`);
    if (!process.argv.includes('--allow-large-deletion')) {
      console.log('REFUSING TO PUBLISH: this looks like a broken input, not a closed batch. Re-run with --allow-large-deletion if the deletion is intended.');
      process.exit(1);
    }
    console.log('continuing: --allow-large-deletion was given');
  }
}

// ---------- روابط نظيفة: Cloudflare Pages يحوّل x.html إلى /x بـ308، فنجعل canonical والـsitemap والروابط تشير للنسخة النظيفة ----------
{
  const clean = (u) => u.replace(/\/index\.html(?=$|[?#"'<])/g, '/').replace(/\.html(?=$|[?#"'<])/g, '');
  const base = site.baseUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const absRe = new RegExp(base + '/[^"\'<\\s)]*', 'g');
  const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
  for (const f of walk(OUT)) {
    if (!/\.(html|xml)$/.test(f) || /google6238/.test(f) || path.basename(f) === '404.html') continue;
    let t = fs.readFileSync(f, 'utf8');
    const o = t;
    t = t.replace(absRe, (m) => clean(m));
    if (f.endsWith('.html')) t = t.replace(/href="((?!https?:|mailto:|tel:|#)[^"]*?)"/g, (m, h) => (/\.html(?:$|[?#])/.test(h) ? 'href="' + h.replace(/(^|\/)index\.html(?=$|[?#])/, '$1').replace(/\.html(?=$|[?#])/, '').replace(/^(?=$|[?#])/, './') + '"' : m));
    if (t !== o) fs.writeFileSync(f, t);
  }
}

// Main، 1 يناير 2027: مسار منشور لا يوجد إلا حين يعمل الـcron ليس مسارًا منشورًا. digest.mjs كان يعمل
// في مهمة التحديث وحدها، فأي دفع آخر ينشر شجرة بلا digest، ويبقى المسار المجرّد يعيش على كائن مخزَّن
// على الحافة. البناء يكتبه الآن أيضًا، فكل نشر يحمل المسارين على الأصل.
try {
  const { execFileSync } = await import('node:child_process');
  execFileSync(process.execPath, ['digest.mjs'], { stdio: 'inherit' });
} catch (e) {
  console.log('digest not written by the build: ' + (e && e.message ? e.message : e));
}
