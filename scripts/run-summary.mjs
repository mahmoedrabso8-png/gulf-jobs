// Information, not an alarm (Main, 28 Dec 2026): two numbers that drift without anyone seeing them,
// written into the run summary instead of failing a run that is working.
//
//   1. How old data/walk-ins.json is. The walk-in step is continue-on-error on purpose - the page keeps
//      the last good file - but if it breaks for weeks nothing says how old that file is.
//   2. How many published job titles have no Arabic. Arabic titles are translated in batches against a
//      budget, so a growing backlog is a slow leak, not a failure.
import fs from 'node:fs';

const read = (f, d) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return d; } };
const lines = [];

const walk = read('data/walk-ins.json', null);
if (!walk) lines.push('- walk-in listings: no data/walk-ins.json');
else {
  const at = Date.parse(walk.generated_at);
  const ageH = Number.isFinite(at) ? (Date.now() - at) / 36e5 : null;
  const events = Array.isArray(walk.events) ? walk.events.length : 0;
  lines.push(`- walk-in listings: ${events} events, generated ${walk.generated_at || 'unknown'}${ageH === null ? '' : ` (${ageH.toFixed(1)}h old)`}, scanned ${walk.scanned ?? '?'}, failed ${walk.failed ?? '?'}`);
}

const jobs = read('data/jobs.json', []);
const titles = read('data/ar-titles.json', {});
const manual = read('data/ar-titles-manual.json', {});
const ar = /[\u0600-\u06FF]/;
const rows = Array.isArray(jobs) ? jobs : [];
const missing = rows.filter((j) => {
  const t = String(j.title || '');
  if (!t || ar.test(t)) return false;                       // already Arabic, nothing to translate
  return !(t in titles) && !(t in manual);
});
const pct = rows.length ? ((missing.length / rows.length) * 100).toFixed(1) : '0.0';
lines.push(`- untranslated titles: ${missing.length} of ${rows.length} published jobs (${pct}%) have no Arabic title yet`);

// Main, 1 Jan 2027: a number split by a space is not repaired, it is reported. "1 0+" is a mangled 10
// but "3 5 years" may be a range typed with a space, and joining it turns three-to-five into thirty-five.
// A broken number in a scraped string is not urgent; a broken number published is. So this is a list to
// look at, not a rewrite, and it lives in the summary rather than in the batch loop.
const split = [];
for (const j of rows) {
  for (const p of (j.paragraphs || [])) {
    if (typeof p === 'string' && /\d[ \t]+\d/.test(p)) split.push(p.trim().slice(0, 70));
  }
}
const uniq = [...new Set(split)];
lines.push(`- numbers split by a space in the ingested text: ${uniq.length}${uniq.length ? ' - ' + uniq.slice(0, 5).map((s) => `"${s}"`).join('; ') + (uniq.length > 5 ? ` and ${uniq.length - 5} more` : '') : ''}`);

// Main, 1 Jan 2027: a batch whose refusal count jumps by an order of magnitude is a rule failing on
// correct work, not a worse batch. Today one of my own rules would have shown 60 to 89 refusals against
// a usual 1 to 3. The number is printed per batch so that jump is visible at a glance.
const batchLog = read('data/ar-batch-log.json', []);
if (Array.isArray(batchLog) && batchLog.length) {
  const recent = batchLog.slice(-6);
  const counts = recent.map((r) => r.rejected || 0).sort((a, b) => a - b);
  const median = counts[Math.floor(counts.length / 2)];
  const jump = recent.filter((r) => (r.rejected || 0) > Math.max(10, median * 5));
  lines.push(`- arabic batches, last ${recent.length}: ` + recent.map((r) => `#${r.batch} ${r.accepted}/${r.rows}${r.rejected ? ` (${r.rejected} refused)` : ''}`).join(', ') + (jump.length ? ` - JUMP: ${jump.map((r) => '#' + r.batch + ' refused ' + r.rejected).join(', ')} - check the rule, not the batch` : ''));
}

console.log(lines.join('\n'));
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `## Drift, for information\n\n${lines.join('\n')}\n`);
