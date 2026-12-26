// walkin-content.mjs — نص دليل المقابلات المباشرة (walk-in) بالعربية والإنجليزية.
// المصادر مذكورة في نهاية كل صفحة، ولا نضيف أرقامًا أو مواعيد من عندنا: أي موعد يخص إعلانًا بعينه
// يبقى في الإعلان. وحدة الأحداث في صفحة المدينة لا تُرسم إلا إذا كان في data/walk-ins.json حدث
// مؤكد تاريخه اليوم أو بعده.

const esc = (v = '') => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const AR = {
  lang: 'ar',
  title: 'المقابلات المباشرة في الإمارات: المواعيد المعلنة وما تحتاج معرفته',
  desc: 'دليل عملي للمقابلات المباشرة (walk-in) في الإمارات: كيف تُعلن، وماذا تحمل معك، وكيف تلبس، وماذا يحدث في اليوم نفسه، وكيف تتجنب رسوم التوظيف المزيفة.',
  h1: 'المقابلات المباشرة في الإمارات: المواعيد المعلنة',
  lede: 'المقابلة المباشرة ليست وظيفة، بل طريقة تقديم: تذهب في موعد معلن إلى مكان محدد، وتُقابل المسؤول هناك في اليوم نفسه بدل انتظار ردّ على سيرة ذاتية. هذا الدليل يشرح كيف تعمل فعلًا، وما تحمله معك، وكيف تفرّق بين إعلان حقيقي ورسوم مزيفة. هذه الصفحة تعرض المواعيد المعلنة أولًا، ثم تشرح ما تحتاجه إن لم يكن فيها ما يناسبك.',
  sections: [
    {
      h2: 'كيف تُعلن المقابلة المباشرة',
      html: `<p>الإعلان الجيد يقول أربعة أشياء: التاريخ، ونافذة الوقت، والعنوان أو المكان داخل المبنى، والوظائف المطلوبة. الإعلانات المنشورة عادةً تحدد نافذة نهارية، وكثير منها يختار نافذة مثل «من 10 صباحًا إلى 4 عصرًا»، وتذكر عادةً أن الحضور في أي وقت داخل النافذة يكفي.</p>
<p>مَن يُعلن هذه المقابلات في دبي والإمارات عمومًا: فنادق ومنتجعات تبحث عن طهاة وخدم غرف واستقبال، ومجموعات تجزئة في المولات، وشركات مرافق وخدمات (نظافة، أمن، صيانة)، وشركات نقل ولوجستيات لسائقي الشاحنات والحافلات، وشركات مقاولات. غالبًا يكون المكان مكتب الموارد البشرية في مقر الشركة، أو جناح مؤقت في مول أو مركز معارض، وأحيانًا فندق يستضيف اليوم كاملًا.</p>
<p>القاعدة العملية: إن لم يذكر الإعلان مكانًا يمكنك الوصول إليه بالعنوان، فهو ليس مقابلة مباشرة، بل إعلان توظيف عادي يطلب منك إرسال سيرتك.</p>`,
    },
    {
      h2: 'ماذا تحمل معك',
      html: `<p>هذه هي الحزمة التي تطلبها إعلانات المقابلات المباشرة عادةً، رتّبها في ملف واحد قبل أن تخرج:</p>
<ul>
<li>سيرة ذاتية مطبوعة، ثلاث أو أربع نسخ. النسخة الورقية أهم هنا من الإيميل، لأنك تسلّمها باليد.</li>
<li>صور من الشهادات والخبرة، وأي شهادة مهنية يطلبها الإعلان (رخصة قيادة للوظائف التي تقود).</li>
<li>أسئلتك مكتوبة في دفتر صغير، وقلم، ونسخة من الإعلان نفسه على هاتفك.</li>
</ul>
<p>صورة الجواز أو الإقامة أو Emirates ID ليست جزءًا من الحزمة الافتراضية. قدّمها فقط إذا طلبها صاحب عمل موثّق طلبًا محددًا، وعبر قناته الرسمية وحدها، لا عبر رقم شخصي أو حساب محادثة. وأبقِ كل أصل في حوزتك أثناء المقابلة ولا تتركه مع أحد: الأصل يُطلب عند التوقيع على العرض لا قبل ذلك. وإن أصرّ أحد على الأصل مقابل «حجز الوظيفة»، فهذه إشارة تحذير لا طلب إجراء.</p>`,
    },
    {
      h2: 'ماذا تلبس وكيف تصل',
      html: `<p>المقابلة المباشرة أقرب إلى يوم عمل منها إلى مناسبة: الحضور في وقته جزء من التقييم. اللباس المهني المحافظ (قميص وبنطال قماش للرجل، ولباس محتشم ومهني للمرأة) يناسب كل القطاعات التي تُجري هذه المقابلات، ولا تحتاج بدلة رسمية إلا إن ذكر الإعلان ذلك.</p>
<p>احضر قبل الموعد بنصف ساعة، لا أكثر: الحضور المبكر جدًا يضعك في انتظار طويل، والتأخر قد يُغلق النافذة. وإن كان المكان في منطقة صناعية (القوز، جبل علي، مجمعات دبي للاستثمار) فاحسب زمن الطريق والمواقف، لأنها مناطق يطول فيها الوصول في ساعات الصباح.</p>`,
    },
    {
      h2: 'كيف يسير اليوم',
      html: `<p>في الغالب: تسجيل اسمك عند الاستقبال، ثم انتظار قصير، ثم مقابلة أولى قصيرة (خمس إلى خمس عشرة دقيقة) مع مسؤول التوظيف أو مدير القسم، وأحيانًا اختبار عملي بسيط للوظائف الفنية أو وظائف الخدمة. بعدها يُقال لك أحد ثلاثة أشياء: نكمل معك لمرحلة تالية، أو نتواصل معك، أو لا يناسبنا الآن.</p>
<p>خذ معك أسئلة جاهزة، فهي التي تفرّقك عن الطابور: ما المسمى الوظيفي بالضبط؟ ما الراتب الأساسي والبدلات؟ ما شكل المناوبات؟ هل التأشيرة على الشركة، ومتى تبدأ؟ اسأل عن الراتب صراحةً وبهدوء، فالسؤال مشروع في هذه المقابلات ولا يُحسب عليك سوء أدب.</p>`,
    },
    {
      h2: 'الرسوم: القاعدة التي تحميك',
      html: `<p>في الإمارات، تكاليف التوظيف تقع على صاحب العمل لا على الباحث عن عمل. دليل «اعرف حقوقك» الصادر عن وزارة الموارد البشرية والتوطين ينص على أن صاحب العمل يتحمل مصاريف التوظيف، بما فيها أي مبالغ تُدفع لوكالات التوظيف المرخّصة. وينظّم العلاقة قانون العمل الاتحادي رقم 33 لسنة 2021.</p>
<p>معنى ذلك عمليًا: لا تدفع «رسوم تسجيل» ولا «رسوم ملف» ولا «تأمين موعد» ولا «تكاليف تأشيرة» مقابل وظيفة. ومن يطلب منك ذلك في مقابلة مباشرة، اخرج من المقابلة ولا تكمل. وإن كنت قد دفعت بالفعل، فاحتفظ بالإيصال والمحادثات وتوجّه إلى وزارة الموارد البشرية والتوطين.</p>
<p>وشرطة دبي حذّرت مرارًا من إعلانات توظيف مزيفة ومن أشخاص ينتحلون صفة وكالات توظيف، وطلبت التحقق من الجهة قبل دفع أي مبلغ أو تسليم مستندات. القاعدة المختصرة: وظيفة حقيقية لا تُشترى.</p>`,
    },
    {
      h2: 'إن لم تُقبل',
      html: `<p>الرفض في مقابلة مباشرة ليس حكمًا على سيرتك، فكثير من هذه الأيام يُنظّم لعدد محدد من المقاعد ويُغلق قبل الظهر. اطلب سببًا واحدًا يمكنك إصلاحه: هل المشكلة في الخبرة، أم اللغة، أم عدم توفر تأشيرة قابلة للنقل؟ ثم اسأل إن كان لديهم دور آخر يناسب ملفك، واترك سيرتك معهم.</p>
<p>وسجّل ما حدث: الشركة، والتاريخ، والمسؤول، وما قيل لك. هذا السجل يفيدك في المقابلة التالية، ويفيدك إن وعدوك بشيء ولم ينفذوه.</p>`,
    },
    {
      h2: 'ما لا تجده هنا',
      html: `<p>نجمع هذه المواعيد من إعلانات مؤرخة ينشرها أصحاب العمل، ونعرضها في أعلى الصفحة بتاريخها ووقتها ومكانها كما أُعلنت. إن لم يظهر شيء هذا الأسبوع فمعناه أننا لم نجد إعلانًا مؤرخًا، ولن نضع تاريخًا على حدث قديم لنبدو محدَّثين.</p>
<p>لتصفح الوظائف المفتوحة الآن: <a href="{base}/jobs/">كل الوظائف</a> · <a href="{base}/city/dubai.html">وظائف دبي</a> · <a href="{base}/hiring/this-week.html">أكثر الشركات توظيفًا هذا الأسبوع</a>.</p>`,
    },
  ],
  sources: [
    ['وزارة الموارد البشرية والتوطين — دليل «اعرف حقوقك»', 'https://www.mohre.gov.ae/'],
    ['قانون العمل الاتحادي رقم 33 لسنة 2021 (بوابة التشريعات)', 'https://uaelegislation.gov.ae/'],
    ['البوابة الرسمية لحكومة الإمارات — البحث عن عمل', 'https://u.ae/en/information-and-services/jobs'],
    ['البوابة الرسمية — نصائح لتجنّب الاحتيال في العمل والتأشيرات', 'https://u.ae/en/information-and-services/visa-and-emirates-id/visa-information/tips-to-avoid-labour-and-visa-fraud'],
  ],
  updatedLabel: 'آخر تحديث',
  notListingsNote: 'قائمة مواعيد معلنة، لا دليل إنشاء',
};

export const EN = {
  lang: 'en',
  title: 'Walk-in interviews in the UAE: announced dates and what to know',
  desc: 'A practical guide to walk-in interviews in the UAE: how they are announced, what to carry, what to wear, how the day runs, and how to avoid fake recruitment fees.',
  h1: 'Walk-in interviews in the UAE: announced dates',
  lede: 'A walk-in interview is not a job, it is a way of applying: you go to an announced place at an announced time and meet the hiring team that day instead of waiting for a reply to a CV. This guide explains how they actually run, what to carry, and how to tell a real notice from a fee scam. This is a guide, not a listings page.',
  sections: [
    {
      h2: 'How a walk-in is announced',
      html: `<p>The notice states four things: the date, the time window, the address or the place inside the building, and the roles being hired. Notices usually set a daytime window, often something like 10:00 to 16:00, and usually say that arriving any time inside it is fine.</p>
<p>Who runs them in Dubai and the wider UAE: hotels and resorts hiring chefs, room attendants and front-desk staff; retail groups hiring in malls; facilities and services companies (cleaning, security, maintenance); transport and logistics companies hiring truck and bus drivers; and contractors. The venue is usually the company's HR office, a temporary desk in a mall or exhibition centre, or a hotel hosting the day.</p>
<p>The practical rule: if a notice gives no place you can physically reach, it is not a walk-in, it is an ordinary job advert asking for a CV.</p>`,
    },
    {
      h2: 'What to carry',
      html: `<p>This is the pack walk-in notices ask for, assembled in one folder before you leave:</p>
<ul>
<li>A printed CV, three or four copies. The paper copy matters more here than email, because you hand it over.</li>
<li>Copies of certificates and experience letters, plus any licence the notice asks for (a driving licence for driving roles).</li>
<li>Your questions written down, a pen, and the notice itself on your phone.</li>
</ul>
<p>Passport, residency and Emirates ID copies are not part of the default pack. Provide them only when a verified employer specifically asks for them, and only through that employer's official channel, never to a personal number or a chat account. Keep every original in your possession at the interview and never leave it with anyone: originals are for the offer stage, not before. If someone insists on an original "to hold the job", that is a warning sign, not a procedure.</p>`,
    },
    {
      h2: 'What to wear and when to arrive',
      html: `<p>A walk-in is closer to a work day than to an occasion: turning up on time is part of the assessment. Conservative business dress (shirt and smart trousers for men, modest professional dress for women) suits every sector that runs these, and you do not need a formal suit unless the notice says so.</p>
<p>Arrive about thirty minutes early, not more: arriving far too early leaves you waiting a long time, and arriving late can close the window. If the venue is in an industrial area (Al Quoz, Jebel Ali, Dubai Investments Park), allow for traffic and parking, because mornings there are slow.</p>`,
    },
    {
      h2: 'How the day runs',
      html: `<p>Usually: you register your name at reception, wait briefly, then sit a short first interview of five to fifteen minutes with a recruiter or department manager, sometimes with a simple practical test for technical or service roles. Then one of three things is said: we are taking you forward, we will be in touch, or not a fit right now.</p>
<p>Bring your own questions, because they are what separate you from the queue: what exactly is the job title? What is the basic salary and what allowances? What do the shifts look like? Is the visa on the company, and when does it start? Ask about pay plainly and calmly; in this format the question is expected, not rude.</p>`,
    },
    {
      h2: 'Fees: the rule that protects you',
      html: `<p>In the UAE, recruitment costs sit with the employer, not the jobseeker. The Ministry of Human Resources and Emiratisation's "Know Your Rights" guidance states that the employer bears recruitment expenses, including any amounts paid to licensed recruitment agencies, and the relationship is governed by Federal Decree-Law No. 33 of 2021 on the Regulation of Employment Relations.</p>
<p>In practice: you do not pay a registration fee, a file fee, a booking fee or visa costs to get a job. If someone at a walk-in asks for money, leave the interview and do not continue. If you have already paid, keep the receipt and the messages and take it to MOHRE.</p>
<p>Dubai Police have warned repeatedly about fake recruitment adverts and about people posing as recruitment agencies, and advise verifying the employer before paying anything or handing over documents. The short rule: a real job is not bought.</p>`,
    },
    {
      h2: 'If you are turned away',
      html: `<p>Being turned away at a walk-in is not a verdict on your CV: many of these days are run for a fixed number of seats and close before noon. Ask for one reason you can fix: is it experience, language, or not having a transferable visa? Then ask whether another role fits your file, and leave your CV with them.</p>
<p>Write down what happened: company, date, who you spoke to, what was said. That record helps you at the next interview, and it helps you if a promise is not kept.</p>`,
    },
    {
      h2: 'What this page is not',
      html: `<p>This page is a guide, not a listings page. We do read employers' official careers pages, and those pages do not usually publish walk-in dates, which is why we cannot show you a daily list of them yet. When we hold a verified event with a date, a venue and a source, it appears at the top of the city page and is stamped with the time it was verified. If nothing appears, it means we have no verified event today, and we will not put today's date on an old event to look current.</p>
<p>To browse open roles now: <a href="{base}/jobs/">all jobs</a> · <a href="{base}/city/dubai.html">jobs in Dubai</a> · <a href="{base}/hiring/this-week.html">companies hiring this week</a>.</p>`,
    },
  ],
  sources: [
    ['Ministry of Human Resources and Emiratisation — Know Your Rights', 'https://www.mohre.gov.ae/'],
    ['Federal Decree-Law No. 33 of 2021 (UAE legislation portal)', 'https://uaelegislation.gov.ae/'],
    ['UAE Government portal — searching for a job', 'https://u.ae/en/information-and-services/jobs'],
    ['UAE Government portal — tips to avoid labour and visa fraud', 'https://u.ae/en/information-and-services/visa-and-emirates-id/visa-information/tips-to-avoid-labour-and-visa-fraud'],
  ],
  updatedLabel: 'Last updated',
  notListingsNote: 'Announced dates, not a general guide',
};

// وحدة الأحداث: تُرسم فقط عند وجود حدث مؤكد تاريخه اليوم أو بعده.
export function eventsBlock(events, lang) {
  const ar = lang === 'ar';
  const now = Date.now();
  const today = new Date(now).toLocaleDateString('en-CA', { timeZone: 'Asia/Dubai' });
  const week = new Date(now + 7 * 864e5).toISOString().slice(0, 10);
  const all = (events || []).filter((e) => e && e.date);
  // حدث انتهى وقته المعلن يخرج من قائمة الحضور فورًا ويبقى موسومًا «انتهت» بدل أن يُحذف.
  const ended = (e) => {
    if (e.ends_at) return Date.parse(e.ends_at) <= now;
    const last = e.date_end || e.date;
    if (last > today) return false;
    return last < today;
  };
  const upcoming = all.filter((e) => (e.date_end || e.date) >= today);
  const live = upcoming.filter((e) => !ended(e)).sort((a, b) => a.date.localeCompare(b.date));
  const endedToday = upcoming.filter(ended).sort((a, b) => a.date.localeCompare(b.date));
  const soon = live.filter((e) => e.date <= week);
  const walkins = soon.filter((e) => e.kind === 'walkin');
  const regs = soon.filter((e) => e.kind !== 'walkin');
  const nextUp = live.slice(0, 6);
  const fmt = (d) => {
    if (!d) return '';
    try {
      return new Date(`${d}T12:00:00Z`).toLocaleDateString(ar ? 'ar-AE' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', numberingSystem: 'latn' });
    } catch { return d; }
  };
  const when = (e) => (e.date_end && e.date_end !== e.date ? `${fmt(e.date)} – ${fmt(e.date_end)}` : fmt(e.date));
  const label = (e) => {
    const k = e.source_kind || (e.source_url ? 'repost' : 'none');
    if (k === 'employer') return ar ? 'إعلان صاحب العمل' : "employer's announcement";
    if (k === 'social') return ar ? 'منشور الشركة الرسمي' : "the company's own post";
    if (k === 'repost') return ar ? 'إعادة نشر (المصدر: UAE Fresher)' : 'repost (source: UAE Fresher)';
    if (k === 'map') return ar ? 'الموقع على الخريطة — وليس إعلانًا' : 'location on a map, not an announcement';
    if (k === 'whatsapp') return ar ? 'قناة واتساب — غير رسمية' : 'WhatsApp channel, not official';
    return ar ? 'لا نملك إعلانًا يمكن التحقق منه' : 'we hold no checkable announcement';
  };
  const row = (e, isEnded) => {
    const time = e.time ? esc(e.time) : `<i>${ar ? 'الوقت لم يُعلن' : 'time not announced'}</i>`;
    const venue = e.venue ? esc(e.venue) : `<i>${e.kind === 'register' ? (ar ? 'المكان يُبلَّغ للمرشحين بعد التسجيل' : 'venue given to shortlisted candidates after registration') : (ar ? 'المكان لم يُعلن' : 'venue not announced')}</i>`;
    const src = e.source_url ? `<a href="${esc(e.source_url)}" rel="nofollow noopener">${label(e)}</a>` : `<span class="muted-note">${label(e)}</span>`;
    return `<li${isEnded ? ' class="is-ended" style="opacity:.6"' : ''}><b>${esc(e.employer || e.headline || '')}</b>${e.positions ? ` · ${esc(e.positions)}` : ''}${isEnded ? ` · <b>${ar ? 'انتهت' : 'ended'}</b>` : ''}<br>${when(e)} · ${time}<br>${venue} · ${src}</li>`;
  };
  const head = `<h2>${ar ? 'مقابلات مباشرة بتواريخ معلنة' : 'Walk-in interviews with announced dates'}</h2>`;
  const rule = `<p class="muted-note">${ar
    ? 'يخرج الحدث من قائمة الحضور في وقت انتهائه المعلن بتوقيت الإمارات، لا في نهاية اليوم. وإذا ذكر الإعلان وقت البدء وحده، نعدّه منتهيًا بعد أربع ساعات من البدء.'
    : 'An event leaves the attendable list at its announced end time in UAE time, not at the end of the day. Where the notice gives only a start time, we treat it as ended four hours after that start.'}</p>`;
  const note = `<p class="muted-note">${ar
    ? 'التواريخ والأوقات والأماكن كما أعلنها أصحاب العمل. نسمّي نوع الرابط: إعلان صاحب العمل، أو منشور الشركة، أو إعادة نشر، أو خريطة، ونقول صراحةً حين لا نملك إعلانًا يمكن التحقق منه.'
    : "Dates, times and venues are as the employers announced them. We name what each link is: the employer's announcement, the company's own post, a repost, or a map, and we say plainly when we hold no checkable announcement."}</p>`;
  const block = (title, list, emptyLine, isEnded) => `<h3>${title}</h3>${list.length
    ? `<ul class="walkin-list">${list.map((e) => row(e, isEnded)).join('')}</ul>`
    : `<p>${emptyLine}</p>`}`;
  if (!live.length && !endedToday.length) {
    return `<div class="panel" style="margin-top:20px">${head}<p>${ar
      ? 'لا توجد مقابلات مباشرة بتواريخ معلنة الآن. نضيف الحدث فقط عندما ينشر صاحب العمل تاريخه، ولا نعرض حدثًا بلا تاريخ.'
      : 'There are no walk-in interviews with announced dates right now. We add an event only when the employer publishes its date, and we never list an event without one.'}</p>${note}</div>`;
  }
  const intro = soon.length
    ? (ar ? `هذا الأسبوع: ${walkins.length} ${walkins.length >= 3 && walkins.length <= 10 ? 'أحداث يمكن الحضور إليها بلا موعد' : 'حدثًا يمكن الحضور إليه بلا موعد'}، و${regs.length} ${regs.length >= 3 && regs.length <= 10 ? 'أحداث تشترط تسجيلًا أو ترشيحًا أولًا' : 'حدثًا يشترط تسجيلًا أو ترشيحًا أولًا'}.` : `This week: ${walkins.length} you can attend without an appointment and ${regs.length} that require registration or shortlisting first.`)
    : (ar ? 'لا شيء هذا الأسبوع. هذه أقرب المواعيد المعلنة:' : 'Nothing this week. These are the next announced dates:');
  const lists = soon.length
    ? `${block(ar ? 'حضور بدون موعد' : 'No appointment needed', walkins, ar ? 'لا شيء هذا الأسبوع.' : 'None this week.', false)}
       ${block(ar ? 'بتسجيل أو ترشيح مسبق — لا تذهب قبل أن تُستدعى' : 'Registration or shortlisting first — do not travel before you are called', regs, ar ? 'لا شيء هذا الأسبوع.' : 'None this week.', false)}`
    : `${block(ar ? 'أقرب المواعيد' : 'Next announced dates', nextUp, '', false)}`;
  const endedBlock = endedToday.length ? block(ar ? 'انتهت اليوم' : 'Ended today', endedToday, '', true) : '';
  // Main, 26 Dec: the page showed 46 of the 50 announced dates because `soon` stops at seven days, and
  // the four later ones (3 Jan, 4 Jan, 15 Jan, 29 Jan) simply vanished. Widening `soon` would have put
  // 29 January under a heading that says "this week", so the window stays and the rest gets its own
  // block. Every announced date is now on the page and every heading is still true.
  const later = live.filter((e) => e.date > week);
  const laterBlock = later.length ? block(ar ? 'مواعيد لاحقة بعد هذا الأسبوع' : 'Later dates, beyond this week', later, '', false) : '';
  return `<div class="panel" style="margin-top:20px">${head}<p>${intro}</p>${lists}${laterBlock}${endedBlock}${rule}${note}</div>`;
}

// أقسام خاصة بالمدينة تُضاف إلى نسخة المدينة وحدها، حتى لا تكون نسخة مطابقة للدليل العام.
export const AR_CITY = {
  dubai: {
    title: 'المقابلات المباشرة في دبي: أين تُقام وماذا تأخذ معك',
    desc: 'دليل المقابلات المباشرة في دبي: أين تُقام عادةً، وما نافذة الوقت التي تعلنها الشركات، وماذا تحمل معك، وكيف تتجنب رسوم التوظيف المزيفة.',
    h1: 'المقابلات المباشرة في دبي',
    lede: 'دليل عملي لمقابلات اليوم نفسه في دبي: أين تُقام، وكيف تصل، وماذا تحمل معك. المواعيد المعلنة في دبي تظهر أولًا بتاريخها ووقتها ومكانها، ومنها ما يُحضر بلا موعد ومنها ما يشترط تسجيلًا أو ترشيحًا أولًا.',
    sections: [
      {
        h2: 'أين تُقام عادةً في دبي',
        html: `<p>تتوزع أماكن المقابلات المباشرة في دبي عمومًا على ثلاثة أنواع: مكتب الموارد البشرية داخل مقر الشركة (وهو الأكثر شيوعًا في الفنادق والمجموعات الفندقية)، وجناح أو منصة مؤقتة داخل مول لمجموعات التجزئة، ومقر أو مستودع في المناطق الصناعية مثل القوز وجبل علي ومجمع دبي للاستثمار لشركات المرافق واللوجستيات والنقل.</p>
<p>لذلك لا تفترض أن العنوان مكتب الشركة في وسط المدينة: راجع الإعلان وحدد المبنى والمدخل قبل أن تتحرك، فبعض هذه المواقع بعيد عن محطات المترو ويحتاج تاكسي أو مواقف.</p>`,
      },
      {
        h2: 'متى تذهب',
        html: `<p>الإعلانات المنشورة تحدد نافذة نهارية، إما صباحية قصيرة أو نافذة تمتد إلى العصر، وتذكر عادةً أن الحضور في أي وقت داخلها مقبول. لا تعتمد على وقت شائع بين الشركات، فكل إعلان يحدد نافذته بنفسه، والإعلان هو المرجع.</p>`,
      },
    ],
  },
};

export const EN_CITY = {
  dubai: {
    title: 'Walk-in interviews in Dubai: where they are held and what to bring',
    desc: 'A guide to walk-in interviews in Dubai: where they are usually held, the time windows employers announce, what to carry, and how to avoid fake recruitment fees.',
    h1: 'Walk-in interviews in Dubai',
    lede: 'A practical guide to same-day interviews in Dubai: where they happen, how to get there, and what to carry. This is a guide, not a listings page, and any verified event appears at the top with the time it was checked.',
    sections: [
      {
        h2: 'Where they are usually held in Dubai',
        html: `<p>In Dubai, walk-ins happen in three kinds of place: the HR office inside the company's own building, which is the most common for hotels and hotel groups; a temporary desk inside a mall for retail groups; and a site or warehouse in industrial areas such as Al Quoz, Jebel Ali and Dubai Investments Park for facilities, logistics and transport companies.</p>
<p>So do not assume the address is a head office downtown: check the building and the entrance in the notice before you travel, because some of these sites are far from metro stations and need a taxi or parking.</p>`,
      },
      {
        h2: 'When to go',
        html: `<p>Notices set a daytime window, either a short morning slot or a window running into the afternoon, and usually say that arriving any time inside it is fine. Do not rely on a common time across companies: each notice sets its own window, and the notice is the authority.</p>`,
      },
    ],
  },
};

