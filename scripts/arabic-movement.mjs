// The four numbers: waiting, translated, dropped, arrived.
//
// Measured where both snapshots exist at once. The refresh job checks out the last committed build and
// then rebuilds over it, so at that moment HEAD holds the previous backlog and data/translate-todo.json
// holds this one. Measuring there needs no git history - the CI clone is one commit deep, and deepening
// it would fetch every page of a build to read one file - and no new state: both snapshots are already
// committed ones.
//
// Why four and not one (Main, 1 Jan 2027): the backlog fell by 37 lines in a morning while nothing was
// translated. Every one of them left because the ad carrying it closed. A single number read that as
// progress; the four numbers read it as churn.
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { movement, silentShrink } from './arabic-backlog.mjs';

const DATA = 'data';
const read = (f, d) => { try { return JSON.parse(fs.readFileSync(path.join(DATA, f), 'utf8')); } catch { return d; } };

export function record({ now = Date.now(), quiet = false } = {}) {
  const cur = read('translate-todo.json', null);
  if (!Array.isArray(cur)) return null;
  let prev;
  try {
    prev = JSON.parse(execSync('git show HEAD:data/translate-todo.json', { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }));
  } catch { return null; } // no committed snapshot to compare against: say nothing rather than invent a number
  if (!Array.isArray(prev)) return null;
  // Nothing changed between the last commit and this build (a push or preview rebuild): there is no
  // interval to report, and a row of zeros would look like a reading when it is only a second build.
  const prevSet = new Set(prev);
  if (prev.length === cur.length && cur.every((l) => prevSet.has(l))) return null;

  const lines = read('ar-lines.json', {});
  const hand = { ...read('ar-translations.json', {}), ...read('ar-fallback.json', {}) };
  const mv = movement({ prevTodo: prev, curTodo: cur, lines, hand });

  const series = read('arabic-backlog.json', []);
  const last = Array.isArray(series) ? series[series.length - 1] : null;
  // The refresh job builds twice (once for the site, once before the digest). The second pass sees the
  // same two snapshots, so it would write the same row again; the first pass's row is the reading.
  if (last && last.translated === mv.translated && last.dropped === mv.dropped
      && last.arrived === mv.arrived && last.waiting === mv.waiting) return mv;

  const row = { at: new Date(now).toISOString(), waiting: mv.waiting, translated: mv.translated, dropped: mv.dropped, arrived: mv.arrived };
  const next = [...(Array.isArray(series) ? series : []), row].slice(-200);
  fs.writeFileSync(path.join(DATA, 'arabic-backlog.json'), JSON.stringify(next, null, 1) + '\n');

  // The progress line is translated, never the total. A run that translated nothing says zero even when
  // the backlog fell by forty, because the fall is not the work.
  if (!quiet) console.log(`PROGRESS: translated ${mv.translated}, dropped ${mv.dropped}, arrived ${mv.arrived} since the last reading (waiting ${mv.waiting})`);
  const shrink = silentShrink(next, now);
  if (shrink && !quiet) console.log(`::warning title=Arabic backlog shrinking without translation::${shrink.dropped} lines left the backlog in the last ${shrink.hours}h and 0 were translated - the pool is churning, the work is not moving`);
  return mv;
}
