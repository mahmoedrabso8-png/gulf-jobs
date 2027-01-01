// 1 يناير 2027: وظيفة «arabic» فشلت في CI بـ ReferenceError: silentShrink is not defined. الاسم كان
// مستعملًا في main() وغير مستورد، وكل الاختبارات الأخرى تستورد valid() فقط فلا تدخل main() أبدًا.
// هذا الاختبار يقارن الأسماء التي تستعملها الوحدة بما تستورده، فلا يمرّ اسم ناقص إلى CI مرة أخرى.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const file = path.join(import.meta.dirname, 'ar-titles.mjs');
const src = fs.readFileSync(file, 'utf8');
const imported = new Set();
for (const m of src.matchAll(/^import \{([^}]+)\} from/gm)) for (const n of m[1].split(',')) imported.add(n.trim());
// الأسماء التي تأتي من arabic-backlog.mjs ويستعملها main()
const fromBacklog = ['trend', 'summary', 'silentShrink', 'movement'];
const missing = fromBacklog.filter((n) => src.includes(n + '(') && !imported.has(n));
assert.deepEqual(missing, [], `names used but not imported: ${missing.join(', ')}`);
console.log('arabic-imports: every name main() uses is imported');
