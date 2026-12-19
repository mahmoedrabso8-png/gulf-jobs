// walkin-supply.mjs — يبني data/walk-ins.json من إعلانات المقابلات المباشرة المنشورة.
//
// 19 Dec 2026 (أحمد): صفحة المقابلات المباشرة كانت دليلًا بلا أحداث، لأننا كنا نقرأ لوحات ATS
// وحدها، وهي لا تحمل هذه الإعلانات. المصدر الذي ينشرها فعلًا هو صفحات إعلانات مؤرخة، ونقرأ منها
// التاريخ والوقت والمكان والوظائف، ونحفظ رابط الإعلان الأصلي حين تذكره الصفحة.
//
// القواعد: لا حدث بلا تاريخ. الحقل الناقص يُكتب ناقصًا ولا يُخمَّن. ونفرّق بين حدث يُحضر بلا موعد
// وحدث يشترط تسجيلًا أو ترشيحًا أولًا، لأن من يسافر بلا موعد إلى حدث من النوع الثاني يُردّ من الباب.
//
// التشغيل: node scripts/walkin-supply.mjs [--days 45]
// المخرجات: data/walk-ins.json
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const OUT = path.join(ROOT, 'data', 'walk-ins.json');
const SITEMAPS = [
  'https://uaefresher.com/uf_walkin-sitemap1.xml',
  'https://uaefresher.com/uf_walkin-sitemap2.xml',
];
const SOURCE_HOST = 'uaefresher.com';
const UA = { 'user-agent': 'maelumatii-jobs/1.0 (+https://jobs.maelumatii.com)' };
const args = process.argv.slice(2);
const DAYS = Number((args[args.indexOf('--days') + 1] || '').trim()) || 45;

const MONTHS = { january: 1, february: 2, march: 3, april: 4, may: 5, june: 6, july: 7, august: 8, september: 9, october: 10, november: 11, december: 12 };
const MON = 'January|February|March|April|May|June|July|August|September|October|November|December';

const decode = (s) => String(s || '')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"')
  .replace(/&#0?39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

function textLines(html) {
  const body = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<\/(p|div|li|h1|h2|h3|tr|td|dd|dt|section|header|footer)>/gi, '\n')
    .replace(/<br\s*\/?>/gi, '\n');
  return decode(body.replace(/<[^>]+>/g, ' '))
    .split('\n').map((x) => x.replace(/\s+/g, ' ').trim()).filter(Boolean);
}

const after = (lines, labels) => {
  for (let i = 0; i < lines.length; i++) {
    if (!labels.includes(lines[i].toLowerCase().replace(/:$/, ''))) continue;
    for (let j = i + 1; j < Math.min(i + 4, lines.length); j++) {
      const v = lines[j];
      if (v && !labels.includes(v.toLowerCase().replace(/:$/, ''))) return v;
    }
  }
  return '';
};

// "17th December – 25th December 2026" / "Saturday, 19th December 2026" / "29 Nov – 27 Dec 2026"
function parseDates(s) {
  const out = [];
  const re1 = new RegExp(`(\\d{1,2})(?:st|nd|rd|th)?\\s+(${MON})\\s+(\\d{4})`, 'gi');
  let m;
  while ((m = re1.exec(s))) out.push(`${m[3]}-${String(MONTHS[m[2].toLowerCase()]).padStart(2, '0')}-${String(m[1]).padStart(2, '0')}`);
  const re2 = new RegExp(`(\\d{1,2})\\s*[–-]\\s*(\\d{1,2})\\s+(${MON})\\s+(\\d{4})`, 'gi');
  while ((m = re2.exec(s))) out.push(`${m[4]}-${String(MONTHS[m[3].toLowerCase()]).padStart(2, '0')}-${String(m[1]).padStart(2, '0')}`);
  out.sort();
  return out.length ? { start: out[0], end: out[out.length - 1] } : null;
}

// وقت الانتهاء: الحدث ينتهي في وقته المعلن بتوقيت الإمارات (UTC+4)، لا في نهاية اليوم. من دفع
// ثمن تجاهل هذا: قارئ الساعة الرابعة يرى أحداثًا انتهت في الثانية. إن ذُكر وقت البدء وحده،
// نعدّه منتهيًا بعد أربع ساعات من البدء، والقاعدة مكتوبة على الصفحة (19 Dec, أحمد).
function timesOf(s) {
  const out = [];
  const re = /(\d{1,2})(?::(\d{2}))?\s*([AaPp]\.?[Mm]\.?)/g;
  let m;
  while ((m = re.exec(s))) {
    let h = Number(m[1]) % 12;
    if (/p/i.test(m[3])) h += 12;
    out.push(h * 60 + Number(m[2] || 0));
  }
  return out;
}
function endsAt(dateISO, timeText) {
  if (!dateISO) return null;
  const mins = timesOf(timeText || '');
  const base = Date.parse(`${dateISO}T00:00:00+04:00`);
  const endMin = mins.length ? Math.max(...mins) : null;
  const startMin = mins.length ? Math.min(...mins) : null;
  const end = endMin !== null ? endMin : (startMin !== null ? startMin + 240 : 18 * 60);
  return new Date(base + end * 60000).toISOString();
}

// تصنيف الرابط: خريطة ليست إعلانًا، وقناة واتساب ليست تحققًا. ثلاث تسميات، وما لا نتحقق منه نقوله.
function sourceKind(url) {
  const u = String(url || '');
  if (!u) return 'none';
  if (/google\.[a-z.]+\/maps|maps\.app|goo\.gl\/maps|maps\.google/i.test(u)) return 'map';
  if (/wa\.me|whatsapp|chat\.whatsapp/i.test(u)) return 'whatsapp';
  if (/linkedin\.com|facebook\.com|instagram\.com|twitter\.com|x\.com/i.test(u)) return 'social';
  if (u.includes(SOURCE_HOST)) return 'repost';
  return 'employer';
}

const isMissing = (v) => !v || /^not available/i.test(v) || /^n\/?a$/i.test(v);

function cityOf(h1, venue) {
  const hay = `${h1} ${venue}`.toLowerCase();
  for (const [name, slug] of [['dubai', 'dubai'], ['abu dhabi', 'abu-dhabi'], ['sharjah', 'sharjah'], ['ajman', 'ajman'], ['ras al khaimah', 'ras-al-khaimah'], ['fujairah', 'fujairah'], ['umm al quwain', 'umm-al-quwain']]) {
    if (hay.includes(name)) return slug;
  }
  return '';
}

function sourceLink(html) {
  const hrefs = [...html.matchAll(/href="(https?:\/\/[^"]+)"/gi)].map((m) => m[1]);
  const own = hrefs.find((h) => !h.includes(SOURCE_HOST) && !/google|facebook\.com\/tr|schema\.org|wordpress|gravatar|wp\.com|googletagmanager|doubleclick/i.test(h));
  return own || '';
}

function positionsOf(lines) {
  const i = lines.findIndex((l) => /^(positions?|roles?)$/i.test(l));
  if (i < 0) return '';
  const next = lines[i + 1] || '';
  if (/^\d+\s+positions?$/i.test(next)) return next;
  return '';
}

async function fetchText(url) {
  const res = await fetch(url, { headers: UA, redirect: 'follow' });
  if (!res.ok) throw new Error(`${url} -> ${res.status}`);
  return res.text();
}

function parseEvent(url, html, lastmod) {
  const lines = textLines(html);
  const h1 = (lines.find((l) => /walk in interview/i.test(l)) || '').replace(/^#\s*/, '');
  const dateRaw = after(lines, ['interview date', 'interview dates']);
  const parsed = parseDates(dateRaw);
  if (!parsed) return null;                       // لا حدث بلا تاريخ
  const timeRaw = after(lines, ['time', 'timing']);
  const venueRaw = after(lines, ['venue', 'venues', 'venue address']);
  const positions = positionsOf(lines);
  const iDate = lines.findIndex((l) => /^interview dates?$/i.test(l));
  let employer = '';
  for (let i = iDate - 1; i >= 0 && i > iDate - 4; i--) {
    const cand = lines[i];
    if (!cand) continue;
    if (/^(verified|upcoming|today|last day|open today|walk-in ended|\d+ views)/i.test(cand)) continue;
    employer = cand.replace(/^[A-Z]{1,3}\s+/, '').trim();
    break;
  }
  const body = lines.join(' ').toLowerCase();
  const type = /no appointment/.test(body) ? 'walkin'
    : /(shortlist|register|apply by|send your cv)/.test(body) ? 'register'
      : 'unknown';
  const srcUrl = sourceLink(html);
  return {
    date: parsed.start,
    date_end: parsed.end,
    ends_at: endsAt(parsed.end, timeRaw),
    source_kind: sourceKind(srcUrl),
    date_text: dateRaw,
    time: isMissing(timeRaw) ? '' : timeRaw,
    venue: isMissing(venueRaw) ? '' : venueRaw,
    venue_note: '',
    employer,
    city: cityOf(h1, venueRaw),
    positions,
    kind: type,
    headline: h1,
    source_url: srcUrl,
    listed_at: url,
    seen_at: new Date().toISOString().slice(0, 10),
    source_lastmod: (lastmod || '').slice(0, 10),
  };
}

async function main() {
  const pairs = [];
  for (const sm of SITEMAPS) {
    const xml = await fetchText(sm);
    for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)) pairs.push([m[1], m[2]]);
  }
  const cutoff = new Date(Date.now() - DAYS * 864e5).toISOString().slice(0, 10);
  const recent = pairs.filter(([, lm]) => (lm || '').slice(0, 10) >= cutoff);
  const events = [];
  let failed = 0;
  for (let i = 0; i < recent.length; i += 12) {
    const batch = recent.slice(i, i + 12);
    const got = await Promise.all(batch.map(async ([u, lm]) => {
      try { return parseEvent(u, await fetchText(u), lm); } catch { failed++; return null; }
    }));
    for (const e of got) if (e) events.push(e);
  }
  events.sort((a, b) => a.date.localeCompare(b.date));
  const payload = {
    note: 'أحداث المقابلات المباشرة المؤرشفة من إعلانات مؤرخة. لا حدث بلا تاريخ، والحقل الناقص يبقى ناقصًا. kind=walkin يعني حضورًا بلا موعد، وkind=register يعني تسجيلًا أو ترشيحًا أولًا.',
    generated_at: new Date().toISOString(),
    source: SITEMAPS[0].replace(/uf_walkin-sitemap1\.xml$/, ''),
    scanned: recent.length,
    failed,
    events,
  };
  fs.writeFileSync(OUT, JSON.stringify(payload, null, 1));
  console.log(JSON.stringify({ scanned: recent.length, failed, events: events.length, first: events[0]?.date, last: events[events.length - 1]?.date, walkin: events.filter((e) => e.kind === 'walkin').length, register: events.filter((e) => e.kind === 'register').length }, null, 1));
}

main().catch((e) => { console.error(e); process.exit(1); });
