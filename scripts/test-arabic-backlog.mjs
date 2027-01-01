// Tests for scripts/arabic-backlog.mjs. Run: node scripts/test-arabic-backlog.mjs
// --legacy  asserts the old behaviour (every reading "unchanged"), so the test can be shown red
import assert from 'assert';
import { trend, summary, movement, silentShrink } from './arabic-backlog.mjs';

const LEGACY = process.argv.includes('--legacy');
let n = 0;
const eq = (a, b, m) => { assert.deepStrictEqual(a, b, m); n++; };
const ok = (c, m) => { assert.ok(c, m); n++; };
const T = LEGACY ? () => ({ waiting: 100, prev: 100, delta: 0, dir: 'unchanged', growing: false }) : trend;

// 1. down is progress
const down = T([{ waiting: 17527 }, { waiting: 17521 }]);
eq(down.delta, -6, 'a fall of six is a delta of minus six');
eq(down.dir, 'down 6', 'and it reads as down');
ok(!down.growing, 'going down is not growth');

// 2. up is the thing to know about
const up = T([{ waiting: 17521 }, { waiting: 17560 }]);
ok(up.growing, 'a rise is flagged as growing');
eq(up.dir, 'UP 39', 'and it reads as UP with the size');

// 3. flat is neither
const flat = T([{ waiting: 17518 }, { waiting: 17518 }]);
eq(flat.dir, 'unchanged', 'no movement reads as unchanged');
ok(!flat.growing, 'flat is not growth');

// 4. the first reading has nothing to compare against
const first = T([{ waiting: 17518 }]);
eq(first.dir, 'first reading', 'a single reading says so');
eq(first.waiting, 17518, 'and still reports the number');

// 5. garbage does not throw and does not invent a direction
const junk = T([{ waiting: 17518 }, { nope: 1 }]);
eq(junk.waiting, 17518, 'a row without a number is ignored');

// 6. the summary a human reads carries the number and the direction
const s = summary({ titles: 1, lines: 17518, tr: up });
ok(s.includes('17560'), 'the summary carries the waiting number');
ok(s.includes('UP 39'), 'the summary carries the direction');
ok(s.includes('not a regression'), 'and says the missing key is expected');


// 7. the four numbers separate progress from churn (Main, 1 Jan 2027)
if (!LEGACY) {
  const prevTodo = ['a', 'b', 'c', 'd'];
  const curTodo = ['a', 'e', 'f'];
  const lines = { b: 'ب' };            // b left because it was translated
  const m = movement({ prevTodo, curTodo, lines });
  eq(m.waiting, 3, 'waiting is the current backlog');
  eq(m.translated, 1, 'one line left because it was translated');
  eq(m.dropped, 2, 'two left because the ad went away');
  eq(m.arrived, 2, 'two new lines came in');
  eq(m.translated + m.dropped, 3, 'translated plus dropped is every line that left');

  // hand-written translations count as translated, not dropped
  const m2 = movement({ prevTodo: ['x'], curTodo: [], hand: { x: 'س' } });
  eq(m2.translated, 1, 'a hand-written line is progress, not churn');
  eq(m2.dropped, 0, 'and is not counted as churn');

  // 8. shrinking without translating is the condition worth shouting about
  const now = Date.parse('2027-01-01T12:00:00Z');
  const quiet = silentShrink([
    { at: '2027-01-01T08:00:00Z', translated: 0, dropped: 19 },
    { at: '2027-01-01T12:00:00Z', translated: 0, dropped: 12 },
  ], now);
  ok(quiet, 'a day of drops with no translation is flagged');
  eq(quiet.dropped, 31, 'and it carries the size of the churn');
  const working = silentShrink([
    { at: '2027-01-01T08:00:00Z', translated: 200, dropped: 19 },
    { at: '2027-01-01T12:00:00Z', translated: 0, dropped: 12 },
  ], now);
  ok(!working, 'a day with translation in it is not flagged');
  const stale = silentShrink([
    { at: '2026-12-30T08:00:00Z', translated: 0, dropped: 40 },
    { at: '2026-12-30T12:00:00Z', translated: 0, dropped: 12 },
  ], now);
  ok(!stale, 'readings older than the window are ignored');
  const nothing = silentShrink([
    { at: '2027-01-01T08:00:00Z', translated: 0, dropped: 0 },
    { at: '2027-01-01T12:00:00Z', translated: 0, dropped: 0 },
  ], now);
  ok(!nothing, 'a quiet day with nothing leaving the backlog is not a warning');
}

console.log(`${LEGACY ? 'LEGACY ' : ''}arabic-backlog: ${n} assertions passed`);
