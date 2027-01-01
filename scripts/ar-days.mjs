// صيغة عدد الأيام بالعربية، في مكان واحد يقدر الاختبار يقرأه.
// Main، 1 يناير 2027: «1» و«2» ليسا رقمًا مع اسم في العربية، بل صيغتان: المفرد بلا رقم، والمثنّى.
// 3-10 جمع «أيام»، و11 فأكثر مفرد منصوب «يومًا». أربع حالات، لا استثناء.
export const dayForm = (n) => {
  if (n === 1) return 'يوم';
  if (n === 2) return 'يومين';
  if (n >= 3 && n <= 10) return `${n} أيام`;
  return `${n} يومًا`;
};

export const daysAgo = (iso, now = Date.now()) => {
  if (!iso) return '';
  const d = new Date(iso + 'T00:00:00Z');
  const diff = Math.floor((now - d.getTime()) / 86400000);
  if (diff <= 0) return 'اليوم';
  return 'منذ ' + dayForm(diff);
};
