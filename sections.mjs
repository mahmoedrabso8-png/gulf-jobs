import fs from 'node:fs';
import path from 'node:path';
import { scholarships, SCH_UPDATED } from './data/scholarships.mjs';
import { visas, VISA_UPDATED } from './data/visas.mjs';

const STATUS = { open: ['مفتوحة / موعد معلن', 'badge--ok'], closed: ['أُغلقت', 'badge--closed'], tbd: ['الموعد لم يُعلن بعد', 'badge--tbd'] };


const SEO = {
  'turkiye-burslari': ['منحة تركيا الممولة بالكامل: الشروط وموعد التقديم', 'منحة تركيا Türkiye Scholarships الممولة بالكامل: بكالوريوس وماجستير ودكتوراه، المزايا والشروط وفترة التقديم 10 يناير حتى 20 فبراير. المصدر الرسمي.'],
  'chevening': ['منحة تشيفنينج الممولة بالكامل: الشروط والموعد', 'منحة تشيفنينج Chevening البريطانية الممولة بالكامل للماجستير: الشروط وخبرة العمل المطلوبة وحالة التقديم لمصر. المصدر الرسمي، وآخر تحديث 28-11-2026.'],
  'stipendium-hungaricum': ['منحة المجر Stipendium Hungaricum: الشروط والموعد', 'منحة المجر Stipendium Hungaricum المجانية الرسوم: بكالوريوس وماجستير ودكتوراه، ومصر ضمن الدول المرسِلة. موعد 2027/2028 لم يُعلن بعد، والمصدر رسمي.'],
  'swedish-institute-global-professionals': ['منحة السويد للماجستير الممولة بالكامل: الشروط والموعد', 'منحة المعهد السويدي للماجستير الممولة بالكامل: رسوم دراسة وراتب 12,000 كرونة. تقديم من 8 إلى 24 فبراير 2027، ومصر ضمن الدول المؤهلة. المصدر الرسمي.'],
  'global-korea-scholarship-undergraduate': ['منحة كوريا الجنوبية الممولة بالكامل للبكالوريوس', 'المنحة الكورية الحكومية GKS للبكالوريوس: تذكرة وسنة لغة ورسوم وبدل شهري. شروط العمر والمعدل، ومسار السفارة 2027 أُغلق 30 سبتمبر 2026. المصدر الرسمي.'],
  'mext-japan': ['منحة اليابان MEXT: الشروط وموعد التقديم', 'منحة الحكومة اليابانية MEXT: إعفاء من الرسوم وتذكرة طيران، وشروط العمر لكل مستوى. التقديم عبر السفارة اليابانية والموعد يحدده كل بلد. المصدر رسمي.'],
  'daad-master-scholarship': ['منحة ألمانيا DAAD للماجستير: الشروط والموعد', 'منحة DAAD الألمانية للماجستير: 992 يورو شهريًا وبدل دراسة 460 يورو سنويًا، وشروط الشهادة واللغة. التقديم يفتح 1 يونيو، والمصدر الرسمي.'],
  'erasmus-mundus-joint-masters': ['منح إيراسموس موندوس الممولة للماجستير: المواعيد', 'منح إيراسموس موندوس للماجستير المشترك في أوروبا: منح كاملة لأفضل المتقدمين من كل العالم. لكل برنامج موعده الخاص، والتقديم مباشر. المصدر الرسمي.']
};
const VSEO = {
  'canada': ['تأشيرة كندا: الزيارة والدراسة والرسوم والتقديم الرسمي', 'تأشيرة كندا للزيارة وتصريح الدراسة: المستندات المطلوبة، رسوم المعالجة 100 دولار كندي والبصمة 85 دولارًا، والتقديم عبر بوابة IRCC الرسمية. آخر تحديث 28-11-2026.'],
  'uk': ['تأشيرة بريطانيا: الزيارة والدراسة والعمل والرسوم', 'تأشيرة بريطانيا: رسوم الزائر 135 جنيهًا والطالب 558 جنيهًا والعامل الماهر من 819 جنيهًا، مع الشروط والتقديم عبر GOV.UK الرسمي. آخر تحديث 28-11-2026.'],
  'germany': ['تأشيرة ألمانيا: شنغن والدراسة والعمل والبطاقة الزرقاء', 'تأشيرة ألمانيا: رسم شنغن 90 يورو والتأشيرة الوطنية 75 يورو، وشروط تأشيرة العمل والبطاقة الزرقاء والطالب، من الخارجية الألمانية. آخر تحديث 28-11-2026.'],
  'saudi-arabia': ['تأشيرة السعودية السياحية eVisa: الشروط والتقديم', 'التأشيرة السياحية الإلكترونية للسعودية eVisa: صلاحية سنة وإقامة حتى 90 يومًا، وشروط جواز السفر وخطوات التقديم من البوابة الرسمية. آخر تحديث 28-11-2026.']
};

export function buildSections({ page, esc, AD, site, OUT }) {
  const urls = [];
  const brand = site.brand.nameAr;
  const crumb = (items) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) });
  const srcList = (a, date) => `<h2>المصادر الرسمية</h2><ul class="sources">${a.sources.map((x) => `<li><a href="${x.url}" target="_blank" rel="noopener nofollow">${esc(x.name)}</a></li>`).join('')}</ul><p class="article-meta">آخر تحديث: ${date}. راجعنا الصفحات الرسمية في هذا التاريخ. المعلومات قد تتغير، فاعتمد دائمًا على الرابط الرسمي قبل التقديم.</p>`;
  const write = (rel, file, html) => { fs.mkdirSync(path.dirname(path.join(OUT, file)), { recursive: true }); fs.writeFileSync(path.join(OUT, file), html); };

  // ---------- المنح ----------
  fs.mkdirSync(path.join(OUT, 'scholarships'), { recursive: true });
  for (const s of scholarships) {
    const url = `${site.baseUrl}/scholarships/${s.slug}.html`;
    const h1 = s.fully ? `${s.name}: منحة ممولة بالكامل، الشروط وموعد التقديم` : `${s.name}: الشروط وموعد التقديم`;
    const [stl, scls] = STATUS[s.deadline.status];
    const body = `<main>
<section class="job-hero"><div class="container"><div class="breadcrumb"><a href="../index.html">الرئيسية</a> / <a href="index.html">منح دراسية</a></div>
<h1>${esc(h1)}</h1><p class="article-meta">آخر تحديث: <bdi>${SCH_UPDATED}</bdi> · المصدر: الجهة الرسمية</p></div></section>
<div class="container"><div class="panel prose wide">
<table class="facts"><tbody>
<tr><th>الدولة</th><td>${esc(s.country)}</td></tr>
<tr><th>المستوى</th><td>${s.levels.map(esc).join('، ')}</td></tr>
<tr><th>التمويل</th><td>${esc(s.funding)}</td></tr>
<tr><th>للمصريين</th><td>${esc(s.egypt)}</td></tr>
<tr><th>الموعد النهائي</th><td><span class="badge ${scls}">${stl}</span> ${esc(s.deadline.text)}</td></tr>
<tr><th>آخر تحديث</th><td><bdi>${SCH_UPDATED}</bdi></td></tr>
</tbody></table>
<h2>الشروط</h2><ul>${s.eligibility.map((e) => `<li>${esc(e)}</li>`).join('')}</ul>
<h2>رابط التقديم الرسمي</h2><p><a class="btn" href="${s.apply.url}" target="_blank" rel="noopener nofollow">${esc(s.apply.name)}</a></p>
<p class="article-meta">نحن لا نقبل طلبات ولا نأخذ رسومًا. التقديم يتم على موقع الجهة الرسمية فقط.</p>
${srcList(s, SCH_UPDATED)}
</div>${AD}
<div class="panel"><h2>منح أخرى</h2><ul>${scholarships.filter((x) => x.slug !== s.slug).map((x) => `<li><a href="${x.slug}.html">${esc(x.name)}</a></li>`).join('')}</ul><p><a href="index.html">كل المنح الدراسية</a></p></div>
</div></main>`;
    const ld = [
      { '@context': 'https://schema.org', '@type': 'Article', headline: h1, description: SEO[s.slug][1], inLanguage: 'ar', datePublished: SCH_UPDATED, dateModified: SCH_UPDATED, mainEntityOfPage: url, author: { '@type': 'Organization', name: brand }, publisher: { '@type': 'Organization', name: brand } },
      crumb([['الرئيسية', site.baseUrl + '/'], ['منح دراسية', site.baseUrl + '/scholarships/index.html'], [s.name, url]])
    ];
    write('', `scholarships/${s.slug}.html`, page({ title: `${SEO[s.slug][0]} | ${brand}`, desc: SEO[s.slug][1], body, rel: '../', canonical: url, jsonld: ld, ogType: 'article' }));
    urls.push([url, SCH_UPDATED]);
  }
  const countries = [...new Set(scholarships.map((s) => s.country))];
  const levels = [...new Set(scholarships.flatMap((s) => s.levels))];
  const hubUrl = `${site.baseUrl}/scholarships/index.html`;
  const hubBody = `<main>
<section class="job-hero"><div class="container"><div class="breadcrumb"><a href="../index.html">الرئيسية</a> / منح دراسية</div>
<h1>منح مجانية وممولة بالكامل للمصريين: مواعيد التقديم والروابط الرسمية</h1>
<p class="article-meta">كل منحة من الجهة الرسمية (الجامعة أو الحكومة أو الجهة المانحة) مع الموعد النهائي ورابط التقديم، وآخر تحديث <bdi>${SCH_UPDATED}</bdi>. إن لم يُعلن الموعد نكتب ذلك صراحة.</p></div></section>
<div class="container">
<div class="panel sch-filters"><label>الدولة<select id="fCountry"><option value="">كل الدول</option>${countries.map((c) => `<option>${esc(c)}</option>`).join('')}</select></label>
<label>المستوى<select id="fLevel"><option value="">كل المستويات</option>${levels.map((c) => `<option>${esc(c)}</option>`).join('')}</select></label>
<label>التمويل<select id="fFull"><option value="">الكل</option><option value="1">ممولة بالكامل</option></select></label>
<span id="fCount" class="article-meta"></span></div>
<div class="sec-grid" id="schGrid">${scholarships.map((s) => { const [stl, scls] = STATUS[s.deadline.status]; return `<a class="sec-card" href="${s.slug}.html" data-country="${esc(s.country)}" data-levels="${esc(s.levels.join('|'))}" data-full="${s.fully ? 1 : 0}"><span class="badge ${scls}">${stl}</span><h3>${esc(s.name)}</h3><p class="sec-meta">${esc(s.country)} · ${s.levels.map(esc).join('، ')}</p><p>${esc(s.deadline.text.length > 150 ? s.deadline.text.slice(0, 147).replace(/\s+\S*$/, '') + '…' : s.deadline.text)}</p></a>`; }).join('')}</div>
<p id="noRes" class="article-meta" hidden>لا توجد منح بهذه المعايير الآن. نضيف منحًا جديدة باستمرار.</p>
${AD}
<div class="panel prose wide"><h2>كيف نختار المنح هنا</h2><p>نضيف فقط منحًا تنشرها جهة رسمية: الحكومة المانحة أو الجامعة أو برنامج رسمي. لا نعتمد على المدونات كمصدر للمواعيد. إذا لم تعلن الجهة موعد الدورة القادمة نقول إنه لم يُعلن بعد، وننقل لك الفترة الرسمية السابقة لتستعد. نراجع الصفحات الرسمية قبل كل تحديث ونكتب تاريخ آخر تحديث على كل منحة.</p></div>
</div></main>
<script>(function(){var c=document.getElementById('fCountry'),l=document.getElementById('fLevel'),f=document.getElementById('fFull'),g=document.getElementById('schGrid'),n=document.getElementById('fCount'),nr=document.getElementById('noRes');function run(){var k=0;g.querySelectorAll('.sec-card').forEach(function(e){var ok=(!c.value||e.dataset.country===c.value)&&(!l.value||e.dataset.levels.split('|').indexOf(l.value)>-1)&&(!f.value||e.dataset.full==='1');e.hidden=!ok;if(ok)k++});n.textContent=k+' منحة';nr.hidden=k>0}[c,l,f].forEach(function(e){e.addEventListener('change',run)});run()})();</script>`;
  write('', 'scholarships/index.html', page({ title: `منح مجانية وممولة بالكامل للمصريين 2027 | ${brand}`, desc: 'منح دراسية مجانية وممولة بالكامل للمصريين حسب الدولة والمستوى: تركيا والمجر والسويد وكوريا وغيرها، مع الموعد الرسمي والرابط وتاريخ التحديث.', body: hubBody, rel: '../', canonical: hubUrl, jsonld: [crumb([['الرئيسية', site.baseUrl + '/'], ['منح دراسية', hubUrl]]), { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: scholarships.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.name, url: `${site.baseUrl}/scholarships/${s.slug}.html` })) }] }));
  urls.push([hubUrl, SCH_UPDATED]);

  // ---------- التأشيرات ----------
  fs.mkdirSync(path.join(OUT, 'visas'), { recursive: true });
  for (const v of visas) {
    const url = `${site.baseUrl}/visas/${v.slug}.html`;
    const body = `<main>
<section class="job-hero"><div class="container"><div class="breadcrumb"><a href="../index.html">الرئيسية</a> / <a href="index.html">تأشيرات وهجرة</a></div>
<h1>${esc(v.title)}</h1><p class="article-meta">آخر تحديث: <bdi>${VISA_UPDATED}</bdi> · المصدر: الجهة الحكومية الرسمية</p></div></section>
<div class="container"><div class="panel prose wide">
<p><b>${esc(v.intro)}</b></p>
${v.types.map((t) => `<h2>${esc(t.h)}</h2>${t.p.map((p) => `<p>${esc(p)}</p>`).join('')}`).join('')}
${v.requirements ? `<h2>الشروط</h2><ul>${v.requirements.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>` : ''}
<h2>الرسوم</h2><table class="facts"><tbody>${v.fees.map((f) => `<tr><th>${esc(f[0])}</th><td>${esc(f[1])}</td></tr>`).join('')}</tbody></table>
${v.notes.map((n) => `<p class="article-meta">${esc(n)}</p>`).join('')}
<h2>البوابة الرسمية</h2><p><a class="btn" href="${v.portal.url}" target="_blank" rel="noopener nofollow">${esc(v.portal.name)}</a></p>
<p class="article-meta">نحن موقع معلومات ولسنا جهة تأشيرات. لا نقدّم طلبات ولا نأخذ رسومًا، والتقديم يتم على الموقع الحكومي فقط. الرسوم قد تتغير.</p>
${srcList(v, VISA_UPDATED)}
</div>${AD}
<div class="panel"><h2>تأشيرات أخرى</h2><ul>${visas.filter((x) => x.slug !== v.slug).map((x) => `<li><a href="${x.slug}.html">${esc(x.title)}</a></li>`).join('')}</ul></div>
</div></main>`;
    const ld = [
      { '@context': 'https://schema.org', '@type': 'Article', headline: v.title, description: VSEO[v.slug][1], inLanguage: 'ar', datePublished: VISA_UPDATED, dateModified: VISA_UPDATED, mainEntityOfPage: url, author: { '@type': 'Organization', name: brand }, publisher: { '@type': 'Organization', name: brand } },
      crumb([['الرئيسية', site.baseUrl + '/'], ['تأشيرات وهجرة', site.baseUrl + '/visas/index.html'], [v.name, url]])
    ];
    write('', `visas/${v.slug}.html`, page({ title: `${VSEO[v.slug][0]} | ${brand}`, desc: VSEO[v.slug][1], body, rel: '../', canonical: url, jsonld: ld, ogType: 'article' }));
    urls.push([url, VISA_UPDATED]);
  }
  const vHub = `${site.baseUrl}/visas/index.html`;
  const vBody = `<main><section class="job-hero"><div class="container"><div class="breadcrumb"><a href="../index.html">الرئيسية</a> / تأشيرات وهجرة</div><h1>تأشيرات وهجرة: المتطلبات والرسوم والبوابات الرسمية</h1><p class="article-meta">صفحات من المصادر الحكومية الرسمية فقط، بتاريخ آخر تحديث <bdi>${VISA_UPDATED}</bdi>. الرسوم تتغير، فتحقق من البوابة الرسمية قبل الدفع.</p></div></section>
<div class="container"><div class="sec-grid">${visas.map((v) => `<a class="sec-card" href="${v.slug}.html"><h3>${esc(v.name)}</h3><p>${esc(v.desc)}</p></a>`).join('')}</div>${AD}
<div class="panel prose wide"><h2>قاعدتنا</h2><p>نكتب فقط ما تنشره الجهة الحكومية: الأنواع والشروط والرسوم والبوابة. ما لم نتحقق منه رسميًا لا نكتبه، ونشير إلى الصفحة التي تحتوي التفاصيل. نضيف وجهات جديدة باستمرار.</p></div></div></main>`;
  write('', 'visas/index.html', page({ title: `تأشيرات وهجرة: كندا وبريطانيا وألمانيا والسعودية | ${brand}`, desc: 'أنواع التأشيرات والمتطلبات والرسوم والبوابات الرسمية لكندا وبريطانيا وألمانيا والسعودية، من مصادر حكومية فقط، مع تاريخ آخر تحديث لكل صفحة.', body: vBody, rel: '../', canonical: vHub, jsonld: [crumb([['الرئيسية', site.baseUrl + '/'], ['تأشيرات وهجرة', vHub]]), { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: visas.map((v, i) => ({ '@type': 'ListItem', position: i + 1, name: v.name, url: `${site.baseUrl}/visas/${v.slug}.html` })) }] }));
  urls.push([vHub, VISA_UPDATED]);
  return urls;
}
