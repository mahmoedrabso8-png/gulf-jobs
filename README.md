# وظائف الخليج — Gulf jobs board

موقع وظائف ثابت (HTML/CSS/JS) يسحب إعلانات الوظائف من صفحات التوظيف الرسمية للشركات في الخليج.

- `ingest.mjs` — يسحب الوظائف من المصادر في `data/sources.json` (Greenhouse / Ashby / Lever / Workable / Recruitee / SmartRecruiters) ويكتب `data/jobs.json`.
- `build.mjs` — يبني الصفحات إلى `docs/` (تُنشر على GitHub Pages).
- `.github/workflows/refresh.yml` — يحدّث الوظائف يوميًا.
- لإضافة شركة: أضف سطرًا في `data/sources.json` ثم شغّل `node ingest.mjs && node build.mjs`.
