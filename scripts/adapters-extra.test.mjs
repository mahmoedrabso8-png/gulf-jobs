// Canned responses in the shapes the live endpoints returned on 22 Dec 2026.
import assert from 'node:assert/strict';
import { extraAdapters, place, unescapeJs } from '../adapters-extra.mjs';

const today = new Date().toISOString().slice(0, 10);
const calls = [];
const routes = [];
const fetchImpl = async (url, init) => {
  calls.push(url);
  const hit = routes.find(([re]) => re.test(url));
  if (!hit) return { ok: false, status: 404, statusText: 'Not Found' };
  const body = typeof hit[1] === 'function' ? hit[1](url, init) : hit[1];
  return { ok: true, status: 200, json: async () => body, text: async () => body };
};
const unescapeHtml = (s = '') => String(s).replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(d)).replace(/&(amp|lt|gt|quot);/g, (_, n) => ({ amp: '&', lt: '<', gt: '>', quot: '"' }[n]));
const toParagraphs = (h) => unescapeHtml(h).replace(/<\/(p|div|li)>|<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, ' ').split('\n').map((x) => x.replace(/\s+/g, ' ').trim()).filter((x) => x.length > 1);
const store = new Map();
const A = extraAdapters({ toParagraphs, unescapeHtml, fetchImpl, normType: (v, r) => (r ? 'عن بعد' : v === 'Part time' ? 'دوام جزئي' : 'دوام كامل'), cachedText: (id) => store.get(id) || null, tooOld: (d) => !!d && Date.now() - Date.parse(d) > 90 * 864e5 });

assert.equal(place('Dubai', 'United Arab Emirates'), 'Dubai, United Arab Emirates');
assert.equal(place('Abu Dhabi, United Arab Emirates', 'United Arab Emirates'), 'Abu Dhabi, United Arab Emirates');
assert.equal(place('', 'Qatar'), 'Qatar');
assert.equal(unescapeJs('\\x22a\\-b\\/c\\\\n\\x22'), '"a-b/c\\n"');

// Oracle: Gulf only, recent only, text and closing date from the ad, and a stored text is not fetched again
routes.push([/recruitingCEJobRequisitions\?/, { items: [{ TotalJobsCount: 5, requisitionList: [
  { Id: '1', Title: 'Nurse &amp; Midwife', PrimaryLocation: 'Abu Dhabi, United Arab Emirates', PrimaryLocationCountry: 'AE', PostedDate: today },
  { Id: '2', Title: 'Driver', PrimaryLocation: 'Mumbai, India', PrimaryLocationCountry: 'IN', PostedDate: today },
  { Id: '3', Title: 'Old', PrimaryLocation: 'Dubai', PrimaryLocationCountry: 'AE', PostedDate: '2020-01-01' },
  { Id: '4', Title: 'Stored', PrimaryLocation: 'Field Base', PrimaryLocationCountry: 'SA', PostedDate: today },
  { Id: '5', Title: 'Unreadable', PrimaryLocation: 'Doha, Qatar', PrimaryLocationCountry: 'QA', PostedDate: today },
] }] }]);
routes.push([/Details\?.*%221%22/, { items: [{ JobSchedule: 'Part time', ExternalDescriptionStr: '<p>Leads care</p>', ExternalQualificationsStr: '<p>5 years</p>', ExternalPostedEndDate: '2027-01-10T20:00:00+00:00', Category: 'Medical' }] }]);
store.set('ora:seha:4', { paragraphs: ['kept text'], expires: '', type: 'دوام كامل' });
{
  const { rows, meta } = await A.oracle({ org: 'seha', host: 'h.example', site: 'CX_1', name: 'SEHA' });
  assert.deepEqual(rows.map((r) => r.externalId), ['ora:seha:1', 'ora:seha:4']);
  assert.deepEqual([rows[0].title, rows[0].expires, rows[0].type, rows[0].paragraphs, rows[0].department], ['Nurse & Midwife', '2027-01-10', 'دوام جزئي', ['Leads care', '5 years'], 'Medical']);
  assert.equal(rows[0].applyUrl, 'https://h.example/hcmUI/CandidateExperience/en/sites/CX_1/job/1');
  assert.equal(rows[1].location, 'Field Base, Saudi Arabia');
  assert.equal(meta.withoutText, 1);
  assert.ok(!('ref' in rows[0]) && !calls.some((u) => u.includes('%224%22')));
}

// Teamtailor: the Gulf location is picked when the ad lists several, CDATA and entities are read, no date is invented
routes.push([/teamtailor\.com\/jobs\.rss/, (u) => (/page=1$/.test(u) ? `<rss><channel><title>x</title><item><title>Buyer &amp; Planner</title><description>&lt;p&gt;Buys &lt;/p&gt;&lt;p&gt;Plans&lt;/p&gt;</description><pubDate>Mon, 21 Dec 2026 01:52:47 +0400</pubDate><link>https://careers.x.com/jobs/77-buyer</link><remoteStatus>hybrid</remoteStatus><company_name>X</company_name><tt:locations><tt:location><tt:name>HQ</tt:name><tt:city>Paris</tt:city><tt:country>France</tt:country></tt:location><tt:location><tt:name>Riyadh</tt:name><tt:city>Riyadh</tt:city><tt:country>Saudi Arabia</tt:country></tt:location></tt:locations></item></channel></rss>` : '<rss></rss>')]);
{
  const { rows } = await A.teamtailor({ org: 'x' });
  assert.deepEqual([rows.length, rows[0].title, rows[0].location, rows[0].posted, rows[0].remote, rows[0].company, rows[0].paragraphs], [1, 'Buyer & Planner', 'Riyadh, Saudi Arabia', '2026-12-20', false, 'X', ['Buys', 'Plans']]);
}

// Zoho: list from the careers page, text and opening date from the ad page
routes.push([/zohorecruit\.com\/jobs\/Careers\/9$/, "x var jobs = JSON.parse('[{\\x22Job_Description\\x22:\\x22<div>Runs pumps\\\\nand tanks<\\\\\\/div>\\x22,\\x22Qualification\\x22:[\\x22High School\\x22],\\x22Minimum_Work_Experience\\x22:5,\\x22Date_Opened\\x22:\\x222026\\-12\\-16\\x22}]'); y"]);
routes.push([/zohorecruit\.com\/jobs\/Careers$/, '<input type="hidden" value="[{&#34;id&#34;:&#34;9&#34;,&#34;Posting_Title&#34;:&#34;Technician&#34;,&#34;City&#34;:&#34;Muscat&#34;,&#34;Country&#34;:&#34;Sultanate of Oman&#34;,&#34;Publish&#34;:true},{&#34;id&#34;:&#34;10&#34;,&#34;Posting_Title&#34;:&#34;Clerk&#34;,&#34;City&#34;:&#34;Pune&#34;,&#34;Country&#34;:&#34;India&#34;}]" id="jobs">']);
{
  const { rows } = await A.zoho({ org: 'g', name: 'G' });
  assert.deepEqual([rows.length, rows[0].location, rows[0].posted, rows[0].paragraphs], [1, 'Muscat, Oman', '2026-12-16', ['Runs pumps and tanks', 'Qualification: High School', 'Minimum work experience: 5 years']]);
}

// Workday: the country comes from the ad itself
routes.push([/\/wday\/cxs\/t\/s\/jobs$/, (u, init) => ({ jobPostings: JSON.parse(init.body).searchText === 'Kuwait' ? [{ title: 'Chef', externalPath: '/job/Hotel-Kuwait/Chef_R1', locationsText: 'Hotel Kuwait' }, { title: 'Cook', externalPath: '/job/Paris/Cook_R2', locationsText: 'Paris' }] : [] })]);
routes.push([/\/wday\/cxs\/t\/s\/job\/Hotel-Kuwait/, { jobPostingInfo: { jobDescription: '<p>Cooks</p>', startDate: today, endDate: '2027-01-08', location: 'Hotel', timeType: 'Full time', jobRequisitionLocation: { country: { alpha2Code: 'KW' } } } }]);
{
  const { rows } = await A.workday({ org: 't', host: 'w.example', site: 's', name: 'T' });
  assert.deepEqual([rows.length, rows[0].externalId, rows[0].location, rows[0].expires, rows[0].applyUrl], [1, 'wd:t:R1', 'Hotel, Kuwait', '2027-01-08', 'https://w.example/s/job/Hotel-Kuwait/Chef_R1']);
}
console.log('extra adapters tests passed');
