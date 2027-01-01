// Tests for scripts/arabic-backlog.mjs. Run: node scripts/test-arabic-backlog.mjs
// --legacy  asserts the old behaviour (every reading "unchanged"), so the test can be shown red
import assert from 'assert';
import { trend, summary } from './arabic-backlog.mjs';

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

console.log(`${LEGACY ? 'LEGACY ' : ''}arabic-backlog: ${n} assertions passed`);
