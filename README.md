# وظائف الخليج — Gulf jobs board

موقع وظائف ثابت (HTML/CSS/JS) يسحب إعلانات الوظائف من صفحات التوظيف الرسمية للشركات في الخليج.

- `ingest.mjs` — يسحب الوظائف من المصادر في `data/sources.json` (Greenhouse / Ashby / Lever / Workable / Recruitee / SmartRecruiters، ومن `adapters-extra.mjs`: Oracle / Teamtailor / Zoho Recruit) ويكتب `data/jobs.json`.
- `build.mjs` — يبني الصفحات إلى `docs/`.
- `.github/workflows/refresh.yml` — يحدّث الوظائف كل ساعة، ثم ينشر `docs/` إلى Cloudflare Pages.
- **النشر:** الموقع يُخدم من Cloudflare Pages (المشروع `gulf-jobs`)، وليس من GitHub Pages. الدفع إلى `main` وحده لا ينشر شيئًا: بناء GitHub Pages يظهر ناجحًا بينما يبقى الموقع الحقيقي على النسخة القديمة. النشر يحدث فقط في خطوة `wrangler pages deploy` داخل `refresh.yml`، فبعد أي دفع شغّل الوركفلو يدويًا (workflow_dispatch) وتحقق من `jobs.maelumatii.com` نفسه بعد دقيقتين.
- **الفهرسة:** كل صفحة وظيفة مفهرسة، وكل رابط وظيفة مدرج في `sitemap-jobs-1.xml` و`sitemap-jobs-2.xml` بمساره النظيف `/jobs/<id>` (قرار 8 ديسمبر 2026). لا تُخفِ صفحة لأنها قصيرة؛ الصفحات الفارغة تُبلَّغ ولا تُحجب.
- **تاريخ الصلاحية:** `validThrough` يُكتب فقط عندما يعلن صاحب العمل موعد إغلاق. غير ذلك يُحذف الحقل. نحذف الإعلان من الموقع بعد 90 يومًا من نشره أو عند اختفائه من المصدر.
- **قواعد الاسكيما:** في `job-quality.mjs` (العمل عن بعد، تنظيف العنوان، أسماء الشركات ومواقعها، تعارض المكان)، واختباراتها `node scripts/job-quality.test.mjs`.
- لإضافة شركة: أضف سطرًا في `data/sources.json` ثم شغّل `node ingest.mjs && node build.mjs`.

## Ads

Auto ads only. No manual in-page ad unit is served: the unit marked `<!-- malumati -->`
(slot 2267043327 on ca-pub-1982414703735990) was removed on 12 Dec 2026 because the owner
asked for the manual unit to come out and the automatic ones to stay. The adsbygoogle.js
loader stays in the head, and nothing in the AdSense account was changed.
