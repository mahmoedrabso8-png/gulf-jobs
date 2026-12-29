// UAE jobs in English: /en/uae/, one page per emirate or city and one per field. They list the same ads as the
// Arabic pages and link to the same job pages, where the employer's English text is shown in full.
import fs from 'node:fs';
import path from 'node:path';

const AE = 'الإمارات';
// One page size for both languages, and one naming/count function for both. build.mjs imports these so the Arabic
// and English series cannot drift apart: page N of one is always page N of the other. Main's decision, 29 Dec 2026.
export const enPageName = (slug, n) => (n === 1 ? `${slug}.html` : slug === 'index' ? `p${n}.html` : `${slug}-p${n}.html`);
export const enPageCount = (n, perPage) => Math.max(1, Math.ceil(n / perPage));
// The newest 300 of each list. Only the first page is meant for search; the rest are for browsing.
const MAX_PAGES = 5;
const FIELD = { tech: 'IT & Software', engineering: 'Engineering', sales: 'Sales', marketing: 'Marketing', finance: 'Accounting & Finance', design: 'Design', healthcare: 'Healthcare', logistics: 'Logistics & Supply Chain', education: 'Education', hospitality: 'Hotel & Hospitality', admin: 'Admin & Secretarial', hr: 'HR', beauty: 'Beauty', other: 'Other' };
const TYPE = { 'دوام كامل': 'Full-time', 'دوام جزئي': 'Part-time', 'عقد': 'Contract', 'تدريب': 'Internship', 'عن بعد': 'Remote' };

// Arabic page file -> English page file, for every English page that will exist.
export function uaeEnglish({ jobs, CITY_SLUG, COMBO }) {
  const list = jobs.filter((j) => j.country === AE && !j.closed && (j.lang === 'en' || j.own));
  const cities = [...CITY_SLUG].filter(([c]) => jobs.find((j) => j.city === c)?.country === AE)
    .map(([c, slug]) => ({ slug, ar: `city/${slug}.html`, list: list.filter((j) => j.city === c) })).filter((x) => x.list.length >= 5);
  const fields = [...COMBO].filter(([k]) => k.startsWith(AE + '|'))
    .map(([k, sl]) => { const id = k.split('|')[1]; return { slug: id, ar: `hub/${sl}.html`, list: list.filter((j) => j.category === id) }; }).filter((x) => x.list.length >= 5);
  const by = (a, b) => b.list.length - a.list.length;
  const pairs = new Map([['country/uae.html', 'en/uae/index.html'], ...[...cities, ...fields].map((x) => [x.ar, `en/uae/${x.slug}.html`])]);
  return { list, fullCount: jobs.filter((j) => j.country === AE && !j.closed).length, cities: cities.sort(by), fields: fields.sort(by), pairs };
}

export function buildUaeEnglish({ uae, page, esc, site, OUT, CITY_EN, TODAY, addDays, hueOf, initials, perPage = 60, provenance = '' }) {
  const urls = [];
  if (!uae.list.length) return urls;
  fs.mkdirSync(path.join(OUT, 'en', 'uae'), { recursive: true });
  const cityEn = (j) => CITY_EN[j.city] || '';
  const enDate = (iso) => (iso ? new Date(iso + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }) : '');
  const nameOf = (x) => (x.ar.startsWith('city/') ? Object.values(CITY_EN).find((n) => n.toLowerCase().replace(/\s+/g, '-') === x.slug) || x.slug : FIELD[x.slug] || x.slug);
  // Newest first; the ads written here by hand lead, as they did on the site they came from.
  const order = (l) => [...l].sort((a, b) => (b.own ? 1 : 0) - (a.own ? 1 : 0) || String(b.posted).localeCompare(String(a.posted)));
  const card = (j) => `<article class="job-card">
    <div class="job-card__head"><div class="avatar" style="--h:${hueOf(j.company)}" aria-hidden="true">${esc(initials(j.company))}</div>
      <div class="job-card__title"><h3><a href="../../jobs/${j.id}.html">${esc(j.title)}</a></h3></div>${j.posted && j.posted >= addDays(TODAY, -1) ? '<span class="badge-new">New</span>' : ''}</div>
    <p class="job-card__meta">${esc(j.company)}${cityEn(j) ? `<span class="dot"></span>${esc(cityEn(j))}` : ''}</p>
    <div class="job-card__tags"><span class="tag tag--brand">${esc(FIELD[j.category] || 'Other')}</span>${TYPE[j.type] ? `<span class="tag">${TYPE[j.type]}</span>` : ''}</div>
    <div class="job-card__foot"><span class="posted">${j.posted ? enDate(j.posted) : j.checked ? 'Checked ' + enDate(j.checked) : ''}</span><a class="cta-link" href="${esc(j.applyUrl)}" target="_blank" rel="noopener nofollow">Apply on employer site ↗</a></div>
  </article>`;
  const links = (l) => l.map((x) => `<a href="${x.slug}.html">${esc(nameOf(x))} (${x.list.length})</a>`).join(' · ');
  const browse = `<div class="panel google-anno-skip"><h2>Browse UAE jobs</h2><p class="hub-links"><b>By emirate or city:</b> <a href="index.html">All UAE (${uae.list.length})</a> · ${links(uae.cities)}</p><p class="hub-links"><b>By field:</b> ${links(uae.fields)}</p></div>`;
  const guides = `<div class="panel google-anno-skip"><h2>Before you apply</h2><p class="hub-links"><a href="../articles/uae-job-offer-contract-work-permit.html">UAE job offer, contract and work permit</a> · <a href="../articles/uae-end-of-service-gratuity.html">End-of-service gratuity</a> · <a href="../walk-in/dubai.html">Walk-in interviews in Dubai</a> · <a href="../articles/how-to-write-a-cv.html">How to write a CV</a> · <a href="../guides/job-ad-terms.html">Job ad terms explained</a></p></div>`;
  // Search runs over the index the Arabic home page already uses; it is fetched on the first search only.
  const search = `<form class="panel google-anno-skip" id="enSearch" role="search" onsubmit="return false" style="display:flex;gap:10px;flex-wrap:wrap;margin-top:20px"><input type="search" id="enQ" aria-label="Search UAE jobs" placeholder="Search job title, company or city" style="flex:1 1 220px;font-size:16px;padding:12px 14px;border:1px solid var(--line);border-radius:12px;background:transparent;color:inherit" /><button class="btn" type="submit">Search</button><p id="enMsg" class="muted-note" aria-live="polite" style="flex-basis:100%;margin:0" hidden></p></form><div class="jobs-grid" id="enRes" style="min-height:0"></div>`;
  const script = `<script>(function(){var CITY=${JSON.stringify(CITY_EN).replace(/</g, '\\u003c')},idx,f=document.getElementById('enSearch'),q=document.getElementById('enQ'),m=document.getElementById('enMsg'),r=document.getElementById('enRes');
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
f.addEventListener('submit',function(){var w=q.value.toLowerCase().trim().split(/\\s+/).filter(Boolean);r.textContent='';m.hidden=false;if(!w.length){m.hidden=true;return}m.textContent='Searching…';
(idx||(idx=fetch('/jobs-index.json').then(function(x){if(!x.ok)throw 0;return x.json()}))).then(function(d){var a=d.filter(function(j){if(j.k!=='${AE}'||(j.a!=='en'&&j.i.indexOf('curated-')!==0))return false;var s=(j.t+' '+j.c+' '+(CITY[j.l]||'')).toLowerCase();return w.every(function(x){return s.indexOf(x)>=0})});
m.textContent=a.length?(a.length+' UAE jobs found'+(a.length>60?', showing the first 60':'')):'No UAE jobs match. Try a shorter word.';
a.slice(0,60).forEach(function(j){var c=el('article','job-card'),h=el('h3'),l=el('a','',j.t);l.href='/jobs/'+j.i;h.appendChild(l);c.appendChild(h);c.appendChild(el('p','job-card__meta',j.c+(CITY[j.l]?' · '+CITY[j.l]:'')));r.appendChild(c)})}).catch(function(){idx=null;m.textContent='Search is not available right now. Please try again.'})})})();</script>`;

  const build = ({ slug, list, h1, title, desc, intro, arUrl, crumb, label, arabicLabel, full = false }) => {
    // full: the main UAE list runs the whole series, so it pairs page for page with the Arabic hub. The emirate and
    // field lists keep the newest 300, because they are browsing aids rather than the page search lands on.
    const all = order(list), shown = full ? all : all.slice(0, perPage * MAX_PAGES), np = enPageCount(shown.length, perPage);
    const name = (n) => enPageName(slug, n), url = `${site.baseUrl}/en/uae/${name(1)}`;
    const arName = (n) => (n === 1 ? arUrl : arUrl.replace(/\.html$/, `-p${n}.html`));
    const comps = Object.entries(list.reduce((m, j) => { m[j.company] = (m[j.company] || 0) + 1; return m; }, {})).sort((a, b) => b[1] - a[1]);
    for (let pg = 1; pg <= np; pg++) {
      const first = pg === 1, part = shown.slice((pg - 1) * perPage, pg * perPage);
      const pager = np > 1 ? `<nav class="pager" aria-label="Pages" style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:24px 0">${Array.from({ length: np }, (_, i) => i + 1).map((n) => (n === pg ? `<b class="btn btn--primary" aria-current="page">${n}</b>` : `<a class="btn" href="${name(n)}">${n}</a>`)).join('')}</nav>` : '';
      const body = `<main><section class="job-hero"><div class="container"><div class="breadcrumb">${crumb ? `<a href="index.html">UAE jobs</a> / ${esc(crumb)}` : 'UAE jobs'}</div><h1>${esc(h1)}${first ? '' : ` – page ${pg}`}</h1>
<div class="job-hero__meta"><span>${label || `${list.length} openings`}</span><span>·</span><span>${comps.length} employers</span><span>·</span><span>Updated ${enDate(TODAY)}</span><span>·</span><a href="${arUrl}" lang="ar" dir="rtl" style="color:#fff;text-decoration:underline">${arabicLabel || 'العربية'}</a></div></div></section>
<div class="container">${first && !crumb ? search : ''}${first ? `<div class="panel google-anno-skip" style="margin-top:20px"><p>${esc(intro)}</p><p><b>Hiring most:</b> ${comps.slice(0, 8).map(([c, n]) => `${esc(c)} (${n})`).join(', ')}</p></div>` : ''}${first && !crumb ? browse : ''}${first && !crumb ? provenance : ''}
<div class="jobs-grid" style="margin-top:20px">${part.map(card).join('\n')}</div>${pager}${pg === np && all.length > shown.length ? `<p class="muted-note" style="text-align:center">These are the newest ${shown.length} of ${all.length}. <a href="${arUrl}">See all of them on the Arabic page</a>.</p>` : ''}
${first && !crumb ? '' : browse}${guides}</div></main>${first && !crumb ? script : ''}`;
      const crumbs = [{ '@type': 'ListItem', position: 1, name: 'UAE jobs', item: `${site.baseUrl}/en/uae/index.html` }, ...(crumb ? [{ '@type': 'ListItem', position: 2, name: crumb, item: url }] : [])];
      const jsonld = first ? [{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs }, { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: part.slice(0, 20).map((j, i) => ({ '@type': 'ListItem', position: i + 1, url: `${site.baseUrl}/jobs/${j.id}.html`, name: j.title })) }] : null;
      const self = `${site.baseUrl}/en/uae/${name(pg)}`;
      // hreflang only on the head pages: the two hubs are the same section in two languages there. The paginated
      // pages are slices of two differently filtered lists, so declaring page N an alternate of page N would be
      // claiming a translation that does not exist (Main, 29 Dec 2026). They keep self-canonical and prev/next.
      const alternates = first ? [{ hreflang: 'ar', href: arName(1) }, { hreflang: 'en', href: self }, { hreflang: 'x-default', href: self }] : [];
      fs.writeFileSync(path.join(OUT, 'en', 'uae', name(pg)), page({ title: first ? title : `${h1}: page ${pg} | ${site.brand.nameEn}`, desc: first ? desc : `Page ${pg} of ${np}. ${desc}`, body, rel: '../../', canonical: self, jsonld, lang: 'en', noindex: !first && !full,
        alternates,
        relPrev: pg > 1 ? `${site.baseUrl}/en/uae/${name(pg - 1)}` : '',
        relNext: pg < np ? `${site.baseUrl}/en/uae/${name(pg + 1)}` : '' }));
    }
    urls.push(url);
  };
  const ar = (f) => `${site.baseUrl}/${f}`;
  build({ slug: 'index', list: uae.list, arUrl: ar('country/uae.html'), full: true, h1: 'Jobs in the UAE Today',
    label: `${uae.list.length} openings written in English`, arabicLabel: `العربية — all ${(uae.fullCount || uae.list.length).toLocaleString('en')}`,
    title: `Jobs in UAE Today: ${uae.list.length} Openings in Dubai & Abu Dhabi | ${site.brand.nameEn}`,
    desc: `${uae.list.length} jobs in the UAE from employers' own career pages: Dubai, Abu Dhabi, Sharjah and more. Refreshed through the day, with a direct link to apply.`,
    intro: 'Openings published on employers\' and recruiters\' own career pages, collected through the day. Every card links to the employer\'s page, where you apply.' });
  for (const x of uae.cities) { const n = nameOf(x); build({ ...x, arUrl: ar(x.ar), crumb: `Jobs in ${n}`, h1: `Jobs in ${n} Today`,
    title: `Jobs in ${n} Today: ${x.list.length} Openings | ${site.brand.nameEn}`,
    desc: `${x.list.length} jobs in ${n}, UAE, from employers' own career pages, with a direct link to apply on each one. Refreshed through the day.`,
    intro: `Openings in ${n} published on employers' and recruiters' own career pages. Each card links to the page where you apply.` }); }
  for (const x of uae.fields) { const n = nameOf(x), h = x.slug === 'other' ? 'Other Jobs in the UAE' : `${n} Jobs in the UAE`; build({ ...x, arUrl: ar(x.ar), crumb: h, h1: h,
    title: `${h}: ${x.list.length} Openings | ${site.brand.nameEn}`,
    desc: `${x.list.length} ${x.slug === 'other' ? 'jobs in other fields' : n + ' jobs'} in Dubai, Abu Dhabi and the other emirates, from employers' own career pages, with a direct link to apply.`,
    intro: `${x.slug === 'other' ? 'Jobs that do not fit one field' : n + ' jobs'} across the UAE, from employers' and recruiters' own career pages. Each card links to the page where you apply.` }); }
  return urls;
}
