// 1 يناير 2027: وظيفة «arabic» فشلت في CI بـ ReferenceError: silentShrink is not defined. الاسم كان
// مستعملًا في main() وغير مستورد، وكل الاختبارات الأخرى تستورد valid() فقط فلا تدخل main() أبدًا.
// الفحص هنا عامّ: لكل نقطة دخول تشغّلها مهمة، كل اسم تصدّره وحدة شقيقة ويُستعمل فيها يجب أن يكون
// مستوردًا أو معرَّفًا محليًا. هذا يمسك الصنف كله، لا الاسم الواحد.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const dir = path.join(import.meta.dirname, '..');
const scriptDir = path.join(dir, 'scripts');

// ما تصدّره الوحدات الشقيقة
const exported = new Set();
for (const f of fs.readdirSync(scriptDir).filter((f) => f.endsWith('.mjs'))) {
  const src = fs.readFileSync(path.join(scriptDir, f), 'utf8');
  for (const m of src.matchAll(/export (?:async )?function (\w+)/g)) exported.add(m[1]);
  for (const m of src.matchAll(/export const (\w+)/g)) exported.add(m[1]);
}

// نقاط الدخول التي تشغّلها المهام
const entrypoints = ['scripts/ar-titles.mjs', 'build.mjs', 'ingest.mjs', 'digest.mjs', 'scripts/run-summary.mjs'];
const problems = [];
for (const rel of entrypoints) {
  const file = path.join(dir, rel);
  if (!fs.existsSync(file)) continue;
  const src = fs.readFileSync(file, 'utf8');
  const imported = new Set();
  for (const m of src.matchAll(/import \{([^}]+)\} from/g)) for (const n of m[1].split(',')) imported.add(n.trim().split(/\s+as\s+/).pop());
  const declared = new Set();
  for (const m of src.matchAll(/(?:const|let|var|function|class)\s+(\w+)/g)) declared.add(m[1]);
  for (const name of exported) {
    if (imported.has(name) || declared.has(name)) continue;
    if (new RegExp('(^|[^\\w.])' + name + '\\s*\\(').test(src)) problems.push(`${rel} uses ${name}() but neither imports nor declares it`);
  }
}
assert.deepEqual(problems, [], problems.join('\n'));
console.log(`arabic-imports: ${entrypoints.length} entrypoints, every shared name they use is imported or declared`);
