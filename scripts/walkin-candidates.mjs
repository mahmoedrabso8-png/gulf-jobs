#!/usr/bin/env node
// Scan the published job corpus for walk-in / open-day notices and write the
// candidates to data/walkin-candidates.json. Nothing here publishes anything:
// a candidate only becomes an event on /walk-in/ after a human opens the ad,
// confirms the venue, date and time, and adds it to data/walk-ins.json.
//
// Why candidates and not events: a phrase match is not a walk-in. Most matches
// in this corpus are recruiter duties ("attends career fairs and open houses")
// or restaurant copy ("walk-in guests"). The page must never show a date that
// was not verified in the ad itself.

import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const DATA = path.join(ROOT, 'data');
const OUT = path.join(DATA, 'walkin-candidates.json');

const jobsRaw = JSON.parse(fs.readFileSync(path.join(DATA, 'jobs.json'), 'utf8'));
const jobs = Array.isArray(jobsRaw) ? jobsRaw : jobsRaw.jobs || [];

const STRONG = /(walk[\s-]?in\s+(?:interview|interviews|day|drive|hiring|recruitment)|walk[\s-]?ins?\s+(?:interview|hiring|recruitment)|open\s+(?:day|house)|recruitment\s+day|hiring\s+(?:event|day|drive)|interview\s+day|مقابل(?:ة|ات)\s+(?:مباشرة|فورية)|يوم\s+(?:مفتوح|مقابلات)|اليوم\s+المفتوح|مقابلات\s+فورية)/i;

// Contexts that mean the phrase is about customers, guests or a recruiter's
// duties, not a public walk-in session.
const NOT_A_NOTICE = /(walk[\s-]?in\s+(?:guests?|customers?|clients?|patients?|traffic|clinic|shower|wardrobe|fridge|cooler|bathtub|tub|closet|store|retail)|attend(?:s|ing)?\s+(?:career|job)\s+fairs?|recruiting\s+open\s+houses|career\s+fairs?|job\s+fairs?|university\s+recruitment|organi[sz]e\s+(?:career|recruitment))/i;

// A date or day name is what turns a notice into something a page can show.
const DATE = /(\b\d{1,2}[\/.-]\d{1,2}(?:[\/.-]\d{2,4})?\b|\b(?:mon|tues?|wednes?|thurs?|fri|satur?|sun)day\b|\b\d{1,2}\s+(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\b|\b(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\s+\d{1,2}\b|الأحد|الاثنين|الثلاثاء|الأربعاء|الخميس|الجمعة|السبت|\d{1,2}\s*(?:يناير|فبراير|مارس|أبريل|مايو|يونيو|يوليو|أغسطس|سبتمبر|أكتوبر|نوفمبر|ديسمبر))/i;

const textOf = (j) => {
  if (Array.isArray(j.paragraphs)) return j.paragraphs.join(' ');
  if (typeof j.description === 'string') return j.description;
  return '';
};

const rows = [];
for (const j of jobs) {
  const text = textOf(j).replace(/\s+/g, ' ');
  if (text.length < 120) continue; // no real ad body, nothing to read
  const m = text.match(STRONG);
  if (!m) continue;
  const around = text.slice(Math.max(0, m.index - 220), m.index + 320);
  const excluded = NOT_A_NOTICE.test(around);
  rows.push({
    id: j.id,
    title: j.title || null,
    company: j.company || j.employer || null,
    city: j.city || (j.location && j.location.city) || null,
    url: j.url || null,
    source: j.source || null,
    posted: j.posted_at || j.date || null,
    phrase: m[0],
    has_date: DATE.test(around),
    looks_like_notice: !excluded,
    context: around,
  });
}

const candidates = rows.filter((r) => r.looks_like_notice);
const report = {
  scanned_at: new Date().toISOString(),
  ads_with_body: jobs.filter((j) => textOf(j).length >= 120).length,
  phrase_matches: rows.length,
  rejected_context: rows.length - candidates.length,
  candidates_with_date: candidates.filter((r) => r.has_date).length,
  candidates,
};

fs.writeFileSync(OUT, JSON.stringify(report, null, 2) + '\n');
console.log(
  `scanned ${report.ads_with_body} ads: ${report.phrase_matches} phrase matches, ` +
    `${report.rejected_context} rejected as customer/recruiter context, ` +
    `${candidates.length} candidates (${report.candidates_with_date} with a date) -> ${path.relative(ROOT, OUT)}`
);
for (const c of candidates.slice(0, 10)) {
  console.log(`- ${c.id} | ${c.company} | ${c.city} | date:${c.has_date} | "${c.phrase}"`);
}
