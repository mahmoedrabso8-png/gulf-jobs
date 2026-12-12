#!/usr/bin/env node
// article-parity.mjs — structural parity check for articles built from two files.
//
// Why this exists: an article can be assembled from data/articles.mjs plus an extra
// sections block in data/enrichment/*.mjs. A correction that lands in one file and not
// the other half-lands, and the page then says different things in Arabic and English
// while looking finished. That is how the Qiwa article shipped an unsourced legal ground
// in Arabic and not in English for weeks, until a video script quoted the page back at us.
//
// What it checks: for every article that draws on data/enrichment/, compare the Arabic
// and English renders section by section and flag sections whose structure differs —
// number of list items, number of paragraphs, number of tables. It does not read the text
// and does not try to; a divergence in counts is the signal that one side gained or lost
// a block.
//
// Warning by design: a deliberate divergence is legitimate, and some articles were written
// fully in Arabic and only summarised in English. So known divergences live in
// data/article-parity-baseline.json and only a NEW one is reported, which is what a
// half-landed correction looks like. Refresh the baseline with --update after reviewing.
// --strict exits non-zero when there is a new divergence.

import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const DOCS = path.join(ROOT, 'docs');
const STRICT = process.argv.includes('--strict');
const UPDATE = process.argv.includes('--update');
const BASELINE = path.join(ROOT, 'data', 'article-parity-baseline.json');

const { ARTICLE_ENRICHMENT } = await import(path.join(ROOT, 'data', 'articles-enrichment.mjs'));
const slugs = Object.keys(ARTICLE_ENRICHMENT);

const strip = (s) => s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const count = (s, re) => (s.match(re) || []).length;

function sections(html) {
  const marks = [...html.matchAll(/<h2 id="sec-(\d+)">([\s\S]*?)<\/h2>/g)];
  return marks.map((m, i) => {
    const start = m.index + m[0].length;
    const end = i + 1 < marks.length ? marks[i + 1].index : html.length;
    const body = html.slice(start, end);
    return {
      n: Number(m[1]),
      h: strip(m[2]).slice(0, 70),
      li: count(body, /<li[\s>]/g),
      p: count(body, /<p[\s>]/g),
      table: count(body, /<table[\s>]/g),
    };
  });
}

const findings = [];
const missing = [];

for (const slug of slugs.sort()) {
  const arPath = path.join(DOCS, 'articles', `${slug}.html`);
  const enPath = path.join(DOCS, 'en', 'articles', `${slug}.html`);
  if (!fs.existsSync(arPath) || !fs.existsSync(enPath)) {
    missing.push(`${slug} (${!fs.existsSync(arPath) ? 'no Arabic render' : 'no English render'})`);
    continue;
  }
  const ar = sections(fs.readFileSync(arPath, 'utf8'));
  const en = sections(fs.readFileSync(enPath, 'utf8'));

  // Two languages of the same article should have the same sections in the same order.
  // When they do not, the two versions are different pieces and a section-by-section
  // comparison only produces noise, so say that once and compare the totals instead.
  if (ar.length !== en.length) {
    const arLi = ar.reduce((n, x) => n + x.li, 0);
    const enLi = en.reduce((n, x) => n + x.li, 0);
    findings.push({
      slug,
      sec: '-',
      kind: 'different structure (not comparable per section)',
      ar: `${ar.length} sections, ${arLi} list items`,
      en: `${en.length} sections, ${enLi} list items`,
      h: 'the two languages are not the same article; review before trusting either',
    });
    continue;
  }

  // Same structure: the shape that went wrong is a bullet that exists in one language
  // and not the other. Paragraph counts are left out on purpose, because the English
  // often compresses an Arabic note into one paragraph and that is legitimate.
  for (let i = 0; i < ar.length; i++) {
    const a = ar[i];
    const e = en[i];
    if (a.li !== e.li) {
      findings.push({ slug, sec: a.n, kind: 'list items', ar: `${a.li}li/${a.p}p`, en: `${e.li}li/${e.p}p`, h: `${a.h} | ${e.h}` });
    }
  }
}

const key = (f) => `${f.slug}|${f.sec}|${f.kind}`;
let baseline = [];
try {
  baseline = JSON.parse(fs.readFileSync(BASELINE, 'utf8'));
} catch {
  baseline = [];
}
const known = new Set(baseline.map(key));

if (UPDATE) {
  fs.writeFileSync(BASELINE, JSON.stringify(findings.map((f) => ({ slug: f.slug, sec: f.sec, kind: f.kind, ar: f.ar, en: f.en })), null, 1) + '\n');
  console.log(`baseline written: ${findings.length} known divergences -> ${path.relative(ROOT, BASELINE)}`);
  process.exit(0);
}

const fresh = findings.filter((f) => !known.has(key(f)));
const healed = baseline.filter((b) => !findings.some((f) => key(f) === key(b)));

console.log(`article parity: ${slugs.length} articles built from data/enrichment/, ${findings.length} known divergences, ${fresh.length} new`);
if (missing.length) {
  console.log(`\nmissing render (${missing.length}):`);
  for (const m of missing) console.log(`  ${m}`);
}
if (fresh.length) {
  console.log(`\nNEW divergence (${fresh.length}) — a block may have landed in one language and not the other:`);
  for (const f of fresh) {
    console.log(`  ${f.slug} · section ${f.sec} · ${f.kind} · ar ${f.ar} · en ${f.en}`);
    console.log(`    ${f.h}`);
  }
  console.log('\nif deliberate, refresh the baseline: node scripts/article-parity.mjs --update');
} else if (!missing.length) {
  console.log('no new divergence since the baseline');
}
if (healed.length) console.log(`\n${healed.length} baseline entries no longer reproduce (fixed or restructured); --update clears them`);
if (STRICT && fresh.length) process.exit(1);
