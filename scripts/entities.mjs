// بيانات الإعلانات تصل مُرمَّزة جزئيًا من صفحات أصحاب العمل:
//   «P&amp;L» تظهر للقارئ «P&amp;L» لأن القالب يهرّب العلامة مرة ثانية،
//   و«&mdash;» تظهر كلمة، و«cr &egrave;che» تصل «cr egrave;che» بعد أن أسقط وسيط الـ&.
// نفكّ الترميز مرة واحدة، في مكان واحد، قبل أن يُخزَّن أو يُترجم أو يُعرض.
// Main، 1 يناير 2027: عيب في المصدر لا في الترجمة، والبحث عنه وجد 194 موضعًا.
export const ENT = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ',
  mdash: '—', ndash: '–', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', hellip: '…',
  bull: '•', middot: '·', deg: '°', laquo: '«', raquo: '»', copy: '©', reg: '®', trade: '™',
  euro: '€', pound: '£', yen: '¥', cent: '¢', frac12: '½', frac14: '¼', frac34: '¾',
  sup2: '²', sup3: '³', times: '×', divide: '÷', plusmn: '±', micro: 'µ',
  egrave: 'è', eacute: 'é', agrave: 'à', ccedil: 'ç', uuml: 'ü', ouml: 'ö', auml: 'ä',
  szlig: 'ß', ntilde: 'ñ', aacute: 'á', iacute: 'í', oacute: 'ó', uacute: 'ú',
  ecirc: 'ê', ocirc: 'ô', icirc: 'î', acirc: 'â', ucirc: 'û', euml: 'ë', iuml: 'ï',
  oslash: 'ø', aring: 'å', aelig: 'æ', thinsp: ' ', ensp: ' ', emsp: ' ',
};

// أسماء لا تكون كلمة إنجليزية أبدًا، فيجوز فكّها ولو سقطت الـ& قبلها.
const AMP_LESS = new Set(['egrave', 'eacute', 'agrave', 'ccedil', 'uuml', 'ouml', 'auml', 'szlig', 'ntilde',
  'aacute', 'iacute', 'oacute', 'uacute', 'ecirc', 'ocirc', 'icirc', 'acirc', 'ucirc', 'euml', 'iuml',
  'oslash', 'aring', 'aelig', 'nbsp', 'mdash', 'ndash', 'lsquo', 'rsquo', 'ldquo', 'rdquo', 'hellip',
  'middot', 'laquo', 'raquo', 'thinsp', 'ensp', 'emsp', 'frac12', 'frac14', 'frac34', 'sup2', 'sup3']);

export function decodeEntities(input) {
  let s = String(input ?? '');
  if (!s) return s;
  s = s
    .replace(/&#(\d{1,7});/g, (m, d) => { try { return String.fromCodePoint(Number(d)); } catch { return m; } })
    .replace(/&#x([0-9a-f]{1,6});/gi, (m, h) => { try { return String.fromCodePoint(parseInt(h, 16)); } catch { return m; } })
    .replace(/&([a-z][a-z0-9]{1,9});/gi, (m, n) => (ENT[n.toLowerCase()] ?? m))
    // والصيغة التي سبق أن أُسقط منها الـ&: «cr egrave;che». هنا الأسماء الآمنة فقط: «times»
    // و«bull» و«copy» كلمات إنجليزية حقيقية، وفكّها بلا & يخرّب نصًا سليمًا («at all times;»).
    .replace(/\b([a-z][a-z0-9]{1,9});/gi, (m, n) => (AMP_LESS.has(n.toLowerCase()) ? ENT[n.toLowerCase()] : m));
  // الحرف المشكول يلتصق بما قبله: «cr èche» تعود «crèche».
  s = s.replace(/([A-Za-z])\s+([\u00C0-\u024F])/g, '$1$2');
  return s;
}

export function decodeJob(j) {
  if (!j || typeof j !== 'object') return j;
  if (typeof j.title === 'string') j.title = decodeEntities(j.title);
  if (typeof j.summary === 'string') j.summary = decodeEntities(j.summary);
  if (Array.isArray(j.paragraphs)) j.paragraphs = j.paragraphs.map(decodeEntities);
  if (Array.isArray(j.requirements)) j.requirements = j.requirements.map(decodeEntities);
  return j;
}
