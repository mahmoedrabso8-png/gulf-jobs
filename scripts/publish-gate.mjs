// publish-gate.mjs — how many new job pages the site publishes in a day.
//
// Why this exists (Main, 1 Jan 2027): the host stopped being indexed in mid-December while
// publishing 150-220 new job pages a day, and the declined bucket doubled in the eight days
// around the December volume surge. A page Google will not take costs a crawl, disk and a
// quality signal and returns nothing. This caps the number of NEW pages published per day and
// holds the rest, releasing them later if the site recovers.
//
// The hold is not a new mechanism. data/unpublished.json already means exactly this: "Rows stay
// in data/jobs.json. Ids listed here are not published (no page, no sitemap entry, no landing
// lists). Remove an id to republish it." build.mjs reads it as UNPUB_IDS and exempts those ids
// in all three places it compares against the closed list, so a held job can never be mistaken
// for a closed one and can never be tombstoned.
//
// What this file adds: a machine-written hold list beside the human one, a deterministic
// selection, and one rule that matters more than the cap — a held ad that passes its own
// expiry is DROPPED, never released late. Publishing a dead ad three weeks after the fact is
// worse than never publishing it.
//
// Modes:
//   --dark (default)  compute and report what would be held, write nothing that changes the site
//   --hold            write data/publish-hold.json, which build.mjs unions into UNPUB_IDS
//   --cap N           new pages published per day (default 120)

import fs from 'fs';
import path from 'path';

const DATA = 'data';
export const MAX_AGE_DAYS = 90;
export const DEFAULT_CAP = 120;

const dayNo = (iso) => Math.floor(Date.parse(iso + 'T00:00:00Z') / 864e5);

// Pure. Everything the decision depends on comes in as an argument so it can be tested.
export function selectHeld({ jobs, firstSeen, humanUnpub = [], prevHold = [], today, cap = DEFAULT_CAP, windowHours = 24 }) {
  const byId = new Map(jobs.map((j) => [j.id, j]));
  const human = new Set(humanUnpub);
  const cutoff = Date.parse(today + 'T00:00:00Z') - windowHours * 3600e3;

  // A new page is a job first seen inside the window. 'seed' means it predates the ledger and is
  // not new by definition, so a fresh ledger can never look like a thousand new pages.
  const fresh = jobs.filter((j) => {
    if (human.has(j.id)) return false;
    const f = firstSeen[j.id];
    if (!f || f === 'seed') return false;
    return Date.parse(f) >= cutoff;
  });

  // Newest ad first: if we can only publish a few, publish the ones a reader can still act on.
  // Ties break on id so the same day always produces the same list.
  const ordered = [...fresh].sort((a, b) => {
    const p = String(b.posted || '').localeCompare(String(a.posted || ''));
    return p !== 0 ? p : String(a.id).localeCompare(String(b.id));
  });

  const publish = ordered.slice(0, cap);
  const holdNow = ordered.slice(cap).map((j) => j.id);

  // Everything held today, plus what was held before. Previous holds are carried only while the
  // ad is still live and still inside its age window; anything past that is dropped for good.
  const carried = [];
  const dropped = [];
  const seenHold = new Set();
  for (const id of [...prevHold, ...holdNow]) {
    if (seenHold.has(id)) continue;
    seenHold.add(id);
    const j = byId.get(id);
    if (!j) { dropped.push({ id, why: 'no longer in the pipeline' }); continue; }
    if (human.has(id)) { dropped.push({ id, why: 'withdrawn by hand' }); continue; }
    if (j.posted && dayNo(today) - dayNo(String(j.posted).slice(0, 10)) > MAX_AGE_DAYS) {
      dropped.push({ id, why: `past ${MAX_AGE_DAYS} days` });
      continue;
    }
    if (publish.some((p) => p.id === id)) continue;
    carried.push(id);
  }

  return {
    cap,
    fresh: fresh.length,
    publish: publish.map((j) => j.id),
    hold: carried,
    dropped,
    counts: { fresh: fresh.length, published: publish.length, held: carried.length, dropped: dropped.length },
  };
}

function main(argv) {
  const mode = argv.includes('--hold') ? 'hold' : 'dark';
  const capArg = argv.indexOf('--cap');
  const cap = capArg > -1 ? Number(argv[capArg + 1]) : DEFAULT_CAP;
  if (!Number.isFinite(cap) || cap < 0) throw new Error(`bad --cap ${argv[capArg + 1]}`);

  const jobs = JSON.parse(fs.readFileSync(path.join(DATA, 'jobs.json'), 'utf8'));
  const firstSeen = fs.existsSync(path.join(DATA, 'seen.json')) ? JSON.parse(fs.readFileSync(path.join(DATA, 'seen.json'), 'utf8')) : {};
  const human = (JSON.parse(fs.readFileSync(path.join(DATA, 'unpublished.json'), 'utf8')).items || [])
    .map((x) => (typeof x === 'string' ? x : x.id)).filter(Boolean);
  const holdPath = path.join(DATA, 'publish-hold.json');
  const prevHold = fs.existsSync(holdPath) ? (JSON.parse(fs.readFileSync(holdPath, 'utf8')).ids || []) : [];
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Cairo' }).format(new Date());

  const out = selectHeld({ jobs, firstSeen, humanUnpub: human, prevHold, today, cap });

  // The dark day reports several caps at once, because the number is Main's to set and the
  // measurement that sets it should come before the decision, not after.
  const preview = [50, 100, 120, 200].map((c) => {
    const r = selectHeld({ jobs, firstSeen, humanUnpub: human, prevHold, today, cap: c });
    return { cap: c, published: r.counts.published, held: r.counts.held };
  });

  const report = { today, mode, cap, ...out.counts, dropped: out.dropped, preview };
  fs.writeFileSync(path.join(DATA, 'publish-gate-report.json'), JSON.stringify(report, null, 1) + '\n');

  if (mode === 'hold') {
    fs.writeFileSync(holdPath, JSON.stringify({ note: 'Written by scripts/publish-gate.mjs. Ids here are held from publishing; they stay in data/jobs.json and are never tombstoned. Do not edit by hand.', updated: today, cap, ids: out.hold }, null, 1) + '\n');
  }

  console.log(`publish gate (${mode}): fresh ${out.counts.fresh}, published ${out.counts.published}, held ${out.counts.held}, dropped ${out.counts.dropped}`);
  for (const p of preview) console.log(`  cap ${p.cap}: publish ${p.published}, hold ${p.held}`);
}

if (process.argv[1] && path.basename(process.argv[1]) === 'publish-gate.mjs') main(process.argv.slice(2));
