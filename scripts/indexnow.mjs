import fs from 'node:fs';

const HOST = 'jobs.maelumatii.com';
const KEY = 'e4a9f2c8b1d047e6a3c58f12d9e7b401';

try {
  const urls = [];
  for (const sm of ['docs/sitemap-pages.xml', 'docs/sitemap-jobs-1.xml']) {
    if (!fs.existsSync(sm)) continue;
    const xml = fs.readFileSync(sm, 'utf8');
    for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) urls.push(m[1]);
  }
  const batch = [...new Set(urls)].slice(0, 200);
  if (!batch.length) process.exit(0);
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: batch }),
    signal: AbortSignal.timeout(15000),
  });
  console.log(`IndexNow ${HOST}: HTTP ${res.status} (${batch.length} URLs)`);
} catch (e) {
  console.warn(`IndexNow skipped (${HOST}): ${e.message}`);
}
