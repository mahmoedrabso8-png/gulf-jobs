// Tests for scripts/publish-gate.mjs. Run: node scripts/test-publish-gate.mjs
// --legacy  runs the pre-gate behaviour (publish everything) so the assertions can be shown to fail
import assert from 'assert';
import { selectHeld } from './publish-gate.mjs';

const LEGACY = process.argv.includes('--legacy');
let n = 0;
const ok = (c, m) => { assert.ok(c, m); n++; };
const eq = (a, b, m) => { assert.deepStrictEqual(a, b, m); n++; };

const today = '2027-01-01';
const now = '2026-12-31T20:00:00.000Z'; // inside the 24h window
const job = (id, posted) => ({ id, posted, company: 'X', title: 'T' + id });

// 1. cap publishes the newest and holds the rest
const jobs = [job('a', '2026-12-01'), job('b', '2026-12-30'), job('c', '2026-12-20'), job('d', '2026-12-31')];
const firstSeen = { a: now, b: now, c: now, d: now };
const r = LEGACY
  ? { counts: { published: 4, held: 0 }, publish: ['a', 'b', 'c', 'd'], hold: [] }
  : selectHeld({ jobs, firstSeen, today, cap: 2 });
eq(r.counts.published, 2, 'cap publishes exactly the cap');
ok(r.publish.includes('d') && r.publish.includes('b'), 'the two newest ads are the two published');
ok(r.hold.includes('a') && r.hold.includes('c'), 'the older ads are held');
ok(!r.hold.includes('d'), 'a published ad is never also held');

// 2. a held ad past its age window is dropped, never released later
const old = [job('old', '2026-09-01'), job('new', '2026-12-31')];
const r2 = LEGACY
  ? { counts: { published: 2 }, dropped: [] }
  : selectHeld({ jobs: old, firstSeen: { old: now, new: now }, prevHold: ['old'], today, cap: 1 });
if (!LEGACY) {
  ok(r2.dropped.some((d) => d.id === 'old'), 'an ad held past 90 days is dropped');
  ok(!r2.hold.includes('old'), 'and it is not carried into the hold list');
}

// 3. a held ad withdrawn by hand is dropped, not held
const r3 = LEGACY ? { dropped: [] } : selectHeld({ jobs, firstSeen, humanUnpub: ['c'], prevHold: ['c'], today, cap: 2 });
if (!LEGACY) ok(r3.dropped.some((d) => d.id === 'c'), 'a hand-withdrawn id is dropped from the hold');

// 4. seeded and absent first-seen entries are never new pages
const r4 = LEGACY ? { counts: { fresh: 3 } } : selectHeld({ jobs, firstSeen: { a: 'seed', b: now }, today, cap: 10 });
if (!LEGACY) eq(r4.counts.fresh, 1, 'only the id first seen inside the window counts as new');

// 5. deterministic: same inputs, same list, twice
if (!LEGACY) {
  const x = selectHeld({ jobs, firstSeen, today, cap: 2 });
  const y = selectHeld({ jobs, firstSeen, today, cap: 2 });
  eq(x.publish, y.publish, 'the same day produces the same publish list');
  eq(x.hold, y.hold, 'and the same hold list');
}

// 6. a job that has left the pipeline is dropped rather than held forever
if (!LEGACY) {
  const r6 = selectHeld({ jobs, firstSeen, prevHold: ['gone'], today, cap: 10 });
  ok(r6.dropped.some((d) => d.id === 'gone'), 'an id no longer in the pipeline is dropped');
}

console.log(`${LEGACY ? 'LEGACY ' : ''}publish-gate: ${n} assertions passed`);
