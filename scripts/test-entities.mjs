import assert from 'node:assert/strict';
import { decodeEntities, decodeJob } from './entities.mjs';
let n = 0;
const eq = (input, want, why) => { assert.equal(decodeEntities(input), want, why); n++; };

eq('P&amp;L Management', 'P&L Management', 'a double-escaped ampersand becomes one');
eq('450,000 &mdash; 500,000', '450,000 — 500,000', 'an em dash entity becomes the character');
eq('cr &egrave;che', 'crèche', 'an accented entity becomes the letter, with no space');
eq('cr egrave;che', 'crèche', 'the form that already lost its ampersand is repaired too');
eq('&lsquo;switched on&rsquo;', '‘switched on’', 'quotes');
eq('Attendance &amp; Leave Monitor&nbsp;daily', 'Attendance & Leave Monitor daily', 'nbsp becomes a space');
eq('Salary &#8364; 5000', 'Salary € 5000', 'a numeric entity');
eq('Salary &#x20AC; 5000', 'Salary € 5000', 'a hex entity');
eq('No entities here, just & a stray ampersand', 'No entities here, just & a stray ampersand', 'plain text is untouched');
eq('cr; egrave; times;', 'cr; è times;', 'only names that are entities are decoded, and a bare word stays a word');
const j = decodeJob({ title: 'A &amp; B', paragraphs: ['x&nbsp;y'], requirements: ['&mdash;'] });
assert.equal(j.title, 'A & B'); assert.deepEqual(j.paragraphs, ['x y']); assert.deepEqual(j.requirements, ['—']); n += 3;
console.log(`entities: ${n} assertions passed`);
