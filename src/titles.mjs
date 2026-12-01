import { ROLES, DOM, LEVEL, DROP, PHRASES } from '../data/titles.mjs';
const hasAr = (s) => /[\u0600-\u06FF]/.test(s);
export function titleAr(title) {
  if (!title) return { ar: '', ok: false, unk: [] };
  if (hasAr(title)) {
    const ar = title.split(/\s[-–|]\s/).find(hasAr) || title;
    return { ar: ar.trim(), ok: true, unk: [] };
  }
  const seg = title.replace(/\(.*?\)/g, ' ').split(/\s[-–|:]\s|,|\/|\bfor\b|\bat\b|@/i)[0].toLowerCase().replace(/[-_]/g, ' ').replace(/\./g, '').replace(/[^a-z0-9&\s]/g, ' ').replace(/\s+/g, ' ').trim();
  if (PHRASES[seg]) return { ar: PHRASES[seg], ok: true, unk: [] };
  let toks = seg.split(' ').filter(Boolean);
  const levels = [];
  const unk = [];
  let head = [];
  const dom = [];
  // اجمع المجالات بأطول تطابق
  const words = [];
  for (let i = 0; i < toks.length; ) {
    let hit = null;
    for (let n = 3; n >= 1 && !hit; n--) {
      const k = toks.slice(i, i + n).join(' ');
      if (n > 1 && DOM[k] !== undefined) hit = { k, n, t: 'dom' };
      if (n === 1) {
        if (LEVEL[k] !== undefined) hit = { k, n, t: 'lvl' };
        else if (ROLES[k]) hit = { k, n, t: 'role' };
        else if (DOM[k] !== undefined) hit = { k, n, t: 'dom' };
        else if (DROP.has(k) || /^[0-9]+$/.test(k)) hit = { k, n, t: 'drop' };
        else if (/^[a-z]{2,5}$/.test(k) && k === k.toUpperCase()) hit = null;
      }
    }
    if (!hit) { unk.push(toks[i]); i++; continue; }
    words.push(hit); i += hit.n;
  }
  const roles = words.filter((w) => w.t === 'role');
  const lv = words.filter((w) => w.t === 'lvl').map((w) => LEVEL[w.k]).filter(Boolean)[0];
  let r;
  const rolesList = roles.map((w) => w.k);
  // الدور الرئيسي = آخر اسم دور (assistant/associate/lead/head وغيرها تُعامل كأساس إذا لم يوجد غيرها)
  const weak = new Set(['assistant', 'associate', 'lead', 'leader', 'head', 'professional', 'partner', 'contributor']);
  let main = [...roles].reverse().find((w) => !weak.has(w.k)) || roles[roles.length - 1];
  const doms = words.filter((w) => w.t === 'dom').map((w) => DOM[w.k]).filter(Boolean);
  if (!main && !doms.length) return { ar: '', ok: false, unk };
  let parts = [];
  if (main) {
    parts.push(ROLES[main.k]);
    if (rolesList.includes('assistant') && main.k !== 'assistant') parts[0] = 'مساعد ' + parts[0];
    if ((rolesList.includes('lead') || rolesList.includes('leader')) && !['lead', 'leader'].includes(main.k)) parts.push('رئيسي');
    if (rolesList.includes('head') && main.k !== 'head') parts[0] = 'رئيس ' + (main.k === 'manager' || main.k === 'director' ? '' : parts[0] + ' ');
  }
  parts.push(...doms);
  if (lv) parts.push(lv);
  r = parts.join(' ').replace(/\s+/g, ' ').trim();
  const sv = seg.startsWith('vice president') || /\bvp\b/.test(seg);
  if (sv) r = 'نائب الرئيس' + (doms.length ? ' ' + doms.join(' ') : '');
  return { ar: r, ok: unk.length === 0 && !!r, unk };
}
