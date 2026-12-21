"""World jobs index: feeds the Job Search AI app (and finds new Gulf boards for the site).

Sources are public, key-less job feeds that employers publish for embedding:
Greenhouse, Lever, Ashby, SmartRecruiters, Workable and Recruitee job boards,
plus open feeds (Arbeitnow, Remotive, Jobicy, Himalayas, Remote OK, The Muse)
and jobs.maelumatii.com. Every job keeps a link to the original ad.

Output (directory given as argv[1]):
  api/v1/meta.json          counts per country and source, build time
  api/v1/c/<CC>.json        compact job list per country (REMOTE = remote only), newest first
  api/v1/d/<CC>/<n>.json    descriptions of feed and site jobs, bucketed by crc32(id) % n
                            (ATS jobs are read live from the employer's board when opened)
  gulf_boards.json          boards with Gulf jobs, merged into data/sources.json by the workflow

Board list: "StoreSignal ATS job boards directory"
(https://github.com/storesignalhq/ats-job-boards), CC BY 4.0.
"""
import concurrent.futures as cf
import datetime as dt
import html
import json
import math
import os
import random
import re
import sys
import threading
import time
import zlib
from collections import Counter, defaultdict

import requests

OUT = sys.argv[1] if len(sys.argv) > 1 else 'world-out'
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HERE = os.path.dirname(os.path.abspath(__file__))
MAX_AGE_DAYS = 75

# Bounded collection (17 Dec 2026). Two runs in a row (world-index #11 and #12) sat in this build for
# 90 and 134 minutes: the healthy run before them shows why, reaching 14,500 of 16,426 boards in 16
# minutes and then spending 57 minutes on the last 1,426. A handful of slow or trickling board APIs can
# therefore hold the whole run, and since refresh-jobs shares this workflow's concurrency group, a
# stuck world build starves the jobs digest. So a board that exceeds its own wall-clock budget is
# dropped and named in the log, and the collection phase as a whole has a hard deadline.
BOARD_DEADLINE_S = 90        # one board may hold a worker this long, then it is skipped and logged
COLLECT_DEADLINE_S = 3600    # whole collection phase; a healthy phase is ~57 min, so 60 min collects it all and still kills a hang
FEED_DEADLINE_S = 300        # the open feeds (remotive, jobicy, himalayas, ...) get their own budget

# Written down so it is not proposed again: raising COLLECT_DEADLINE_S to 7200 to read the whole
# Workable pool in one run was considered on 21 Dec 2026 and REJECTED. It buys the pool at the price of
# a two-hour hold on gulf-jobs-main-writes, which starves refresh-jobs and the jobs digest for those
# same two hours, and it spends that hour on a pool where 147 of 3,089 boards have ever produced a Gulf
# job. The pool is a hygiene problem, not a capacity one. Prune, then widen the Workable pool if a
# measured run shows widening actually raises throughput.
# 21 Dec, measured on the pruned list with the same seed: 16 workers read 1,895 of 2,627 and lost 735 at the
# 3,600s deadline; 28 workers read all 2,627 and finished at 3,117s with nothing dropped. Throughput rose
# 60% for a 75% wider pool, so it scales close to proportion, and 28 is the default from here. The env
# override stays for the next experiment.
WORKABLE_WORKERS = int(os.environ.get('WORKABLE_WORKERS') or 28)  # Workable-only pool width
DESC_MAX = 6000
UA = 'FursaJobsIndex/1.0 (+https://jobs.maelumatii.com)'
session_local = threading.local()


def sess():
    s = getattr(session_local, 's', None)
    if s is None:
        s = requests.Session()
        s.headers.update({'User-Agent': UA, 'Accept': 'application/json'})
        session_local.s = s
    return s


def get_json(url, tries=2, timeout=25):
    for i in range(tries):
        try:
            r = sess().get(url, timeout=timeout)
            if r.status_code == 200:
                return r.json()
            if r.status_code in (404, 410, 401, 403, 400):
                return None
            if r.status_code == 429:
                time.sleep(5 + 10 * i)
        except Exception:
            time.sleep(1 + i)
    return None


# ---------------------------------------------------------------- geography
import pycountry  # noqa: E402
import geonamescache  # noqa: E402

COUNTRY_NAMES = {}
for c in pycountry.countries:
    for n in {c.name, getattr(c, 'common_name', None), getattr(c, 'official_name', None)}:
        if n:
            COUNTRY_NAMES[n.lower()] = c.alpha_2
EXTRA = {
    'usa': 'US', 'u.s.': 'US', 'u.s.a.': 'US', 'united states of america': 'US', 'us': 'US', 'america': 'US',
    'uk': 'GB', 'u.k.': 'GB', 'england': 'GB', 'scotland': 'GB', 'wales': 'GB', 'northern ireland': 'GB', 'great britain': 'GB', 'britain': 'GB',
    'uae': 'AE', 'u.a.e': 'AE', 'u.a.e.': 'AE', 'emirates': 'AE', 'ksa': 'SA', 'saudi': 'SA', 'kingdom of saudi arabia': 'SA',
    'south korea': 'KR', 'korea': 'KR', 'russia': 'RU', 'vietnam': 'VN', 'viet nam': 'VN', 'czech republic': 'CZ', 'czechia': 'CZ',
    'turkey': 'TR', 'türkiye': 'TR', 'turkiye': 'TR', 'taiwan': 'TW', 'iran': 'IR', 'syria': 'SY', 'bolivia': 'BO', 'venezuela': 'VE',
    'tanzania': 'TZ', 'moldova': 'MD', 'laos': 'LA', 'holland': 'NL', 'the netherlands': 'NL', 'deutschland': 'DE', 'españa': 'ES',
    'méxico': 'MX', 'brasil': 'BR', 'italia': 'IT', 'österreich': 'AT', 'schweiz': 'CH', 'suisse': 'CH', 'belgique': 'BE', 'polska': 'PL',
    'hong kong sar': 'HK', 'macau': 'MO', 'palestine': 'PS', "côte d'ivoire": 'CI', 'ivory coast': 'CI', 'kosovo': 'XK',
    'egypt': 'EG', 'kuwait': 'KW', 'qatar': 'QA', 'bahrain': 'BH', 'oman': 'OM', 'jordan': 'JO', 'lebanon': 'LB', 'iraq': 'IQ',
    'morocco': 'MA', 'tunisia': 'TN', 'algeria': 'DZ', 'libya': 'LY', 'sudan': 'SD', 'yemen': 'YE', 'pakistan': 'PK', 'india': 'IN',
}
COUNTRY_NAMES.update(EXTRA)
ISO2 = {c.alpha_2 for c in pycountry.countries} | {'XK'}
ISO3 = {c.alpha_3: c.alpha_2 for c in pycountry.countries}
US_STATES = {s.code.split('-')[1]: s.name.lower() for s in pycountry.subdivisions.get(country_code='US')}
US_STATE_NAMES = {v: k for k, v in US_STATES.items()}
CA_PROV = {s.code.split('-')[1]: s.name.lower() for s in pycountry.subdivisions.get(country_code='CA')}
CA_PROV_NAMES = {v: k for k, v in CA_PROV.items()}
AU_STATES = {s.code.split('-')[1]: s.name.lower() for s in pycountry.subdivisions.get(country_code='AU')}

gc = geonamescache.GeonamesCache(min_city_population=15000)
CITY = {}
for c in gc.get_cities().values():
    for n in [c['name']] + [a for a in c.get('alternatenames', []) if a and a.isascii() and len(a) > 3][:6]:
        k = n.lower()
        if k not in CITY or c['population'] > CITY[k][1]:
            CITY[k] = (c['countrycode'], c['population'])
# common short forms
CITY.update({'nyc': ('US', 9e6), 'sf': ('US', 9e5), 'san francisco bay area': ('US', 9e6), 'bay area': ('US', 9e6), 'silicon valley': ('US', 9e6),
             'greater london': ('GB', 9e6), 'dubai': ('AE', 3e6), 'abu dhabi': ('AE', 1.5e6), 'riyadh': ('SA', 7e6), 'jeddah': ('SA', 4e6),
             'doha': ('QA', 2e6), 'bengaluru': ('IN', 8e6), 'bangalore': ('IN', 8e6), 'gurgaon': ('IN', 1e6), 'gurugram': ('IN', 1e6)})
REMOTE_WORDS = re.compile(r'\b(remote|anywhere|worldwide|work from home|wfh|distributed|global)\b', re.I)
SPLIT = re.compile(r'\s*(?:[,;/|()\-–—•·]|\bor\b|\band\b)\s*', re.I)


def country_of(text, hint=''):
    """Best-effort ISO2 country for a free-text location; '' when unknown."""
    if hint:
        h = hint.strip()
        if len(h) == 2 and h.upper() in ISO2:
            return 'GB' if h.upper() == 'UK' else h.upper()
        if len(h) == 3 and h.upper() in ISO3:
            return ISO3[h.upper()]
        c = COUNTRY_NAMES.get(h.lower())
        if c:
            return c
    if not text:
        return ''
    t = text.strip()
    low = t.lower()
    if low in COUNTRY_NAMES:
        return COUNTRY_NAMES[low]
    parts = [p for p in SPLIT.split(t) if p and p.strip()]
    # last parts usually hold the country
    for p in reversed(parts):
        q = p.strip().lower().strip('.')
        if q in COUNTRY_NAMES:
            return COUNTRY_NAMES[q]
        if len(q) == 2 and q.upper() in US_STATES and len(parts) > 1:
            return 'US'
        if q in US_STATE_NAMES:
            return 'US'
        if q in CA_PROV_NAMES or (len(q) == 2 and q.upper() in CA_PROV and len(parts) > 1 and 'canada' in low):
            return 'CA'
        if len(q) == 3 and q.upper() in ISO3 and p.strip().isupper():
            return ISO3[q.upper()]
        if len(q) == 2 and q.upper() in ISO2 and p.strip().isupper() and len(parts) > 1:
            return q.upper()
    for p in parts:
        q = p.strip().lower().strip('.')
        if q in CITY:
            return CITY[q][0]
    for name, code in COUNTRY_NAMES.items():
        if len(name) > 4 and re.search(r'\b' + re.escape(name) + r'\b', low):
            return code
    return ''


def city_of(text):
    if not text:
        return ''
    parts = [p.strip() for p in SPLIT.split(text) if p and p.strip()]
    for p in parts:
        if p.lower() in CITY:
            return p
    return parts[0][:40] if parts and parts[0].lower() not in COUNTRY_NAMES and not REMOTE_WORDS.search(parts[0]) else ''


# ---------------------------------------------------------------- text
BLOCK = re.compile(r'<\s*(br|/p|/div|/li|/h[1-6]|/tr|/ul|/ol)\b[^>]*>', re.I)
LI = re.compile(r'<\s*li\b[^>]*>', re.I)
TAG = re.compile(r'<[^>]+>')
SCRIPT = re.compile(r'<\s*(script|style)[^>]*>[\s\S]*?<\s*/\s*\1\s*>', re.I)


def to_text(s, limit=DESC_MAX):
    if not s:
        return ''
    if '&lt;' in s and '<' not in s[:200]:
        s = html.unescape(s)
    s = SCRIPT.sub('', s)
    s = LI.sub('\n• ', s)
    s = BLOCK.sub('\n', s)
    s = TAG.sub('', s)
    s = html.unescape(s).replace('\xa0', ' ')
    lines = [re.sub(r'[ \t\r]+', ' ', l).strip() for l in s.split('\n')]
    out = re.sub(r'\n{3,}', '\n\n', '\n'.join(lines)).strip()
    return out[:limit]


CATS = [
    ('tech', r'software|developer|engineer(ing)? manager|devops|data (scien|engineer|analyst)|machine learning|\bml\b|\bai\b|frontend|front-end|backend|back-end|full[- ]?stack|\bit\b|cloud|security|cyber|network|sre|qa engineer|mobile|ios|android|programmer|architect.*(software|cloud|solution)|database|sysadmin|product manager|product owner|scrum'),
    ('healthcare', r'nurse|nursing|physician|doctor|medical|clinic|pharmac|dental|dentist|therap|health|patient|surgeon|radiolog|laborator|caregiver|psychiatr|psycholog|anesthe|midwi'),
    ('finance', r'account|finance|financial|audit|tax|payroll|treasury|controller|bookkeep|credit|risk|compliance|actuar|invest|banking|bank'),
    ('sales', r'sales|account executive|business development|\bbdr\b|\bsdr\b|account manager|retail|store manager|merchandis|cashier'),
    ('marketing', r'marketing|seo|content|social media|brand|communications|copywriter|growth|public relations|\bpr\b|campaign'),
    ('design', r'design|ux|ui\b|graphic|creative|illustrat|animator|art director|video edit'),
    ('engineering', r'engineer|mechanical|electrical|civil|structural|construction|mep|hvac|technician|maintenance|site manager|surveyor|project engineer|manufactur|production|quality|hse|safety|plant|operator|welder|electrician'),
    ('hospitality', r'hotel|chef|cook|kitchen|restaurant|waiter|waitress|barista|housekeep|front desk|guest|hospitality|food|beverage|steward|concierge|bartender'),
    ('logistics', r'logistic|supply chain|warehouse|driver|delivery|procurement|purchas|buyer|inventory|shipping|freight|fleet|courier|dispatch'),
    ('hr', r'\bhr\b|human resources|recruit|talent|people (partner|operations)|hrbp'),
    ('admin', r'admin|assistant|secretary|receptionist|office manager|clerk|coordinator|data entry|customer (service|support|success)|call center|support specialist'),
    ('education', r'teacher|tutor|lecturer|professor|instructor|education|school|trainer|curriculum'),
    ('beauty', r'beauty|salon|hair|stylist|barber|spa|nail|makeup|cosmet|esthetic'),
    ('legal', r'legal|lawyer|attorney|paralegal|counsel'),
]
CATS = [(k, re.compile(p, re.I)) for k, p in CATS]


def category(title, extra=''):
    for k, rx in CATS:
        if rx.search(title):
            return k
    for k, rx in CATS:
        if extra and rx.search(extra):
            return k
    return 'other'


def jtype(*vals):
    v = ' '.join(x for x in vals if x).lower()
    if not v:
        return ''
    if 'intern' in v or 'trainee' in v or 'graduate program' in v or 'apprentice' in v:
        return 'I'
    if 'part' in v:
        return 'P'
    if 'contract' in v or 'temporary' in v or 'temp' in v or 'freelance' in v or 'fixed' in v:
        return 'C'
    if 'full' in v or 'permanent' in v or 'regular' in v:
        return 'F'
    return ''


def day(v):
    if v is None or v == '':
        return ''
    try:
        if isinstance(v, (int, float)):
            x = v / 1000 if v > 1e11 else v
            return dt.datetime.fromtimestamp(x, dt.timezone.utc).strftime('%Y-%m-%d')
        s = str(v).strip()
        m = re.match(r'(\d{4}-\d{2}-\d{2})', s)
        if m:
            return m.group(1)
        for f in ('%a, %d %b %Y %H:%M:%S %z', '%d %b %Y'):
            try:
                return dt.datetime.strptime(s, f).strftime('%Y-%m-%d')
            except ValueError:
                pass
    except Exception:
        pass
    return ''


def job(src, sid, title, company, url, loc='', country='', remote=False, typ='', date='', desc='', board='', xid=''):
    title = html.unescape(re.sub(r'\s+', ' ', title or '')).strip()
    company = html.unescape(re.sub(r'\s+', ' ', company or '')).strip()
    if not title or not url or not url.startswith('http'):
        return None
    loc = html.unescape(re.sub(r'\s+', ' ', loc or '')).strip()
    cc = country_of(loc, country)
    is_remote = bool(remote) or bool(REMOTE_WORDS.search(loc)) or bool(re.search(r'\bremote\b', title, re.I))
    return {
        'i': f'{src}-{sid}'[:120], 't': title[:160], 'c': company[:80], 'l': loc[:90], 'k': cc,
        'r': 1 if is_remote else 0, 'y': typ, 'p': date, 'u': url, 'g': category(title, desc[:400] if desc else ''),
        's': src, 'd': to_text(desc) if desc else '', 'b': board, 'x': str(xid or ''),
    }


# ---------------------------------------------------------------- ATS boards
# Lists only: descriptions of ATS jobs are fetched by the app from the board when opened.
def greenhouse(token, name):
    d = get_json(f'https://boards-api.greenhouse.io/v1/boards/{token}/jobs', timeout=40)
    if not d or not isinstance(d.get('jobs'), list):
        return None
    return [job('gh', f"{token}-{e.get('id')}", e.get('title'), name or token, e.get('absolute_url'),
                (e.get('location') or {}).get('name', ''), date=day(e.get('first_published') or e.get('updated_at')),
                board=token, xid=e.get('id')) for e in d['jobs']]


def lever(co, name):
    d = get_json(f'https://api.lever.co/v0/postings/{co}?mode=json', timeout=40)
    if not isinstance(d, list):
        return None
    out = []
    for e in d:
        cat = e.get('categories') or {}
        out.append(job('lever', f"{co}-{e.get('id')}", e.get('text'), name or co.replace('-', ' ').title(), e.get('hostedUrl'),
                       cat.get('location') or '', e.get('country') or '', remote=(e.get('workplaceType') == 'remote'),
                       typ=jtype(cat.get('commitment')), date=day(e.get('createdAt')), board=co, xid=e.get('id')))
    return out


def ashby(org, name):
    d = get_json(f'https://api.ashbyhq.com/posting-api/job-board/{org}', timeout=40)
    if not d or not isinstance(d.get('jobs'), list):
        return None
    out = []
    for e in d['jobs']:
        if e.get('isListed') is False:
            continue
        addr = ((e.get('address') or {}).get('postalAddress') or {})
        loc = e.get('location') or ', '.join(x for x in [addr.get('addressLocality'), addr.get('addressCountry')] if x)
        out.append(job('ashby', f"{org}-{e.get('id')}", e.get('title'), name or org, e.get('jobUrl') or e.get('applyUrl'),
                       loc, addr.get('addressCountry') or '', remote=e.get('isRemote') or e.get('workplaceType') == 'Remote',
                       typ=jtype(e.get('employmentType')), date=day(e.get('publishedAt')), board=org, xid=e.get('id')))
    return out


def smartrecruiters(co, name):
    out, offset = [], 0
    while offset < 2000:
        d = get_json(f'https://api.smartrecruiters.com/v1/companies/{co}/postings?limit=100&offset={offset}', timeout=40)
        if not d or not isinstance(d.get('content'), list):
            return out if offset else None
        for e in d['content']:
            loc = e.get('location') or {}
            ltxt = ', '.join(x for x in [loc.get('city'), (loc.get('country') or '').upper()] if x)
            out.append(job('sr', f"{co}-{e.get('id')}", e.get('name'), (e.get('company') or {}).get('name') or name or co,
                           f"https://jobs.smartrecruiters.com/{co}/{e.get('id')}", ltxt, loc.get('country') or '', remote=loc.get('remote'),
                           typ=jtype((e.get('typeOfEmployment') or {}).get('label')), date=day(e.get('releasedDate')), board=co, xid=e.get('id')))
        offset += 100
        if offset >= (d.get('totalFound') or 0):
            break
    return out


def workable(sub, name):
    d = get_json(f'https://apply.workable.com/api/v1/widget/accounts/{sub}', timeout=40, tries=3)
    time.sleep(0.4)
    if not d or not isinstance(d.get('jobs'), list):
        return None
    out = []
    for e in d['jobs']:
        locs = e.get('locations') or []
        l0 = locs[0] if locs and isinstance(locs[0], dict) else {}
        city = e.get('city') or l0.get('city') or ''
        ctry = e.get('country') or l0.get('country') or ''
        code = l0.get('countryCode') or ''
        out.append(job('wk', f"{sub}-{e.get('shortcode')}", e.get('title'), d.get('name') or name or sub,
                       e.get('url') or f"https://apply.workable.com/{sub}/j/{e.get('shortcode')}/",
                       ', '.join(x for x in [city, ctry] if x), code or ctry, remote=e.get('telecommuting'),
                       typ=jtype(e.get('employment_type')), date=day(e.get('published_on') or e.get('created_at')), board=sub, xid=e.get('shortcode')))
    return out


def recruitee(co, name):
    d = get_json(f'https://{co}.recruitee.com/api/offers/', timeout=40)
    if not d or not isinstance(d.get('offers'), list):
        return None
    return [job('rc', f"{co}-{e.get('id')}", e.get('title'), e.get('company_name') or name or co, e.get('careers_url') or e.get('careers_apply_url'),
                e.get('location') or ', '.join(x for x in [e.get('city'), e.get('country')] if x), e.get('country_code') or '',
                remote=e.get('remote'), typ=jtype(e.get('employment_type_code')), date=day(e.get('published_at') or e.get('created_at')),
                board=co, xid=e.get('slug') or e.get('id')) for e in d['offers']]


BOARDS = {'greenhouse': greenhouse, 'lever': lever, 'ashby': ashby, 'smartrecruiters': smartrecruiters, 'workable': workable, 'recruitee': recruitee}
SHORT = {'greenhouse': 'gh', 'lever': 'lever', 'ashby': 'ashby', 'smartrecruiters': 'sr', 'workable': 'wk', 'recruitee': 'rc'}


# ---------------------------------------------------------------- open feeds (descriptions kept)
def feed_arbeitnow():
    out = []
    for page in range(1, 40):
        d = get_json(f'https://www.arbeitnow.com/api/job-board-api?page={page}')
        if not d or not d.get('data'):
            break
        for e in d['data']:
            loc = e.get('location') or ''
            out.append(job('an', e.get('slug'), e.get('title'), e.get('company_name'), e.get('url'), loc,
                           '' if country_of(loc) or e.get('remote') else 'DE', remote=e.get('remote'),
                           typ=jtype(' '.join(e.get('job_types') or [])), date=day(e.get('created_at')), desc=e.get('description') or ''))
    return out


def feed_remotive():
    d = get_json('https://remotive.com/api/remote-jobs', timeout=60) or {}
    return [job('rm', e.get('id'), e.get('title'), e.get('company_name'), e.get('url'), e.get('candidate_required_location') or 'Remote', '',
                remote=True, typ=jtype(e.get('job_type')), date=day(e.get('publication_date')), desc=e.get('description') or '')
            for e in d.get('jobs', [])]


def feed_jobicy():
    d = get_json('https://jobicy.com/api/v2/remote-jobs?count=100', timeout=60) or {}
    return [job('jcy', e.get('id'), html.unescape(e.get('jobTitle') or ''), html.unescape(e.get('companyName') or ''), e.get('url'), e.get('jobGeo') or 'Remote', '',
                remote=True, typ=jtype(' '.join(e.get('jobType') or [])), date=day(e.get('pubDate')), desc=e.get('jobDescription') or '')
            for e in d.get('jobs', [])]


def feed_himalayas():
    out = []
    for off in range(0, 3000, 20):
        d = get_json(f'https://himalayas.app/jobs/api?limit=20&offset={off}')
        if not d or not d.get('jobs'):
            break
        for e in d['jobs']:
            locs = e.get('locationRestrictions') or []
            out.append(job('hm', zlib.crc32(str(e.get('guid') or e.get('applicationLink')).encode()), e.get('title'), e.get('companyName'), e.get('applicationLink'),
                           ', '.join(locs) if locs else 'Remote', '', remote=True, typ=jtype(e.get('employmentType')),
                           date=day(e.get('pubDate')), desc=e.get('description') or ''))
        time.sleep(0.3)
    return out


def feed_remoteok():
    d = get_json('https://remoteok.com/api', timeout=60) or []
    return [job('rok', e.get('id'), e.get('position'), e.get('company'), e.get('url'), e.get('location') or 'Remote', '',
                remote=True, date=day(e.get('date')), desc=e.get('description') or '')
            for e in d if isinstance(e, dict) and e.get('position')]


def feed_muse():
    out = []
    for page in range(0, 100):
        d = get_json(f'https://www.themuse.com/api/public/jobs?page={page}')
        if not d or not d.get('results'):
            break
        for e in d['results']:
            locs = [l.get('name', '') for l in e.get('locations') or []]
            out.append(job('muse', e.get('id'), e.get('name'), (e.get('company') or {}).get('name'), (e.get('refs') or {}).get('landing_page'),
                           locs[0] if locs else '', '', remote='flexible / remote' in ' '.join(locs).lower(), typ=jtype(e.get('type')),
                           date=day(e.get('publication_date')), desc=e.get('contents') or ''))
        time.sleep(0.4)
    return out


FEEDS = {'an': feed_arbeitnow, 'rm': feed_remotive, 'jcy': feed_jobicy, 'hm': feed_himalayas, 'rok': feed_remoteok, 'muse': feed_muse}
SITE_TYPE = {'دوام كامل': 'F', 'دوام جزئي': 'P', 'عقد': 'C', 'تدريب': 'I'}


def site_jobs():
    """The site's own Gulf jobs (data/jobs.json): open on jobs.maelumatii.com, descriptions included."""
    try:
        d = json.load(open(os.path.join(ROOT, 'data', 'jobs.json')))
    except Exception:
        return []
    out = []
    for e in d:
        if e.get('closed') or not e.get('id') or str(e['id']).startswith('jcy-'):
            continue
        x = job('fursa', e['id'], e.get('title'), e.get('company'), f"https://jobs.maelumatii.com/jobs/{e['id']}", e.get('city') or '',
                e.get('countryCode') or '', remote=e.get('remote'), typ=SITE_TYPE.get(e.get('type'), ''), date=e.get('posted') or '',
                desc='\n\n'.join(e.get('paragraphs') or []) or e.get('summary') or '')
        if x:
            x['k'] = e.get('countryCode') or x['k']
            x['g'] = e.get('category') or x['g']
            x['a'] = e.get('applyUrl') or ''
            out.append(x)
    return out


# ---------------------------------------------------------------- main
GULF = {'AE', 'SA', 'QA', 'KW', 'BH', 'OM'}
CAP = 15000


def boards_list():
    import csv, io
    text = None
    try:
        r = requests.get('https://raw.githubusercontent.com/storesignalhq/ats-job-boards/main/boards.csv', timeout=60)
        if r.status_code == 200 and r.text.startswith('ats,'):
            text = r.text
    except Exception:
        pass
    if text is None:
        text = open(os.path.join(HERE, 'boards.csv'), encoding='utf-8').read()
    rows = {(r['ats'], r['slug']): r.get('company_name') or '' for r in csv.DictReader(io.StringIO(text)) if r['ats'] in BOARDS}
    try:
        for s in json.load(open(os.path.join(ROOT, 'data', 'sources.json'))):
            if s.get('type') in BOARDS and s.get('org'):
                rows.setdefault((s['type'], s['org']), s.get('name') or '')
    except Exception:
        pass
    # The three-consecutive-zero-reads prune (rule Main approved 19 Dec, applied 21 Dec). The list is a
    # file so it is reversible: deleting a slug from data/board-prune.json puts that board back on the
    # next run. The yield ledger counts a zero streak only for boards a run actually read, so a board
    # dropped at the deadline can never be pruned here - it has to be read three times first.
    try:
        prune = json.load(open(os.path.join(ROOT, 'data', 'board-prune.json'), encoding='utf-8'))
        gone = set(prune.get('workable') or [])
        kept = {k: v for k, v in rows.items() if not (k[0] == 'workable' and k[1] in gone)}
        if len(kept) != len(rows):
            print(f'PRUNE workable dropped={len(rows) - len(kept)} listed={len(gone)}', flush=True)
        rows = kept
    except FileNotFoundError:
        pass
    return rows


def main():
    t0 = time.time()
    boards = boards_list()
    print(f'{len(boards)} boards', flush=True)
    jobs, gulf, stats = [], Counter(), Counter()
    lock = threading.Lock()

    # When a worker actually picks a board up. A board waiting in the queue is not slow, and the
    # deadline below must never charge it for its wait (17 Dec: measuring from submission dropped
    # 15,090 queued boards and cut the corpus from 329k jobs to 115k).
    board_started = {}
    board_yield = {}
    board_time = {}

    def run(kind, slug, name):
        t_start = time.time()
        board_started[(kind, slug)] = t_start
        try:
            r = BOARDS[kind](slug, name)
            return [x for x in (r or []) if x]
        finally:
            board_started.pop((kind, slug), None)
            with lock:
                board_time[(kind, slug)] = round(time.time() - t_start, 2)

    def collect(fut, kind, slug, name):
        try:
            r = fut.result()
        except Exception as e:
            print('FAIL', kind, slug, e, flush=True)
            return
        with lock:
            jobs.extend(r)
            stats[kind] += len(r)
            by_cc = Counter(x['k'] for x in r if x['k'] in GULF)
            # Yield of this board on this run. A board that was dropped at the deadline is not a
            # read and never reaches here, which is what the pruning rule needs: only boards we
            # actually asked are counted, and only they can earn a zero streak.
            board_yield[f'{kind}/{slug}'] = (len(r), sum(by_cc.values()))
            if by_cc and kind in BOARDS:
                gulf[(kind, slug, name or (r[0]['c'] if r else slug))] = by_cc

    slow = [(k, s, n) for (k, s), n in boards.items() if k == 'workable']
    fast = [(k, s, n) for (k, s), n in boards.items() if k != 'workable']
    # The Workable pool of 3 cannot finish all ~3,375 Workable boards inside a 60-minute deadline when
    # Workable answers slowly, so the tail is dropped. In dict order that tail was the same boards every
    # run - a permanent hole. Shuffle with a logged seed so a slow day costs a different set each time and
    # every board's jobs reach the corpus within a few runs. Set WORLD_SEED to reproduce a run exactly.
    try:
        seed = int(os.environ.get('WORLD_SEED', '') or 0) or int(time.time())
    except ValueError:
        seed = int(time.time())
    random.Random(seed).shuffle(slow)
    print(f'PHASE workable-order shuffled seed={seed} boards={len(slow)} first={slow[0][1] if slow else "-"} last={slow[-1][1] if slow else "-"}', flush=True)
    def phase(name, **kw):
        extra = ' '.join(f'{k}={v}' for k, v in kw.items())
        print(f'PHASE {name} at {time.strftime("%H:%M:%S", time.gmtime())}Z elapsed={int(time.time()-t0)}s {extra}'.rstrip(), flush=True)

    phase('collect-start', boards=len(boards))
    # 19 Dec: the Workable pool was 3 workers against 3,389 boards, and only 1,272 got read inside the
    # 60-minute deadline while the rest sat in the queue. Queue position was never the limit: the API
    # answers 60-110 requests a second from a single client with no 429s when asked, so the pool is.
    # Workable boards are submitted first and the pool is wide enough to clear the list in one run,
    # which is what the three-read prune rule needs.
    ex = cf.ThreadPoolExecutor(40)
    wex = cf.ThreadPoolExecutor(WORKABLE_WORKERS)
    # Printed, not assumed: the width is an env override on the 21 Dec experiment, and a run whose log
    # does not say its own width cannot be compared with another one.
    print(f'PHASE workable-pool workers={WORKABLE_WORKERS} collect_deadline={COLLECT_DEADLINE_S}s', flush=True)
    futs = {wex.submit(run, *t): t for t in slow}
    futs.update({ex.submit(run, *t): t for t in fast})
    feeds = {ex.submit(f): k for k, f in FEEDS.items()}
    started = {f: time.time() for f in futs}
    pending = dict(futs)
    done_n, dropped, timings = 0, [], []
    collect_end = t0 + COLLECT_DEADLINE_S
    while pending:
        done, _ = cf.wait(list(pending), timeout=2, return_when=cf.FIRST_COMPLETED)
        now = time.time()
        for f in done:
            kind, slug, _ = pending.pop(f)
            timings.append((round(now - started[f], 1), kind, slug))
            collect(f, kind, slug, _)
            done_n += 1
        for f in list(pending):
            kind, slug, _ = pending[f]
            began = board_started.get((kind, slug))
            if began is not None and now - began > BOARD_DEADLINE_S:
                pending.pop(f)
                dropped.append((kind, slug, int(now - began)))
                print(f'SLOW {kind}/{slug} dropped after {int(now - began)}s', flush=True)
        if now > collect_end:
            for f in list(pending):
                kind, slug, _ = pending.pop(f)
                began = board_started.get((kind, slug))
                ran = int(now - began) if began else 0
                dropped.append((kind, slug, ran))
                print(f'DEADLINE {kind}/{slug} dropped at {int(now - t0)}s after {ran}s running', flush=True)
            break
        if done_n % 500 < len(done):
            print(f'{done_n}/{len(futs)} {len(jobs)} jobs {int(now-t0)}s', flush=True)
    phase('collect-end', collected=done_n, of=len(futs), dropped=len(dropped))
    # Board yield ledger (Main, 19 Dec): one entry per board we actually read, carrying how many
    # times it has been read, how many Gulf jobs it has ever yielded, and how many reads in a row
    # yielded nothing. The Workable list gets pruned on three consecutive zero reads, from this
    # file, not from an inference over the corpus. Nothing here changes what is collected.
    ypath = os.path.join(ROOT, 'data', 'board-yield.json')
    ledger = {'boards': {}}
    try:
        prev = json.load(open(ypath, encoding='utf-8'))
        if isinstance(prev.get('boards'), dict):
            ledger = prev
    except Exception:
        pass
    now_iso = time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime())

    def epoch(iso):
        try:
            return int(dt.datetime.strptime(iso, '%Y-%m-%dT%H:%M:%SZ').replace(tzinfo=dt.timezone.utc).timestamp())
        except Exception:
            return None

    now_epoch = epoch(now_iso)
    # How often each board is actually read (Main, 20 Dec). The ledger is cumulative, but it used to
    # overwrite the only read timestamp it kept, so the gap between two reads of the same board could
    # not be measured at all - which is why the question "is the half-pool rotation costing us a day"
    # could only be argued. Keep the previous read and the largest gap seen, and the same file answers
    # it without one extra request. This records; it changes nothing about what is collected.
    for key, (njobs, ngulf) in board_yield.items():
        e = ledger['boards'].get(key) or {'r': 0, 'g': 0, 'z': 0}
        prev_lr = e.get('lr')
        if prev_lr:
            e['plr'] = prev_lr
            prev_epoch = epoch(prev_lr)
            if prev_epoch and now_epoch and now_epoch > prev_epoch:
                gap_h = round((now_epoch - prev_epoch) / 3600.0, 2)
                e['glast'] = gap_h
                e['gmax'] = max(float(e.get('gmax', 0)), gap_h)
        e['r'] = int(e.get('r', 0)) + 1
        e['g'] = int(e.get('g', 0)) + ngulf
        e['z'] = 0 if ngulf > 0 else int(e.get('z', 0)) + 1
        e['lr'] = now_iso
        if ngulf > 0:
            e['lg'] = now_iso
        ledger['boards'][key] = e
    ledger['updated_at'] = now_iso
    ledger['last_run'] = {'seed': seed, 'read': len(board_yield), 'of': len(futs)}
    try:
        os.makedirs(os.path.dirname(ypath), exist_ok=True)
        json.dump(ledger, open(ypath, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
        open(ypath, 'a').write('\n')
    except Exception as e:
        print('BOARD-YIELD write failed', e, flush=True)
    zero = sum(1 for v in board_yield.values() if v[1] == 0)
    print(f'PHASE board-yield read={len(board_yield)} zero_gulf={zero} ledger={len(ledger["boards"])}', flush=True)
    # The reading Main asked for: how long a board actually goes between reads, per source family.
    # p50 and max over the boards that have been read at least twice, which is when a gap exists.
    for fam in ('workable', 'greenhouse', 'lever', 'ashby', 'smartrecruiters'):
        gaps = sorted(e['glast'] for k, e in ledger['boards'].items()
                      if k.startswith(fam + '/') and isinstance(e.get('glast'), (int, float)))
        if len(gaps) >= 5:
            print(f'PHASE board-gap {fam} n={len(gaps)} p50={gaps[len(gaps)//2]:.1f}h '
                  f'p95={gaps[int(len(gaps)*0.95)]:.1f}h max={gaps[-1]:.1f}h', flush=True)
    wk = sorted(v for k, v in board_time.items() if k[0] == 'workable')
    if wk:
        print(f'PHASE workable-time read={len(wk)} median={wk[len(wk)//2]}s p95={wk[int(len(wk)*0.95)]}s max={wk[-1]}s', flush=True)
    slowest = sorted(timings, reverse=True)[:10]
    for dur, kind, slug in slowest:
        print(f'SLOWEST {dur}s {kind}/{slug}', flush=True)
    shown = ', '.join(f'{k}/{s}' for k, s, _ in dropped[:20])
    more = f' (+{len(dropped) - 20} more)' if len(dropped) > 20 else ''
    print('DROPPED ' + (shown + more if dropped else 'none'), flush=True)
    phase('feeds-start', feeds=len(feeds))
    feed_end = time.time() + FEED_DEADLINE_S
    for f in list(feeds):
        left = feed_end - time.time()
        if left <= 0:
            print('FEED DEADLINE', feeds[f], 'dropped', flush=True)
            continue
        try:
            r = [x for x in f.result(timeout=left) if x]
            jobs.extend(r)
            stats[feeds[f]] += len(r)
        except cf.TimeoutError:
            print('FEED DEADLINE', feeds[f], 'dropped', flush=True)
        except Exception as e:
            print('FEED FAIL', feeds[f], e, flush=True)
    phase('feeds-end', jobs=len(jobs))
    # Never join workers: a dropped board may still be blocked on a socket, and the run has its
    # output to write. Threads are daemonic to the process, which exits once the files are written.
    ex.shutdown(wait=False)
    wex.shutdown(wait=False)
    site = site_jobs()
    stats['site'] = len(site)
    cutoff = (dt.date.today() - dt.timedelta(days=MAX_AGE_DAYS)).isoformat()
    seen, keep = set(), []
    # site jobs first: on a duplicate, the site's page (Arabic summary) wins
    for j in site + sorted(jobs, key=lambda x: x['p'] or '0000', reverse=True):
        if j['p'] and j['p'] < cutoff:
            continue
        key = (j['t'].lower(), j['c'].lower(), (j['l'] or '').lower().split(',')[0][:24])
        if key in seen:
            continue
        seen.add(key)
        if not j['k']:
            j['k'] = 'REMOTE' if j['r'] else 'XX'
        keep.append(j)
    keep.sort(key=lambda x: x['p'] or '0000', reverse=True)
    by = defaultdict(list)
    for j in keep:
        by[j['k']].append(j)
        if j['r'] and j['k'] != 'REMOTE':
            by['REMOTE'].append(j)
    phase('write-start', keep=len(keep))
    root = os.path.join(OUT, 'api', 'v1')
    os.makedirs(os.path.join(root, 'c'), exist_ok=True)
    counts, totals = {}, {}
    for cc, lst in by.items():
        if cc == 'XX':
            continue
        totals[cc] = len(lst)
        lst = lst[:CAP]
        mine = [j for j in lst if j['d'] and j['k'] == cc]
        nb = max(1, math.ceil(len(mine) / 100))
        buckets = defaultdict(dict)
        rows = []
        for j in lst:
            row = {k: j[k] for k in ('i', 't', 'c', 'l', 'y', 'p', 'u', 'g', 's', 'b', 'x', 'a') if j.get(k)}
            if j['r']:
                row['r'] = 1
            if j['d']:
                row['d'] = 1 if j['k'] == cc else j['k']
            if j['k'] != cc:
                row['k'] = j['k']
            rows.append(row)
        for j in mine:
            buckets[zlib.crc32(j['i'].encode()) % nb][j['i']] = j['d']
        counts[cc] = len(rows)
        json.dump({'n': nb, 'total': totals[cc], 'jobs': rows}, open(os.path.join(root, 'c', f'{cc}.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
        if buckets:
            os.makedirs(os.path.join(root, 'd', cc), exist_ok=True)
            for b, m in buckets.items():
                json.dump(m, open(os.path.join(root, 'd', cc, f'{b}.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
    meta = {'updated': dt.datetime.now(dt.timezone.utc).strftime('%Y-%m-%dT%H:%MZ'), 'total': len(keep),
            'countries': dict(sorted(counts.items(), key=lambda x: -x[1])), 'totals': totals,
            'sources': dict(stats), 'unknown_country': len(by.get('XX', [])),
            'credit': 'Board list: StoreSignal ATS job boards directory (CC BY 4.0)'}
    json.dump(meta, open(os.path.join(root, 'meta.json'), 'w'), ensure_ascii=False, indent=1)
    # boards with jobs where the site is thin come first (Kuwait, Oman, Bahrain, Qatar)
    scarce = {'KW': 4, 'OM': 4, 'BH': 3, 'QA': 2}
    def score(c):
        return sum(v * scarce.get(cc, 1) for cc, v in c.items())
    gb = [{'type': k, 'org': s, 'name': n, 'gulf_jobs': sum(c.values()), 'countries': dict(c), 'score': score(c)}
          for (k, s, n), c in sorted(gulf.items(), key=lambda kv: -score(kv[1]))]
    json.dump(gb, open(os.path.join(OUT, 'gulf_boards.json'), 'w'), ensure_ascii=False, indent=1)
    print('UNKNOWN locations:', Counter(j['l'] for j in by.get('XX', [])).most_common(50))
    print(json.dumps({k: v for k, v in meta.items() if k != 'totals'}, indent=1)[:2500])
    print(f'gulf boards: {len(gb)}; done in {int(time.time()-t0)}s')


    phase('write-end', countries=len(counts))


if __name__ == '__main__':
    main()
    # os._exit, not a normal return: a board dropped above may still own a blocked thread, and
    # interpreter shutdown would wait for it. Everything the run produces is already on disk here.
    sys.stdout.flush()
    os._exit(0)
