import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { dayForm, daysAgo } from './ar-days.mjs';

let n = 0;
const ok = (label, actual, expected) => { assert.equal(actual, expected, label); n++; };

const at = (days) => new Date(Date.UTC(2027, 0, 1) - days * 86400000).toISOString().slice(0, 10);
const now = Date.UTC(2027, 0, 1, 12);

// الحالات الأربع، من نفس الدالة التي يبني بها الموقع.
ok('1 takes the singular with no numeral', daysAgo(at(1), now), 'منذ يوم');
ok('2 takes the dual', daysAgo(at(2), now), 'منذ يومين');
ok('3 takes the plural', daysAgo(at(3), now), 'منذ 3 أيام');
ok('11 takes the singular accusative, so nobody stops at 10', daysAgo(at(11), now), 'منذ 11 يومًا');
ok('10 is still the plural', daysAgo(at(10), now), 'منذ 10 أيام');
ok('today is not a count', daysAgo(at(0), now), 'اليوم');
ok('the same four through dayForm', [dayForm(1), dayForm(2), dayForm(3), dayForm(11)].join('|'), 'يوم|يومين|3 أيام|11 يومًا');

// والبناء نفسه: لا صفحة في docs تحمل الصيغة الخاطئة.
const root = path.join(process.cwd(), 'docs', 'jobs');
let scanned = 0, bad = [];
if (fs.existsSync(root)) {
  for (const f of fs.readdirSync(root)) {
    if (!f.endsWith('.html')) continue;
    scanned++;
    const t = fs.readFileSync(path.join(root, f), 'utf8');
    if (/منذ\s*[12]\s*يومًا/.test(t)) bad.push(f);
  }
}
assert.equal(bad.length, 0, `pages with «منذ 1/2 يومًا»: ${bad.slice(0, 3).join(', ')}`); n++;
console.log(`ar-days: ${n} assertions passed, ${scanned} built job pages scanned for the wrong form`);
