// functions/_middleware.js — one job: make the duplicate host a redirector.
//
// Why: gulf-jobs.pages.dev serves every page of this site at 200 with the same bytes as
// jobs.maelumatii.com, is fully crawlable, and its robots.txt allows everything. _redirects and
// _headers match paths inside a site, never the host, so the whole-host rule that used to sit at the
// top of docs/_redirects could never fire. A Pages Function can read the hostname, so this does.
//
// This comment exists so a commit touching only functions/ can prove the deploy-on-push path covers
// this directory. Nothing about the rule changes.
//
// Rule: an exact hostname match on gulf-jobs.pages.dev gets a 301 to the same path and query on the
// real host. Everything else, including every preview URL and the real host, passes through untouched.
const DUPLICATE_HOST = 'gulf-jobs.pages.dev';
const CANONICAL_ORIGIN = 'https://jobs.maelumatii.com';

export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname === DUPLICATE_HOST) {
    return Response.redirect(CANONICAL_ORIGIN + url.pathname + url.search, 301);
  }
  return context.next();
}
