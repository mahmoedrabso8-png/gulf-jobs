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
export function summary({ titles, lines, tr }) {
  const head = `## Arabic backlog (tracked, not a failure)`;
  const body = [
    `- waiting: **${tr.waiting}** (${titles} titles, ${lines} ad lines)`,
    `- ${tr.dir} since the last run`,
    `- GEMINI_API_KEY is not set in this repository. This is the expected state until it is, and it is not a regression.`,
  ];
  if (tr.growing) body.push(`- **growing**: the backlog went up, so new ads are arriving faster than they are being translated.`);
  return `${head}\n\n${body.join("\n")}\n`;
}
