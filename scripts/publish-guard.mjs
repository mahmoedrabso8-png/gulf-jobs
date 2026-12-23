#!/usr/bin/env node
// Publish guard: refuses to let a stale build reach Cloudflare Pages.
//
//   node scripts/publish-guard.mjs record   # after build, before commit: remember what we built from
//   node scripts/publish-guard.mjs check    # before deploy: verify main has not moved and inputs are unchanged
//
// Why: a run that checked out an older main, built docs from it, then rebased onto a newer main and
// pushed, used to deploy docs that no longer matched the source. The check fails the job so the deploy
// step never runs.
//
// Job data the run produces itself (docs/**, data/jobs.json, data/seen.json, data/ingest-report.json,
// data/translate-todo.json, docs/digest.json) is output, not input, so it never trips the guard.

import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = process.cwd();
const STAMP = join(ROOT, '.publish-source.json');

// Files and folders that change what the site looks like. Anything here changing after `record`
// means the docs in this workspace were built from different source.
const INPUTS = [
  'build.mjs',
  'job-quality.mjs',
  'adapters-extra.mjs',
  'ingest.mjs',
  'digest.mjs',
  'sections.mjs',
  'uae-en.mjs',
  'data/own-jobs.json',
  'package.json',
  'src',
  'scripts',
  'data/articles.mjs',
  'data/articles-enrichment.mjs',
  'data/scholarships.mjs',
  'data/visas.mjs',
  'data/site.json',
  'data/sources.json',
  'data/ar-translations.json',
  'data/ar-fallback.json',
  'data/enrichment',
  '.github/workflows',
];

const git = (args) => execFileSync('git', args, { cwd: ROOT, encoding: 'utf8' }).trim();

function walk(p, out) {
  const abs = join(ROOT, p);
  if (!existsSync(abs)) return;
  const st = statSync(abs);
  if (st.isDirectory()) {
    for (const name of readdirSync(abs).sort()) walk(join(p, name), out);
  } else {
    out.push(p);
  }
}

function inputFiles() {
  const files = [];
  for (const p of INPUTS) walk(p, files);
  return files.sort();
}

function hashInputs() {
  const h = createHash('sha256');
  const files = inputFiles();
  const map = {};
  for (const f of files) {
    const fh = createHash('sha256').update(readFileSync(join(ROOT, f))).digest('hex');
    map[f] = fh;
    h.update(f);
    h.update('\0');
    h.update(fh);
    h.update('\n');
  }
  return { hash: h.digest('hex'), files, map };
}

function fail(msg) {
  console.error('PUBLISH GUARD: refusing to publish.');
  console.error(msg);
  process.exit(1);
}

function record() {
  const sha = git(['rev-parse', 'HEAD']);
  const { hash, files, map } = hashInputs();
  writeFileSync(STAMP, JSON.stringify({ sha, hash, files: files.length, files_map: map, recorded_at: new Date().toISOString() }, null, 1) + '\n');
  console.log(`PUBLISH GUARD: recorded build source ${sha.slice(0, 9)} over ${files.length} input files.`);
}

function check() {
  if (!existsSync(STAMP)) fail('No build stamp (.publish-source.json). The build step did not record what it built from.');
  const stamp = JSON.parse(readFileSync(STAMP, 'utf8'));

  try {
    git(['fetch', '--quiet', 'origin', 'main']);
  } catch (e) {
    fail('Could not fetch origin/main, so the current state of main cannot be verified.');
  }
  const remote = git(['rev-parse', 'origin/main']);
  const head = git(['rev-parse', 'HEAD']);

  if (head !== remote) {
    fail(
      `main moved after this build: built on ${stamp.sha.slice(0, 9)}, local HEAD is ${head.slice(0, 9)}, ` +
        `origin/main is ${remote.slice(0, 9)}. The docs in this workspace do not match main, so they must not ship. ` +
        `Re-run the refresh so it builds from the current main.`
    );
  }

  const { hash, files, map } = hashInputs();
  if (hash !== stamp.hash) {
    // Name the files that differ so the message is actionable.
    const old = stamp.files_map || {};
    const changed = [];
    for (const f of files) {
      if (old[f] !== map[f]) changed.push(f);
    }
    for (const f of Object.keys(old)) {
      if (!(f in map)) changed.push(f + ' (removed)');
    }
    const listed = changed.length ? changed.slice(0, 12).join(', ') : 'input set changed (files added or removed)';
    fail(
      `Build inputs changed after the build ran: ${listed}. ` +
        `The docs were built from the older source, so publishing them would ship stale pages.`
    );
  }

  console.log(`PUBLISH GUARD: ok. Built ${stamp.sha.slice(0, 9)}, main is ${remote.slice(0, 9)}, ${files.length} input files unchanged.`);
}

const mode = process.argv[2];
if (mode === 'record') record();
else if (mode === 'check') check();
else {
  console.error('usage: publish-guard.mjs record|check');
  process.exit(2);
}
