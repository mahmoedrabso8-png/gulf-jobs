// arabic-backlog.mjs — is the untranslated backlog going down?
//
// Main, 1 Jan 2027: the GEMINI_API_KEY is missing and the ad-line backlog is being cleared in-house
// over weeks, so the arabic job is red on every run until then. A job that is permanently red is the
// same defect as a warning inside a green run: nobody reads it, and a real failure hides in the noise.
// So the missing key is TRACKED rather than failed, and the thing worth watching is the direction of
// the number. Down is the in-house clearing keeping pace; flat or up means the digest is producing
// faster than the clearing removes.

export function trend(series) {
  const list = Array.isArray(series) ? series.filter((x) => x && Number.isFinite(x.waiting)) : [];
  const cur = list[list.length - 1] || null;
  const prev = list.length > 1 ? list[list.length - 2] : null;
  if (!cur) return { waiting: null, prev: null, delta: 0, dir: "no reading", growing: false };
  if (!prev) return { waiting: cur.waiting, prev: null, delta: 0, dir: "first reading", growing: false };
  const delta = cur.waiting - prev.waiting;
  const dir = delta < 0 ? `down ${-delta}` : delta > 0 ? `UP ${delta}` : "unchanged";
  return { waiting: cur.waiting, prev: prev.waiting, delta, dir, growing: delta > 0 };
}

// The summary a human reads in the run without opening the log.
export function summary({ titles, lines, tr, mv = null }) {
  const head = `## Arabic backlog (tracked, not a failure)`;
  const body = [
    `- waiting: **${tr.waiting}** (${titles} titles, ${lines} ad lines)`,
    `- ${tr.dir} since the last run`,
    ...(mv ? [`- **translated ${mv.translated}**, dropped ${mv.dropped} (churn), arrived ${mv.arrived} since the last reading`] : []),
    `- GEMINI_API_KEY is not set in this repository. This is the expected state until it is, and it is not a regression.`,
  ];
  if (tr.growing) body.push(`- **growing**: the backlog went up, so new ads are arriving faster than they are being translated.`);
  if (mv && mv.translated === 0 && mv.dropped > 0) body.push(`- **the fall is churn, not progress**: nothing was translated and ${mv.dropped} lines left because their ads did.`);
  return `${head}\n\n${body.join("\n")}\n`;
}

// The count alone cannot tell progress from churn (Main, 1 Jan 2027). On 1 January 47 lines left the
// backlog and 0 of them were translated: the ads carrying them closed, so the number fell while the
// work stood still. These four numbers separate the two reasons, and "translated" is the only one that
// is progress.
//
//   waiting    how many lines are untranslated now
//   translated how many left the backlog because they now have Arabic
//   dropped    how many left because the ad carrying them left the pool
//   arrived    how many new English lines came in
export function movement({ prevTodo = [], curTodo = [], lines = {}, hand = {} }) {
  const prev = new Set(prevTodo.filter((l) => typeof l === 'string' && l));
  const cur = new Set(curTodo.filter((l) => typeof l === 'string' && l));
  let translated = 0;
  let dropped = 0;
  for (const l of prev) {
    if (cur.has(l)) continue;
    if (lines[l] || hand[l]) translated++;
    else dropped++;
  }
  let arrived = 0;
  for (const l of cur) if (!prev.has(l)) arrived++;
  return { waiting: cur.size, translated, dropped, arrived };
}

// A backlog that shrinks on churn alone looks healthy for as long as the churn lasts, and then the
// pool empties and the site is full of English descriptions with nobody having noticed the direction
// was never progress. The condition worth shouting about is not "backlog too big" - it is "backlog
// shrinking without anyone translating".
export function silentShrink(series, nowMs, hours = 24) {
  const rows = (Array.isArray(series) ? series : []).filter((r) => r && r.at && Number.isFinite(r.dropped));
  const recent = rows.filter((r) => nowMs - Date.parse(r.at) <= hours * 3600e3);
  if (recent.length < 2) return null;
  const translated = recent.reduce((s, r) => s + (r.translated || 0), 0);
  const dropped = recent.reduce((s, r) => s + (r.dropped || 0), 0);
  if (translated === 0 && dropped > 0) return { translated, dropped, readings: recent.length, hours };
  return null;
}
