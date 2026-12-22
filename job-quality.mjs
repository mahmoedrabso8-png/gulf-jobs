// What a job page may claim to Google and to readers. Pure functions, tested in scripts/job-quality.test.mjs.
// Rule for every field: say what the employer's ad says, or leave the field out.

const textOf = (j) => [j.title, ...(j.paragraphs || [])].join('\n');

// ── remote ───────────────────────────────────────────────────────────────────────────────────────────
// Google accepts TELECOMMUTE only for work that is 100% remote and only when the ad says so. The boards'
// own "remote" flag is not enough: OpenAI flags Abu Dhabi roles with three office days a week as remote.
const OFFICE = [
  /hybrid (work(ing)? )?(model|role|position|schedule|setup|working|basis|format)\b|hybrid work(ing)?\b/i,
  /\bon-?site\s*(or|and|\/)\s*(hybrid|virtual)\b|\bhybrid\s*(or|and|\/)\s*on-?site\b/i,
  /\bdays? (a week |per week )?(in|at|from) (the|our) office\b|\bin (the|our) office (at least )?\w+ days?\b/i,
  /\b(work type|work mode|workplace|location|arrangement)\s*[:\-–—]\s*(hybrid|on-?site)\b/i,
  /\bopen to on-?site\b|\bmust (be able to )?work on-?site\b/i,
  /عمل هجين|دوام هجين/,
];
// "Remote or hybrid" is a choice: the job stays listed as remote, but it is not 100% remote work.
const REMOTE_OPTION = /\bremote(ly)?\s*(or|and|\/)\s*hybrid\b|\bhybrid\s*(or|and|\/)\s*remote\b/i;
const REMOTE_SAID = [
  /\b(fully|100%|entirely|completely|permanently)[\s-]+remote(ly)?\b/i,
  /\bremote(ly)?[\s-]+(role|position|job|work|working|opportunity|contract|based|first|only|team|company|basis|environment|setup|freelance|full[\s-]?time|part[\s-]?time)\b/i,
  /\b(work|working|works|based|deliver(ed)?|perform(ed)?) (fully |100% |entirely )?remote(ly)?\b/i,
  /\b(location|work type|work mode|workplace|job type|type|arrangement|work location)\s*[:\-–—|]\s*[^\n]{0,40}\bremote\b/i,
  /\bwork(ing)? from (home|anywhere)\b|\bhome[\s-]based\b|\btelecommut/i,
  /\((?:[^)]*\W)?remote(?:\W[^)]*)?\)|[-–—|,]\s*remote\b/i,
  /عن بُ?عد|من المنزل/,
];
export const officeRequired = (j) => !REMOTE_OPTION.test(textOf(j)) && OFFICE.some((re) => re.test(textOf(j)));
export const saysRemote = (j) => REMOTE_SAID.some((re) => re.test(textOf(j)));
// Boards that list nothing but remote work state it by being there.
const REMOTE_ONLY_BOARD = /^(jcy|rem)-/;
export const fullyRemote = (j) => !!j.remote && !officeRequired(j) && !REMOTE_OPTION.test(textOf(j)) && (saysRemote(j) || REMOTE_ONLY_BOARD.test(j.id));

// ── title ────────────────────────────────────────────────────────────────────────────────────────────
// Google: no codes, places or slogans in title. Only the ends of the title are trimmed, and only when what
// is cut is nothing but a place, a code or a slogan; otherwise the employer's title stays as written.
const PLACE = '(?:United Arab Emirates|UAE|U\\.A\\.E\\.?|Dubai|Abu Dhabi|Sharjah|Ajman|Ras Al[ -]Khaimah|Fujairah|Al Ain|Kingdom of Saudi Arabia|Saudi Arabia|KSA|Saudi|Riyadh|Jeddah|Makkah|Mecca|Madinah|Medina|Dammam|Al Khobar|Khobar|Jubail|NEOM|Qatar|Doha|Kuwait(?: City)?|Bahrain|Manama|Oman|Muscat|GCC|Middle East|MENA|MEA|Gulf)';
const PLACES = `${PLACE}(?:\\s*(?:,|/|&|and|or|-|–)\\s*${PLACE})*`;
const TAIL_PLACE = new RegExp(`\\s*(?:[-–—|,]\\s*${PLACES}|\\(\\s*${PLACES}\\s*\\)|\\[\\s*${PLACES}\\s*\\])\\s*$`, 'i');
const TAIL_CODE = /\s*(?:[-–—|,#]\s*)?(?:\(\s*)?(?:(?:ref|req|job id|id)[\s.:#-]*)?\b(?:\d{5,}|[A-Z]{1,4}-?\d{4,}|(?<=\d{5,}\s*-\s*)[A-Z]{1,3}\d{1,3})\b(?:\s*\))?\s*$/;
const TAIL_GRADE = /(\d{5,})\s*[-–]\s*[A-Z]{1,3}\d{1,3}\s*$/;
const SLOGAN = /^\s*(?:urgent(?:ly)?(?: hiring| required)?|hiring now|we are hiring|now hiring|immediate(?: joiner)?)\s*[:!–—-]+\s*|\s*[-–—|(]?\s*(?:urgent(?:ly)? (?:hiring|required)|apply now|immediate (?:start|joiner))\s*!*\)?\s*$/gi;
export function schemaTitle(title) {
  const raw = String(title || '').replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\uFE0F]/gu, '').replace(/\s+/g, ' ').replace(/ \)/g, ')').trim();
  let t = raw.replace(SLOGAN, '').trim();
  for (let i = 0; i < 4; i++) {
    const next = t.replace(TAIL_GRADE, '$1').replace(TAIL_CODE, '').replace(TAIL_PLACE, '').replace(/[\s\-–—|,:]+$/, '').trim();
    if (next === t) break;
    // Never cut a title down to nothing useful, or leave an open bracket behind.
    if (next.length < 4 || (next.match(/\(/g) || []).length !== (next.match(/\)/g) || []).length) break;
    t = next;
  }
  return t.length >= 4 ? t : raw;
}

// ── place ────────────────────────────────────────────────────────────────────────────────────────────
// A role whose ad is about a property in another country, and never names a Gulf place, was filed under the
// wrong city by its source (Le Vendôme Beirut, listed in Doha). It is withheld, not republished as Gulf work.
const ELSEWHERE = /\b(Beirut|Lebanon|Cairo|Alexandria|Giza|Sharm El[ -]Sheikh|Hurghada|Amman|Aqaba|Casablanca|Rabat|Marrakech|Marrakesh|Tangier|Algiers|Oran|Tunis|Baghdad|Erbil|Istanbul|Ankara|Karachi|Lahore|Islamabad|Mumbai|Bangalore|Bengaluru|Manila|Armenia|Yerevan|Cyprus|Malta)\b/;
const GULF_NAMED = /\b(UAE|U\.A\.E|Emirates|Emirati|Dubai|Abu ?Dhabi|Sharjah|Ajman|Khaimah|Fujairah|Al ?Ain|Saudi|KSA|Kingdom|Riyadh|Jeddah|Makkah|Mecca|Madinah|Medina|Dammam|Khobar|Dhahran|Jubail|Yanbu|NEOM|Qiddiya|Diriyah|Red Sea|Qatar|Qatari|Doha|Lusail|Kuwait|Bahrain|Manama|Oman|Omani|Muscat|GCC|Gulf|Middle East|MENA|KAUST)\b/i;
export function placeConflict(j) {
  if (j.remote) return '';
  const paras = (j.paragraphs || []).join('\n');
  const lead = paras.slice(0, 700);
  const m = ELSEWHERE.exec(lead);
  return m && !GULF_NAMED.test(paras) && !GULF_NAMED.test(j.title || '') ? m[1] : '';
}

// An employer's own system test, published by mistake on its board.
export const testPosting = (j) => /^\s*test (job|requisition|posting|vacancy)\b/i.test(j.title || '') || /^boschqa$/i.test(j.company || '');

// ── category ─────────────────────────────────────────────────────────────────────────────────────────
export function fixCategory(title, category) {
  const t = String(title || '');
  if (/\b(cardiologist|physician|surgeon|dentist|pa?ediatrician|radiologist|an(a)?esthetist|gyna?ecologist|dermatologist|nurse|midwife|pharmacist)\b/i.test(t)) return 'healthcare';
  if (/\b(commis( de \w+)?|chef|sous chef|cook|butcher|waiter|waitress|barista|bartender|housekeep\w*|room attendant|bell ?(boy|man))\b/i.test(t) && !/commission/i.test(t)) return 'hospitality';
  return category;
}

// ── employers ────────────────────────────────────────────────────────────────────────────────────────
// The board's account slug is not a company name. Each entry is the name the employer uses in its own ads.
export const COMPANY_NAMES = {
  Sapitbusinesssysteme: 'SAP', Unitedalsaqergroup: 'United Al Saqer Group', Masterworksco: 'Master Works',
  Ahsproperties: 'AHS Properties', Echeloncareers: 'Echelon', Purestorage: 'Everpure', Jasarapmc: 'Jasara PMC',
  Lenskartcareers: 'Lenskart', Infoprolearning: 'InfoPro Learning', Sanacommerce: 'Sana Commerce',
  Riderlevettbucknall: 'Rider Levett Bucknall', Hecparisinqatar: 'HEC Paris, Doha', Flyingbisons: 'Flying Bisons',
  Intellecthq: 'Intellect', Sentinellabs: 'SentinelOne', infinitepl: 'Infinite pl', hopper: 'Hopper',
  applied: 'Applied Intuition', harvey: 'Harvey', legora: 'Legora', quartermaster: 'Quartermaster',
  division50: 'Division50', horizon3ai: 'Horizon3.ai', easygenerator: 'Easygenerator', Econstruct: 'e.construct',
  invygo: 'Invygo', FeverUp: 'Fever', 'Clear 4': 'CLEAR Engineering Consultants', 'Advansys Esc 1': 'Advansys ESC', Arabicai: 'Arabic.AI', AccorCorpo: 'Accor', 'Talentspoc Llc': 'Talentspoc LLC',
};
// sameAs is the employer's own website. The applicant-tracking page is not, so an employer missing here
// simply has no sameAs. Add a line only for a site you are sure is the employer's.
export const COMPANY_SITES = {
  Accor: 'https://group.accor.com', 'Rotana Hotels': 'https://www.rotana.com', AECOM: 'https://aecom.com',
  'Egis Group': 'https://www.egis-group.com', 'Qiddiya Investment Company': 'https://qiddiya.com',
  'Eram Talent': 'https://eramtalent.com', 'Radisson Hotel Group': 'https://www.radissonhotels.com',
  'Ghobash Group': 'https://www.ghobash.com', 'Delivery Hero': 'https://www.deliveryhero.com', Bybit: 'https://www.bybit.com',
  'Lucid Motors': 'https://lucidmotors.com', Binance: 'https://www.binance.com', 'Etihad Airways': 'https://www.etihad.com',
  SAP: 'https://www.sap.com', Archirodon: 'https://www.archirodon.net', SGS: 'https://www.sgs.com', Tamara: 'https://tamara.co',
  'Scale AI': 'https://scale.com', 'Huda Beauty': 'https://hudabeauty.com', Masdar: 'https://masdar.ae',
  'Rentokil Initial': 'https://www.rentokil-initial.com', OpenAI: 'https://openai.com',
  Careem: 'https://www.careem.com', Deliveroo: 'https://deliveroo.co.uk', Foodics: 'https://www.foodics.com', Salla: 'https://salla.com',
  Databricks: 'https://www.databricks.com', ElevenLabs: 'https://elevenlabs.io', GitLab: 'https://about.gitlab.com',
  SentinelOne: 'https://www.sentinelone.com', Canonical: 'https://canonical.com', Supabase: 'https://supabase.com',
  'Emirates NBD': 'https://www.emiratesnbd.com', 'First Abu Dhabi Bank (FAB)': 'https://www.bankfab.com', 'DP World': 'https://www.dpworld.com',
  'AD Ports Group': 'https://www.adportsgroup.com', 'Chalhoub Group': 'https://www.chalhoubgroup.com', NAFFCO: 'https://www.naffco.com',
  Lenskart: 'https://www.lenskart.com', AbbVie: 'https://www.abbvie.com',
};
