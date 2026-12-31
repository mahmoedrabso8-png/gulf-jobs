// Unit test: the middleware must redirect only the duplicate host and pass everything else through.
import assert from 'node:assert/strict';
import { onRequest } from './_middleware.js';

const call = async (url) => {
  let nexted = false;
  const res = await onRequest({ request: new Request(url), next: async () => { nexted = true; return new Response('ok', { status: 200 }); } });
  return { status: res.status, location: res.headers.get('location'), nexted };
};

// 1. the duplicate host, root
let r = await call('https://gulf-jobs.pages.dev/');
assert.equal(r.status, 301, 'duplicate root must 301');
assert.equal(r.location, 'https://jobs.maelumatii.com/', 'root must land on the real root');
assert.equal(r.nexted, false, 'duplicate must not fall through');

// 2. the duplicate host, a job page with a query
r = await call('https://gulf-jobs.pages.dev/jobs/wk-foodics-10bc1283ce?utm_source=x');
assert.equal(r.status, 301);
assert.equal(r.location, 'https://jobs.maelumatii.com/jobs/wk-foodics-10bc1283ce?utm_source=x', 'path and query must survive');

// 3. the real host passes through
r = await call('https://jobs.maelumatii.com/jobs/wk-foodics-10bc1283ce');
assert.equal(r.nexted, true, 'real host must pass through');
assert.equal(r.status, 200);

// 4. a preview deployment passes through (previews keep working)
r = await call('https://abc123.gulf-jobs.pages.dev/');
assert.equal(r.nexted, true, 'preview subdomain must pass through');
assert.equal(r.status, 200);

// 5. a lookalike host that merely ends with the string must pass through
r = await call('https://notgulf-jobs.pages.dev/');
assert.equal(r.nexted, true, 'lookalike host must pass through');

// 6. http on the duplicate host still redirects to https on the real host
r = await call('http://gulf-jobs.pages.dev/company/acme');
assert.equal(r.status, 301);
assert.equal(r.location, 'https://jobs.maelumatii.com/company/acme');

console.log('middleware: 6 of 6 passed');
