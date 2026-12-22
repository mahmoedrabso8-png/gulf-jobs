// Employer career sites on Oracle Recruiting, Teamtailor, Zoho Recruit and Workday.
// Each adapter returns rows in the shape ingest.mjs expects, or { rows, meta }. The public endpoints are the ones
// the employers' own career pages call; only sites whose robots.txt allows the pages we link to are listed in
// data/sources.json. Tested with canned responses in scripts/adapters-extra.test.mjs.

const GULF = { AE: 'United Arab Emirates', SA: 'Saudi Arabia', KW: 'Kuwait', QA: 'Qatar', BH: 'Bahrain', OM: 'Oman' };
const GULF_NAME = /\b(united arab emirates|uae|saudi arabia|ksa|kuwait|qatar|bahrain|oman)\b/i;
const UA = 'GulfJobsAggregator/1.0 (+https://github.com/mahmoedrabso8-png/gulf-jobs)';

// A JavaScript string literal's content (\x22, \-, \/, \n ...) back to text.
export const unescapeJs = (s) => String(s).replace(/\\(?:x([0-9a-f]{2})|u([0-9a-f]{4})|([\s\S]))/gi, (_, x, u, c) => (x || u ? String.fromCharCode(parseInt(x || u, 16)) : ({ n: '\n', r: '\r', t: '\t', b: '\b', f: '\f' }[c] ?? c)));

export const place = (city, country) => {
  const c = String(city || '').trim(), k = String(country || '').trim();
  return !k || c.toLowerCase().includes(k.toLowerCase()) ? c || k : c ? `${c}, ${k}` : k;
};

export function extraAdapters({ toParagraphs: splitParagraphs, unescapeHtml, normType, cachedText, tooOld, fetchImpl = fetch }) {
  // In HTML a line break in the source is only a space; these systems wrap their markup, and splitting there
  // would break sentences in two.
  const toParagraphs = (h) => splitParagraphs(/<\w|&lt;\w/.test(h) ? String(h).replace(/\s*[\r\n]+\s*/g, ' ') : h);
  const request = async (url, { timeoutMs = 25000, json = true, ...init } = {}) => {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      const res = await fetchImpl(url, { ...init, signal: ctrl.signal, headers: { 'user-agent': UA, ...(init.headers || {}) } });
      if (!res.ok) throw new Error(`${res.status} ${res.statusText || ''}`.trim());
      return json ? await res.json() : await res.text();
    } finally { clearTimeout(t); }
  };

  // Fills paragraphs (and expires) from the last build when we have them, else from the ad's own page. A row
  // whose text could not be read is left out of this run: the next run asks for it again.
  const withDetails = async (rows, meta, load) => {
    const work = [];
    for (const r of rows) {
      const c = cachedText(r.externalId);
      if (c) Object.assign(r, { paragraphs: c.paragraphs, expires: c.expires || r.expires || '', type: c.type || r.type, posted: r.posted || c.posted || '' });
      else work.push(r);
    }
    let next = 0, fails = 0;
    await Promise.all(Array.from({ length: 4 }, async () => {
      while (next < work.length && fails < 8) {
        const r = work[next++];
        try { Object.assign(r, await load(r)); meta.details++; fails = 0; } catch { meta.httpErr++; fails++; }
      }
    }));
    if (fails >= 8) meta.truncated = true;
    const ready = rows.filter((r) => (r.paragraphs || []).length);
    meta.withoutText = rows.length - ready.length;
    return ready.map(({ ref, ...r }) => r);
  };
  const newMeta = () => ({ totalFound: 0, gulfFound: 0, details: 0, httpErr: 0, truncated: false });

  return {
    // src: { org: short key, host, site, name }
    async oracle(src) {
      const meta = newMeta();
      const api = `https://${src.host}/hcmRestApi/resources/latest`;
      const list = [];
      const PAGE = 200;
      for (let off = 0; off < 3000; off += PAGE) {
        const d = await request(`${api}/recruitingCEJobRequisitions?onlyData=true&expand=requisitionList.secondaryLocations&finder=findReqs;siteNumber=${src.site},limit=${PAGE},offset=${off},sortBy=POSTING_DATES_DESC`);
        const it = (d.items || [])[0] || {};
        const got = it.requisitionList || [];
        meta.totalFound = it.TotalJobsCount || meta.totalFound;
        list.push(...got);
        if (!got.length || list.length >= meta.totalFound) break;
      }
      const seen = new Set();
      const rows = [];
      for (const j of list) {
        if (seen.has(j.Id)) continue;
        seen.add(j.Id);
        const spots = [[j.PrimaryLocation, j.PrimaryLocationCountry], ...(j.secondaryLocations || []).map((l) => [l.Name, l.CountryCode])].filter(([, cc]) => GULF[cc]);
        if (!spots.length || tooOld(j.PostedDate)) continue;
        rows.push({
          externalId: `ora:${src.org}:${j.Id}`, ref: j.Id,
          title: unescapeHtml(j.Title || '').trim(), company: src.name,
          location: [...new Set(spots.map(([n, cc]) => place(n, GULF[cc])))].join(' / '),
          department: j.JobFamily || j.JobFunction || '',
          remote: j.WorkplaceTypeCode === 'ORA_REMOTE', type: normType(j.JobSchedule, false),
          posted: String(j.PostedDate || '').slice(0, 10), expires: '',
          applyUrl: `https://${src.host}/hcmUI/CandidateExperience/en/sites/${src.site}/job/${j.Id}`,
          paragraphs: [], salary: '',
        });
      }
      meta.gulfFound = rows.length;
      return { meta, rows: await withDetails(rows, meta, async (r) => {
        const d = await request(`${api}/recruitingCEJobRequisitionDetails?expand=all&onlyData=true&finder=ById;Id=%22${encodeURIComponent(r.ref)}%22,siteNumber=${src.site}`);
        const x = (d.items || [])[0] || {};
        return {
          paragraphs: ['ExternalDescriptionStr', 'ExternalResponsibilitiesStr', 'ExternalQualificationsStr', 'CorporateDescriptionStr'].flatMap((k) => (x[k] ? toParagraphs(x[k]) : [])),
          expires: String(x.ExternalPostedEndDate || '').slice(0, 10),
          type: normType(x.JobSchedule, r.remote),
          department: r.department || x.Category || x.JobFunction || '',
        };
      }) };
    },

    async teamtailor(src) {
      const meta = newMeta();
      const rows = [];
      const seen = new Set();
      const tag = (s, t) => { const m = s.match(new RegExp(`<${t}>([\\s\\S]*?)</${t}>`)); return m ? unescapeHtml(m[1].replace(/^\s*<!\[CDATA\[|\]\]>\s*$/g, '')).trim() : ''; };
      for (let page = 1; page <= 10; page++) {
        const xml = await request(`https://${src.org}.teamtailor.com/jobs.rss?per_page=200&page=${page}`, { json: false, timeoutMs: 40000 });
        const items = xml.match(/<item>[\s\S]*?<\/item>/g) || [];
        let fresh = 0;
        for (const it of items) {
          const link = tag(it, 'link');
          const id = (link.match(/\/jobs\/(\d+)/) || [])[1];
          if (!id || seen.has(id)) continue;
          seen.add(id); fresh++;
          const head = it.replace(/<description>[\s\S]*?<\/description>/, '');
          const spots = (head.match(/<tt:location>[\s\S]*?<\/tt:location>/g) || []).map((l) => place(tag(l, 'tt:city') || tag(l, 'tt:name'), tag(l, 'tt:country') || ''));
          const gulf = spots.filter((l) => GULF_NAME.test(l));
          const remote = tag(head, 'remoteStatus') === 'fully';
          const when = new Date(tag(head, 'pubDate'));
          rows.push({
            externalId: `tt:${src.org}:${id}`,
            title: tag(head, 'title'), company: src.name || tag(head, 'company_name'),
            location: [...new Set(gulf.length ? gulf : spots.slice(0, 1))].join(' / '),
            department: tag(head, 'tt:department'), type: normType('', remote), remote,
            posted: Number.isNaN(+when) ? '' : when.toISOString().slice(0, 10),
            applyUrl: link, paragraphs: toParagraphs((it.match(/<description>([\s\S]*?)<\/description>/) || [])[1] || ''), salary: '',
          });
        }
        if (items.length < 200 || !fresh) break;
      }
      meta.totalFound = rows.length;
      meta.gulfFound = rows.filter((r) => GULF_NAME.test(r.location)).length;
      return { rows, meta };
    },

    async zoho(src) {
      const meta = newMeta();
      const base = `https://${src.org}.zohorecruit.com/jobs/Careers`;
      const html = await request(base, { json: false, timeoutMs: 40000 });
      const attr = (html.match(/value="([^"]*)"[^>]*\bid="jobs"/) || html.match(/\bid="jobs"[^>]*value="([^"]*)"/) || [])[1];
      if (!attr) throw new Error('job list not found on the careers page');
      const list = JSON.parse(unescapeHtml(attr)).filter((j) => j && j.id && j.Publish !== false);
      meta.totalFound = list.length;
      const rows = list.filter((j) => GULF_NAME.test(j.Country || '') || /\b(dubai|abu dhabi|riyadh|jeddah|doha|muscat|manama)\b/i.test(j.City || '')).map((j) => ({
        externalId: `zo:${src.org}:${j.id}`, ref: j.id,
        title: String(j.Posting_Title || j.Job_Opening_Name || '').trim(), company: src.name,
        location: place(j.City, String(j.Country || '').replace(/^(Sultanate|Kingdom|State) of /i, '')),
        department: j.Units || j.Industry || '', type: normType(j.Job_Type, !!j.Remote_Job), remote: !!j.Remote_Job,
        posted: '', applyUrl: `${base}/${j.id}`, paragraphs: [], salary: '',
      }));
      meta.gulfFound = rows.length;
      const ready = await withDetails(rows, meta, async (r) => {
        const page = await request(r.applyUrl, { json: false, timeoutMs: 40000 });
        const lit = (page.match(/var jobs\s*=\s*JSON\.parse\('((?:[^'\\]|\\[\s\S])*)'\)/) || [])[1];
        if (!lit) throw new Error('job data not found');
        const x = JSON.parse(unescapeJs(lit))[0] || {};
        const years = x.Minimum_Work_Experience;
        const q = [].concat(x.Qualification || []).filter(Boolean).join(', ');
        return {
          paragraphs: [...toParagraphs(x.Job_Description || ''), ...(q ? [`Qualification: ${q}`] : []), ...(years ? [`Minimum work experience: ${years} years`] : [])],
          posted: /^\d{4}-\d{2}-\d{2}/.test(x.Date_Opened || '') ? x.Date_Opened.slice(0, 10) : '',
        };
      });
      return { meta, rows: ready };
    },

    // src: { org: tenant, host, site, name }
    async workday(src) {
      const meta = newMeta();
      const api = `https://${src.host}/wday/cxs/${src.org}/${src.site}`;
      const found = new Map();
      for (const term of ['Dubai', 'Abu Dhabi', 'United Arab Emirates', 'Riyadh', 'Jeddah', 'Saudi Arabia', 'Doha', 'Qatar', 'Kuwait', 'Bahrain', 'Oman']) {
        for (let off = 0; off < 200; off += 20) {
          const d = await request(`${api}/jobs`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ appliedFacets: {}, limit: 20, offset: off, searchText: term }) });
          const got = d.jobPostings || [];
          let hits = 0;
          for (const j of got) {
            const where = `${j.locationsText || ''} ${decodeURIComponent((j.externalPath || '').split('/')[2] || '').replace(/-/g, ' ')}`;
            if (GULF_NAME.test(where) || /\b(dubai|abu dhabi|sharjah|riyadh|jeddah|khobar|dammam|doha|manama|muscat)\b/i.test(where)) { hits++; found.set(j.externalPath, j); }
          }
          if (got.length < 20 || !hits) break;
        }
      }
      const rows = [...found.values()].map((j) => ({
        externalId: `wd:${src.org}:${String(j.externalPath).split('_').pop()}`, ref: j.externalPath,
        title: j.title, company: src.name, location: '', department: '', type: '', remote: false, posted: '', expires: '',
        applyUrl: `https://${src.host}/${src.site}${j.externalPath}`, paragraphs: [], salary: '',
      }));
      meta.totalFound = rows.length;
      // The country and the dates are only on the ad itself, so nothing here is reused from the last build.
      const out = [];
      for (const r of rows) {
        try {
          const x = (await request(api + r.ref)).jobPostingInfo || {};
          meta.details++;
          const cc = x.jobRequisitionLocation?.country?.alpha2Code || '';
          const where = place(x.location, GULF[cc] || x.country?.descriptor);
          if (!GULF_NAME.test(where) || tooOld(x.startDate)) continue;
          const { ref, ...row } = r;
          out.push({ ...row, location: where, type: normType(x.timeType, x.remoteType === 'Remote'), remote: x.remoteType === 'Remote', posted: x.startDate || '', expires: x.endDate || '', paragraphs: toParagraphs(x.jobDescription || '') });
        } catch { meta.httpErr++; }
      }
      meta.gulfFound = out.length;
      return { rows: out, meta };
    },
  };
}
