import assert from 'node:assert/strict';
import { fixCategory, fullyRemote, officeRequired, placeConflict, schemaTitle, testPosting } from '../job-quality.mjs';
const J = (o) => ({ id: 'x-1', remote: true, title: 'Engineer', paragraphs: [], ...o });
// remote: the ad decides, not the board's flag
assert.equal(fullyRemote(J({ paragraphs: ['This role is based in Abu Dhabi. We use a hybrid work model of 3 days in the office per week.'] })), false);
assert.equal(fullyRemote(J({ paragraphs: ['A permanent role, remote or hybrid depending on location'] })), false);
assert.equal(fullyRemote(J({ paragraphs: ['Freedom: working remotely or hybrid'] })), false);
assert.equal(fullyRemote(J({ paragraphs: ['Review legal documents in Tamil.'] })), false, 'silent ad');
assert.equal(fullyRemote(J({ paragraphs: ['This is a fully remote position open to residents of the UAE.'] })), true);
assert.equal(fullyRemote(J({ title: 'Designer (Remote)' })), true);
assert.equal(fullyRemote(J({ remote: false, paragraphs: ['fully remote'] })), false);
assert.equal(fullyRemote(J({ paragraphs: ['Remote sensing analysis for GIS teams'] })), false);
assert.equal(fullyRemote(J({ paragraphs: ['Fully remote role building hybrid cloud platforms'] })), true);
assert.equal(officeRequired(J({ paragraphs: ['A permanent role, remote or hybrid'] })), false, 'a choice');
assert.equal(officeRequired(J({ paragraphs: ['Open to on-site or hybrid work across MENA'] })), true);
assert.equal(officeRequired(J({ paragraphs: ['flat fees and hybrid arrangements for creators'] })), false);
// title: only the ends, only places, codes and slogans
for (const [a, b] of [
  ['Inside Sales Representative, Saudi Arabia and Bahrain', 'Inside Sales Representative'],
  ['Cost Control Engineer (Saudi Arabia)', 'Cost Control Engineer'], ['Senior Engineering Manager, Kuwait', 'Senior Engineering Manager'],
  ['Senior Manager - Operational Readiness - 50011074 - DA3', 'Senior Manager - Operational Readiness'],
  ['Paediatrician Urgent Hiring', 'Paediatrician'],
  ['Sales Manager - Saudi Construction Cluster (Saudi National)', 'Sales Manager - Saudi Construction Cluster (Saudi National)'],
  ['Senior .NET Backend Engineer (C#, MS SQL, AI Automation)', 'Senior .NET Backend Engineer (C#, MS SQL, AI Automation)'],
  ['Country Manager Saudi', 'Country Manager Saudi'], ['Nurse', 'Nurse'], ['Dubai', 'Dubai'], ['SAP S/4HANA Consultant', 'SAP S/4HANA Consultant'],
  ['محاسب - دبي', 'محاسب - دبي'],
]) assert.equal(schemaTitle(a), b, a);
// place
assert.equal(placeConflict(J({ remote: false, paragraphs: ['Le Vendôme Beirut is embarking on a new chapter.'] })), 'Beirut');
assert.equal(placeConflict(J({ remote: false, paragraphs: ['Our Cairo office supports this role in Riyadh.'] })), '');
assert.equal(testPosting({ title: 'Test Job- Oman', company: 'X' }), true);
assert.equal(testPosting({ title: 'Test Engineer', company: 'X' }), false);
assert.equal(fixCategory('Commissioning Engineer', 'engineering'), 'engineering');
assert.equal(fixCategory('Commis II', 'beauty'), 'hospitality');
assert.equal(fixCategory('Consultant Cardiologist', 'other'), 'healthcare');
console.log('job quality tests passed');
