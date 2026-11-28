// مقالات التوظيف: نص عربي وإنجليزي مع مصادر رسمية. التاريخ = تاريخ آخر مراجعة للمصادر.
const REVIEWED = '2026-11-28';
const NCS_CV = { name: 'National Careers Service (UK): How to write a CV', url: 'https://nationalcareers.service.gov.uk/careers-advice/cv-sections' };
const NCS_STAR = { name: 'National Careers Service (UK): The STAR method', url: 'https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method/' };
const COS_CL = { name: 'CareerOneStop (US Department of Labor): Cover letters', url: 'https://www.careeronestop.org/JobSearch/Resumes/cover-letters.aspx' };
const COS_INT = { name: 'CareerOneStop: Interview tips', url: 'https://www.careeronestop.org/JobSearch/Interview/interview-tips.aspx' };
const COS_NEG = { name: 'CareerOneStop: Negotiate your salary', url: 'https://www.careeronestop.org/JobSearch/Interview/negotiate-your-salary.aspx' };
const UAE_OFFER = { name: 'UAE Government portal: Job offers and the employment process', url: 'https://u.ae/en/information-and-services/jobs/Sector-of-employment/employment-in-the-private-sector/job-offers-and-the-employment-process' };
const UAE_PERMITS = { name: 'UAE Government portal: Work permits', url: 'https://u.ae/en/information-and-services/jobs/sector-of-employment/employment-in-the-private-sector/work-permits' };
const UAE_EOS = { name: 'UAE Government portal: End of service benefits for workers in the private sector', url: 'https://u.ae/en/information-and-services/jobs/sector-of-employment/employment-in-the-private-sector/end-of-service-benefits-for-employees-in-the-private-sector' };
const KSA_EOS = { name: 'Saudi Ministry of Human Resources and Social Development: End-of-service award regulations', url: 'https://www.hrsd.gov.sa/en/knowledge-centre/articles/317' };
const KSA_TRANSFER = { name: 'Saudi Ministry of Human Resources and Social Development: Transferring expatriate worker service', url: 'https://www.hrsd.gov.sa/en/ministry-services/services/%D9%86%D9%82%D9%84-%D8%AE%D8%AF%D9%85%D8%A9-%D8%B9%D8%A7%D9%85%D9%84-%D9%88%D8%A7%D9%81%D8%AF' };
const QA_LAW = { name: 'Al Meezan (Qatar Legal Portal): Law No. 14 of 2004, Labour Law, Chapter Four (Articles 54 and 56)', url: 'https://www.almeezan.qa/LawArticles.aspx?LawTreeSectionID=12642&language=en&lawId=3961' };
const BH_SIO = { name: 'Social Insurance Organization (Bahrain): End of Service Gratuity for non-Bahrainis', url: 'https://www.sio.gov.bh/en/end-of-service-gratuity-for-non-bahrainis' };
const OM_LAW = { name: 'Royal Decree 53/2023 Issuing the Labour Law (decree.om), Articles 40 and 61', url: 'https://decree.om/2023/rd20230053/' };

export const REVIEW_DATE = REVIEWED;
export const articles = [
  {
    slug: 'how-to-write-a-cv',
    cat: 'admin',
    sources: [NCS_CV, NCS_STAR],
    ar: {
      title: 'كيف تكتب سيرة ذاتية واضحة: الأقسام والتنسيق والتخصيص للوظيفة',
      desc: 'دليل مختصر لكتابة السيرة الذاتية: الأقسام الأساسية، التنسيق، تخصيص السيرة لكل إعلان وظيفة، وطريقة STAR لعرض الإنجازات. مبني على مصادر رسمية.',
      intro: 'السيرة الذاتية هي أول فرصة لتقديم نفسك لصاحب العمل. صاحب العمل يستلم عددًا كبيرًا من السير ويقرر بسرعة من يستدعي للمقابلة، لذلك الوضوح وسهولة القراءة هما الأساس.',
      sections: [
        { h: 'التنسيق', p: ['توصي خدمة المسارات المهنية الحكومية في بريطانيا بالنقاط التالية:'], ul: ['خط واضح مثل Arial أو Times New Roman أو Calibri بحجم 11 أو أكبر.', 'أسلوب واحد ثابت في كل الصفحات.', 'عناوين ونقاط لتسهيل القراءة.', 'كلام مباشر وواضح.', 'اطلب من شخص آخر مراجعة الإملاء والقواعد.'] },
        { h: 'الأقسام الأساسية', p: ['تضم السيرة عادةً: بيانات التواصل، مقدمة قصيرة، التعليم، الخبرة العملية، والمراجع. في بيانات التواصل اكتب اسمك ورقم هاتفك وبريدك الإلكتروني ورابط ملفك المهني (مثل LinkedIn) إن وُجد.'] },
        { h: 'خصّص السيرة لكل وظيفة', p: ['اقرأ إعلان الوظيفة: الوصف والشروط الأساسية ومعلومات الشركة، ثم اكتب سيرتك بما يناسب الوظيفة والشركة. مثلًا أبرز المهارات التي طلبها الإعلان. وعند تحديث سيرة قديمة أضف الإنجازات والمهارات الجديدة واحذف المعلومات القديمة وتأكد من صحة بيانات التواصل.'] },
        { h: 'اعرض إنجازاتك بطريقة STAR', p: ['طريقة STAR تساعدك على ترتيب الأمثلة: الموقف (Situation)، المهمة (Task)، ما فعلته (Action)، والنتيجة (Result). تستخدم في السيرة وخطاب التقديم والمقابلة. اختر أمثلة قصيرة تناسبك، ويمكن أن تكون من العمل أو التطوع، وكن مستعدًا لأسئلة المتابعة عنها.'] },
        { h: 'ملاحظة خاصة بنا', p: ['لا يوجد قالب واحد مطلوب في كل دول الخليج. اتبع تعليمات الإعلان إن حددت صيغة أو لغة أو ملفًا معينًا. يمكنك إنشاء مسودة جاهزة بسرعة من أداة السيرة الذاتية في الموقع، دون حساب.'] },
      ],
    },
    en: {
      title: 'How to write a clear CV: sections, format and tailoring to the job',
      desc: 'A short guide to writing a CV: core sections, formatting, tailoring it to each job advert, and the STAR method for showing achievements. Based on official sources.',
      intro: 'A CV is your first chance to present yourself to an employer. Employers receive many CVs and decide quickly who to interview, so clarity and easy reading come first.',
      sections: [
        { h: 'Formatting', p: ['The UK government careers service recommends:'], ul: ['A clear font such as Arial, Times New Roman or Calibri, size 11 or bigger.', 'The same style throughout.', 'Headings and bullet points to make it easier to read.', 'Clear, to-the-point wording.', 'Ask someone else to check spelling and grammar.'] },
        { h: 'Core sections', p: ['A CV usually has contact details, a short introduction, education, work history and references. For contact details, give your name, phone number, email address and a link to your work network profile (such as LinkedIn) if you have one.'] },
        { h: 'Tailor it to each job', p: ['Read the job advert: the description, essential criteria and company details. Then write your CV to match the job and the company, for example by highlighting the skills the advert asks for. When updating an old CV, add new achievements and skills, remove outdated information and check your contact details.'] },
        { h: 'Show achievements with STAR', p: ['The STAR method structures your examples: Situation, Task, Action, Result. It works in a CV, a cover letter and an interview. Use short examples that suit you, from work, home or volunteering, and be ready for follow-up questions about them.'] },
        { h: 'Our note', p: ['There is no single CV format required across the Gulf. Follow the advert if it asks for a specific format, language or file. You can create a ready draft quickly with the CV builder on this site, with no account.'] },
      ],
    },
  },
  {
    slug: 'using-ai-to-write-your-cv',
    cat: 'tech',
    sources: [COS_CL, NCS_CV],
    ar: {
      title: 'الكتابة بالذكاء الاصطناعي: ماذا يفعل في السيرة وخطاب التقديم وماذا لا يفعل',
      desc: 'كيف تستخدم أدوات الذكاء الاصطناعي في مسودة السيرة الذاتية وخطاب التقديم، وما الذي يجب أن تراجعه بنفسك. مع مصادر رسمية.',
      intro: 'أدوات الذكاء الاصطناعي تسرّع كتابة المسودة الأولى، لكنها لا تعرف خبرتك الحقيقية ولا ما يريده صاحب العمل بالضبط. القرار والمراجعة عليك.',
      sections: [
        { h: 'ما تقوله المصادر الرسمية', p: ['خدمة CareerOneStop التابعة لوزارة العمل الأمريكية تقول إن استخدام أدوات مثل ChatGPT أو Microsoft Copilot للمساعدة في كتابة خطاب التقديم أمر مقبول. يمكنك أن تعطي الأداة سيرتك وإعلان الوظيفة وتطلب مسودة، ثم عليك تعديل الخطاب ليعكس أسلوبك ومهاراتك وخبرتك واهتمامك بالوظيفة.'] },
        { h: 'ما يفيد فيه الذكاء الاصطناعي', p: [], ul: ['اقتراح ترتيب للأقسام وصياغة أولى للجمل.', 'تحويل أفكارك أو نقاطك إلى فقرات أوضح.', 'اقتراح كلمات من إعلان الوظيفة يمكنك استخدامها إن كانت تنطبق عليك فعلًا.'] },
        { h: 'ما لا يفعله ولا يضمنه', p: [], ul: ['لا يعرف تفاصيل عملك وأرقامك إلا إذا كتبتها أنت.', 'قد يكتب معلومات غير صحيحة أو مبالغًا فيها، ولذلك راجع كل جملة.', 'لا يضمن أن تُقبل أو تُستدعى للمقابلة.'] },
        { h: 'خطوات عملية', p: ['اجعل سيرتك الأصلية صحيحة أولًا، ثم استخدم الأداة في الصياغة فقط. اقرأ المخرجات بصوت مسموع. احذف أي ادعاء لا تستطيع شرحه في المقابلة. وخصّص النص لكل وظيفة كما توصي خدمة المسارات المهنية البريطانية.'] },
      ],
    },
    en: {
      title: 'Using AI to write your CV: what it does and what it does not do',
      desc: 'How to use AI tools for a CV or cover letter draft, and what you still have to check yourself. With official sources.',
      intro: 'AI tools can speed up a first draft, but they do not know your real experience or exactly what an employer wants. The decisions and the checking are yours.',
      sections: [
        { h: 'What official sources say', p: ['CareerOneStop, run by the US Department of Labor, says it is fine to use AI programs such as ChatGPT or Microsoft Copilot to help write cover letters. You can give the tool your resume and the job posting and ask for a draft. Then edit the letter so it reflects your own voice, your skills and experience, and your interest in the position.'] },
        { h: 'Where AI helps', p: [], ul: ['Suggesting a section order and a first wording of sentences.', 'Turning your notes into clearer paragraphs.', 'Suggesting words from the job advert that you can use if they truly apply to you.'] },
        { h: 'What it does not do or guarantee', p: [], ul: ['It does not know your work details and numbers unless you write them.', 'It can produce inaccurate or exaggerated statements, so check every sentence.', 'It does not guarantee you will be shortlisted or interviewed.'] },
        { h: 'Practical steps', p: ['Make your base CV correct first, then use the tool only for wording. Read the output aloud. Delete any claim you could not explain in an interview. Tailor the text to each job, as the UK careers service advises.'] },
      ],
    },
  },
  {
    slug: 'cover-letter-guide',
    cat: 'admin',
    sources: [COS_CL],
    ar: {
      title: 'خطاب التقديم: متى تكتبه وكيف ترتبه في 3 إلى 4 فقرات',
      desc: 'متى تحتاج خطاب تقديم، وما الأقسام التي يضمها، وطول مناسب له. ملخص من CareerOneStop.',
      intro: 'خطاب التقديم هو المكان الذي تعرض فيه مهاراتك وتوضح اهتمامك بالوظيفة. كثير من أصحاب العمل لا يطلبونه، لكن في بعض الحالات يفيدك.',
      sections: [
        { h: 'متى تكتب خطابًا؟', p: [], ul: ['إذا طلب الإعلان خطاب تقديم، فاكتبه.', 'إذا كان الخطاب اختياريًا، فمن الجيد إرساله لتوضيح مدى مناسبتك للوظيفة أو شرح فجوة في الخبرة أو سبب اهتمامك بهذه الشركة.', 'إذا طُلب منك إرسال سيرتك بالبريد، يمكن أن يكون نص الرسالة نفسه هو الخطاب.'] },
        { h: 'الطول والبنية', p: ['الخطاب الجيد حوالي 200 إلى 400 كلمة في 3 إلى 4 فقرات قصيرة، ومكتوب خصيصًا لكل وظيفة.'], ul: ['العنوان والتحية: التاريخ واسمك ورقم هاتفك وبريدك، ويفضل توجيه الخطاب لشخص محدد إن أمكن.', 'مقدمة قصيرة: من أنت وسبب كتابتك وكيف عرفت بالوظيفة.', 'أبرز نقاطك: في فقرتين أو ثلاث، لخّص مهاراتك وتعليمك وخبرتك وإنجازاتك التي تفيد الشركة، واذكر لماذا تريد العمل لديهم.', 'الخاتمة: اشكر القارئ، واذكر كيف ستتابع أو أنك تتطلع للرد.'] },
        { h: 'نصيحة', p: ['استخدم أمثلة ولغة مختلفة عمّا في سيرتك حتى لا يكون الخطاب تكرارًا لها. ويمكنك استخدام أداة ذكاء اصطناعي للمسودة ثم تعدلها بنفسك، كما في مقال الكتابة بالذكاء الاصطناعي.'] },
      ],
    },
    en: {
      title: 'Cover letter guide: when to write one and how to fit it in 3 to 4 paragraphs',
      desc: 'When you need a cover letter, which sections it has and a sensible length. A summary of CareerOneStop guidance.',
      intro: 'A cover letter is where you present your skills and show interest in a position. Many employers do not ask for one, but in some cases it helps you.',
      sections: [
        { h: 'When to write one', p: [], ul: ['If the posting asks for a cover letter, write one.', 'If it is optional, it is a good idea to include one to show how you match the job, explain gaps, or describe your interest in the employer.', 'If you are asked to email your resume, the email body can serve as the cover letter.'] },
        { h: 'Length and structure', p: ['A good letter is about 200 to 400 words in 3 to 4 short paragraphs, tailored to each position.'], ul: ['Heading and greeting: date, your name, phone and email, addressed to a specific person where possible.', 'Brief introduction: who you are, why you are writing, how you found the job.', 'Your highlights: in two or three paragraphs, summarise the skills, education, experience and achievements that could help the employer, and say why you want to work for them.', 'Closing: thank the reader and say how you will follow up or that you look forward to hearing back.'] },
        { h: 'Tip', p: ['Use different examples and wording from your CV so the letter is not a repeat. You can use an AI tool for a draft and then edit it yourself, as covered in our article on using AI to write your CV.'] },
      ],
    },
  },
  {
    slug: 'interview-preparation',
    cat: 'hr',
    sources: [COS_INT, NCS_STAR],
    ar: {
      title: 'التحضير للمقابلة الوظيفية: الأسئلة والأمثلة وما تفعله يوم المقابلة',
      desc: 'كيف تستعد للمقابلة الوظيفية: مراجعة الأسئلة الشائعة، تجهيز أمثلة بطريقة STAR، أسئلة تسألها أنت، وتنظيم يوم المقابلة. مبني على مصادر رسمية.',
      intro: 'المقابلة فرصة لعرض مهاراتك ولمعرفة هل الوظيفة والشركة مناسبتان لك. التحضير المسبق أهم من الحفظ.',
      sections: [
        { h: 'قبل المقابلة', p: [], ul: ['راجع الأسئلة الشائعة وتدرب على الإجابة مع شخص آخر أو أمام المرآة.', 'جهّز قصصًا قصيرة عن مهاراتك: نقاط قوتك، استعدادك للعمل والمرونة، القيادة، التعلم، ومساهماتك في أماكن عملت أو تطوعت فيها.', 'لكل شرط في إعلان الوظيفة، اكتب ما تملكه من مؤهلات. إن وجدت نقصًا فخطط لكيفية شرحه وإقناعهم بقدرتك على التعلم.', 'اكتب أسئلة تريد طرحها، مثل: ما المهام اليومية؟ وكيف يُقاس الأداء ومن يقيّمه؟ وكيف هو الهيكل التنظيمي؟'] },
        { h: 'استخدم طريقة STAR', p: ['رتّب أمثلتك: الموقف، المهمة، ما فعلته، النتيجة. اجعل الأمثلة قصيرة وبأسلوب حواري كي لا تبدو محفوظة، وكن مستعدًا لأسئلة المتابعة.'] },
        { h: 'يوم المقابلة', p: [], ul: ['اخرج مبكرًا لتصل قبل الموعد بعشر إلى خمس عشرة دقيقة.', 'خذ دفترًا وأقلامًا.', 'ارتدِ ما يناسب طبيعة الوظيفة.', 'أغلق هاتفك.', 'استمع جيدًا وأجب بصدق ووضوح. إن لم تفهم السؤال فاطلب إعادته.'] },
        { h: 'في النهاية', p: ['اختم المقابلة بانطباع جيد. هذه الأسئلة والنصائح مأخوذة من CareerOneStop وخدمة المسارات المهنية البريطانية، وهي إرشادات عامة وليست خاصة بدولة خليجية بعينها.'] },
      ],
    },
    en: {
      title: 'Interview preparation: questions, examples and what to do on the day',
      desc: 'How to prepare for a job interview: review common questions, prepare STAR examples, questions to ask, and the day itself. Based on official sources.',
      intro: 'An interview is a chance to show your skills and to find out whether the job and company are right for you. Preparing ahead matters more than memorising.',
      sections: [
        { h: 'Before the interview', p: [], ul: ['Review common interview questions and practise with someone or in front of a mirror.', 'Prepare short stories about your skills: strengths, willingness to work and flexibility, leadership, ability to learn, and contributions to places you worked or volunteered.', 'For each requirement in the posting, write down your qualifications. If you lack a skill, plan how you will address it and show you can learn it.', 'Write questions to ask, such as: what are the day-to-day responsibilities, how is performance measured and by whom, and how is the organisation structured.'] },
        { h: 'Use the STAR method', p: ['Structure examples as Situation, Task, Action, Result. Keep them short and conversational so they do not sound rehearsed, and be ready for follow-up questions.'] },
        { h: 'On the day', p: [], ul: ['Plan to arrive 10 to 15 minutes early.', 'Bring a notebook and pens.', 'Dress in a way that suits the job.', 'Turn off your phone.', 'Listen carefully and give honest, direct answers. If you do not understand a question, ask for it to be repeated.'] },
        { h: 'At the end', p: ['End the interview with a good impression. These tips come from CareerOneStop and the UK careers service. They are general guidance, not specific to any one Gulf country.'] },
      ],
    },
  },
  {
    slug: 'salary-negotiation',
    cat: 'finance',
    sources: [COS_NEG, UAE_EOS, UAE_OFFER],
    ar: {
      title: 'التفاوض على الراتب: كيف تقرأ العرض وماذا تسأل عنه في الخليج',
      desc: 'نصائح التفاوض على الراتب من CareerOneStop، وملاحظة مهمة في الإمارات: مكافأة نهاية الخدمة تحسب على الراتب الأساسي لا البدلات.',
      intro: 'عند وصول عرض العمل، من المفيد أن تأخذ وقتًا للتفكير حتى لو كنت تنوي القبول. التفاوض لا يعني الخلاف، بل أن تطلب بوضوح وبأدب بناءً على قيمتك.',
      sections: [
        { h: 'افهم العرض كاملًا', p: ['تنصح CareerOneStop بأن تعرف المسؤوليات وجهة التقرير وجدول العمل والإجازات والراتب والمزايا والتدريب وفرص الترقي قبل أن تقرر.'] },
        { h: 'خطوات التفاوض', p: [], ul: ['اشكر على العرض وأبدِ اهتمامك، ثم اطلب مهلة لا تقل عن 24 ساعة.', 'اسأل عن الراتب بعد أن يصلك عرض، لا قبل ذلك.', 'استند في طلبك إلى مهاراتك وخبرتك وقيمتك، لا إلى حاجتك للوظيفة أو للدخل.', 'ابحث عن المتوسط المعتاد للوظيفة في مكانك. إن كان العرض أقل بكثير يمكنك طلب عرض أعلى أو مراجعة مبكرة للراتب.', 'قد تكون بعض المزايا أهم لك من راتب أعلى، مثل التدريب أو الإجازة أو مرونة الدوام. اجعل طلباتك معقولة ومختصرة.', 'إن قبلت فاطلب العرض مكتوبًا. وإن رفضت فاشكرهم واطلب أن يذكروك في فرص قادمة.'] },
        { h: 'نقطة خاصة بالإمارات: الراتب الأساسي والبدلات', p: ['تقول البوابة الحكومية للإمارات إن مكافأة نهاية الخدمة في القطاع الخاص تُحسب على آخر أجر أساسي استحقه العامل، ولا تشمل البدلات مثل السكن والمواصلات. لذلك اسأل في العرض عن تقسيم الراتب بين الأساسي والبدلات، لأنه يؤثر على المكافأة. وتقول البوابة أيضًا إن عقد العمل يجب أن يحدد الراتب ومدة العقد ومكان العمل ونوع العمل وتاريخ البدء.'] },
        { h: 'تنبيه', p: ['لا نعد بنتيجة معينة، والتفاوض يختلف حسب الشركة والقطاع. في بعض القطاعات تكون الرواتب محددة مسبقًا، ويمكنك مع ذلك أن تسأل إن كان هناك مجال.'] },
      ],
    },
    en: {
      title: 'Salary negotiation: how to read an offer and what to ask about in the Gulf',
      desc: 'Salary negotiation tips from CareerOneStop, plus a UAE point: end-of-service pay is based on basic salary, not allowances.',
      intro: 'When a job offer arrives, it helps to take time to think even if you plan to accept. Negotiating is not a fight. It is asking clearly and politely, based on the value you bring.',
      sections: [
        { h: 'Understand the whole offer', p: ['CareerOneStop advises that you know the responsibilities, who you report to, the schedule, leave, salary, benefits, training and advancement before you decide.'] },
        { h: 'Negotiation steps', p: [], ul: ['Thank them and show interest, then ask for at least 24 hours to decide.', 'Ask about salary after you receive an offer, not before.', 'Base your request on your skills, experience and value, not on your need for the job or for income.', 'Find the typical range for the job in your location. If the offer is much lower, you can ask for a higher offer or an early salary review.', 'Some benefits may matter more to you than a higher salary, such as training, leave or flexible hours. Keep requests reasonable and brief.', 'If you accept, ask for the offer in writing. If you decline, thank them and ask them to keep you in mind for future openings.'] },
        { h: 'A UAE point: basic salary versus allowances', p: ['The UAE government portal says end-of-service gratuity in the private sector is calculated on the last basic salary the worker was entitled to, and does not include allowances such as housing and transport. So ask in the offer how the pay is split between basic salary and allowances, because it affects the gratuity. The portal also says an employment contract must specify the salary, duration, workplace, type of work and start date.'] },
        { h: 'Note', p: ['We do not promise any outcome. Negotiation varies by company and sector. In some sectors pay is fixed in advance, and you can still ask whether there is flexibility.'] },
      ],
    },
  },
  {
    slug: 'uae-job-offer-contract-work-permit',
    cat: 'hr',
    country: 'uae',
    sources: [UAE_OFFER, UAE_PERMITS],
    ar: {
      title: 'الإمارات: عرض العمل وعقد العمل وتصريح العمل خطوة بخطوة',
      desc: 'كيف تمر الوظيفة في القطاع الخاص بالإمارات: عرض العمل، عقد العمل، تصريح العمل ثم تأشيرة العمل، وأنواع تصاريح العمل. من البوابة الرسمية لحكومة الإمارات.',
      intro: 'قبل أن تبدأ العمل في القطاع الخاص بالإمارات، تمر بعدة خطوات رسمية. هذا ملخص لما تذكره البوابة الرسمية لحكومة الإمارات (مراجَع بتاريخ ' + REVIEWED + '). القوانين تتغير، فارجع للمصدر قبل أي قرار.',
      sections: [
        { h: 'الخطوات بالترتيب', p: ['تقول البوابة إن العملية تشمل: استلام عرض عمل رسمي، توقيع عقد العمل، استلام تصريح العمل، ثم تأشيرة العمل. وبعد توقيع العقد لا يجوز لصاحب العمل تغيير أو استبدال بنود عرض العمل إلا بموافقتك وفي حدود القانون.'] },
        { h: 'عرض العمل', p: ['يحتوي العرض على وصف لحقوق والتزامات الطرفين وفق قانون العمل الإماراتي مع شروط التوظيف. يجب أن يكون بالعربية والإنجليزية ولغة ثالثة يفهمها العامل، ومعه ملحق من موقع وزارة الموارد البشرية والتوطين يوضح أحكام القانون. يوقع صاحب العمل إلكترونيًا ويرسله إليك، وعليك أن تقرأه وتفهمه قبل التوقيع.'] },
        { h: 'عقد العمل', p: ['يجب أن يحدد العقد تاريخ البدء ونوع العمل ومكانه وشروطه ومدته والراتب. ويقدَّم إلى الوزارة خلال 14 يومًا من وصولك إلى الإمارات (أو من تاريخ تغيير الوضع إن كنت في الدولة). وحسب القانون الاتحادي رقم 33 لسنة 2021، يجب أن يكون العقد محدد المدة بما لا يزيد على ثلاث سنوات، ويمكن تجديده.'] },
        { h: 'تصريح العمل', p: ['العمل في الإمارات بدون تصريح عمل ساري من الوزارة غير قانوني، ولا يجوز لأصحاب العمل توظيف شخص بدونه. وللوزارة 13 نوعًا من تصاريح العمل، منها تصريح استقدام عامل من خارج الدولة (صالح سنتين)، وتصريح نقل عامل بين منشأتين (سنتان)، وتصريح العمل بدوام جزئي، وتصريح العمل الحر، وتصريح عمل لحامل التأشيرة الذهبية، وتصريح مؤقت وتصريح مهمة.'] },
        { h: 'ماذا تفعل عمليًا (نصائح عامة منا)', p: [], ul: ['لا تدفع رسومًا لأحد مقابل تصريح العمل قبل أن تتأكد من الجهة الرسمية.', 'اقرأ عرض العمل جيدًا، ولا توقع قبل أن تفهم الراتب والمدة ومكان العمل.', 'احتفظ بنسخة من العرض والعقد.', 'إن شككت في أي إجراء فتحقق من موقع الوزارة أو البوابة الرسمية.'] },
      ],
    },
    en: {
      title: 'UAE: job offer, employment contract and work permit step by step',
      desc: 'How a private sector job works in the UAE: job offer, employment contract, work permit then work visa, and the types of work permit. From the official UAE Government portal.',
      intro: 'Before you start a private sector job in the UAE you go through several official steps. This is a summary of what the official UAE Government portal says (reviewed ' + REVIEWED + '). Rules change, so check the source before any decision.',
      sections: [
        { h: 'The steps in order', p: ['The portal says the process involves receiving a formal job offer, signing the employment contract, receiving the work permit and then the work visa. After the contract is signed, the employer may not alter or replace provisions of the offer unless you consent and the change is within the law.'] },
        { h: 'The job offer', p: ['The offer describes the rights and obligations of both parties under UAE Labour Law, with the terms of employment. It must be in Arabic and English and a third language the worker understands, with an annex from the Ministry of Human Resources and Emiratisation (MoHRE) outlining the law. The employer signs electronically and sends it to you. You should read and understand it before signing.'] },
        { h: 'The employment contract', p: ['The contract must specify the start date, type of work, workplace, terms, duration and salary. It must be submitted to MoHRE within 14 days of your arrival in the UAE (or from the date of status change if you are already in the country). Under Federal Decree-Law No. 33 of 2021, a contract must be for a fixed term not exceeding three years, and can be renewed.'] },
        { h: 'The work permit', p: ['Working in the UAE without a valid work permit issued by MoHRE is illegal, and employers may not employ a person without one. MoHRE has 13 types of work permit, including a permit to recruit a worker from outside the UAE (valid two years), a permit to transfer a worker between establishments (two years), part-time, freelance, Golden visa holder, temporary and mission permits.'] },
        { h: 'What to do in practice (our general tips)', p: [], ul: ['Do not pay anyone a fee for a work permit before you confirm with the official authority.', 'Read the job offer carefully and do not sign before you understand the salary, duration and workplace.', 'Keep a copy of the offer and the contract.', 'If anything looks doubtful, check the ministry website or the official portal.'] },
      ],
    },
  },
  {
    slug: 'uae-end-of-service-gratuity',
    cat: 'finance',
    country: 'uae',
    sources: [UAE_EOS],
    ar: {
      title: 'الإمارات: مكافأة نهاية الخدمة في القطاع الخاص وكيف تُحسب',
      desc: 'شرح مختصر لمكافأة نهاية الخدمة في القطاع الخاص بالإمارات: شرط سنة خدمة، 21 يومًا و30 يومًا، الأجر الأساسي، موعد الدفع، ونظام الادخار الاختياري.',
      intro: 'هذا ملخص لما تذكره البوابة الرسمية لحكومة الإمارات عن مكافأة نهاية الخدمة للعاملين في القطاع الخاص (مراجَع بتاريخ ' + REVIEWED + '). ليس استشارة قانونية، وللحالات الخاصة ارجع للوزارة.',
      sections: [
        { h: 'من يستحقها', p: ['العامل بدوام كامل الذي أكمل سنة أو أكثر من الخدمة المتصلة يستحق مكافأة عند انتهاء خدمته. أيام الغياب بدون أجر لا تدخل في حساب مدة الخدمة. ويستحق العامل مكافأة عن كسور السنة بما يتناسب مع المدة، بشرط إكمال سنة متصلة.'] },
        { h: 'كيف تحسب', p: [], ul: ['إذا خدم العامل أكثر من سنة وأقل من خمس سنوات: 21 يومًا من الأجر عن كل سنة عمل.', 'إذا خدم أكثر من خمس سنوات: 30 يومًا من الأجر عن كل سنة بعد السنوات الخمس الأولى.', 'يُحسب على آخر أجر أساسي استحقه العامل، ولا يشمل البدلات مثل السكن والمواصلات والمرافق والأثاث.'] },
        { h: 'موعد الدفع', p: ['على صاحب العمل دفع كل الأجور والمستحقات الأخرى والمكافأة خلال 14 يومًا من إنهاء العقد.'] },
        { h: 'نظام الادخار الاختياري', p: ['أطلقت الوزارة نظام ادخار اختياريًا بديلًا يستثمر فيه صاحب العمل مبالغ المكافأة في صناديق استثمار معتمدة. تقول البوابة إن اشتراك صاحب العمل 5.83% من الراتب الأساسي الشهري إذا لم يكمل الموظف 5 سنوات، و8.33% إذا زادت خدمته عن 5 سنوات، ويستحق الموظف مبالغ الاشتراك وعوائدها خلال 14 يومًا من انتهاء العمل. وهو اختياري لأصحاب العمل في القطاع الخاص والمناطق الحرة.'] },
        { h: 'مثال حسابي توضيحي', p: ['مثال من عندنا للتوضيح فقط وليس من المصدر: إذا كان آخر راتب أساسي 6,000 درهم شهريًا وخدمة 3 سنوات، فأجر اليوم = 6,000 ÷ 30 = 200 درهم، والمكافأة = 21 × 200 × 3 = 12,600 درهم. تأكد دائمًا من طريقة حساب أجر اليوم المعتمدة من المصدر الرسمي.'] },
      ],
    },
    en: {
      title: 'UAE: end-of-service gratuity in the private sector and how it is calculated',
      desc: 'A short explanation of end-of-service gratuity for UAE private sector workers: one year of service, 21 days and 30 days, basic salary, payment deadline and the optional savings scheme.',
      intro: 'This summarises what the official UAE Government portal says about end-of-service gratuity for private sector workers (reviewed ' + REVIEWED + '). It is not legal advice. For special cases, check with the ministry.',
      sections: [
        { h: 'Who is entitled', p: ['A full-time worker who has completed one year or more of continuous service is entitled to gratuity when service ends. Days of unpaid absence are not counted in service. Workers also get gratuity for fractions of a year in proportion to the time served, provided they completed one continuous year.'] },
        { h: 'How it is calculated', p: [], ul: ['More than 1 year but less than 5 years: 21 days of salary for each year of work.', 'More than 5 years: 30 days of salary for each year after the first 5 years.', 'It is based on the last basic salary the worker was entitled to, and does not include allowances such as housing, transport, utilities and furniture.'] },
        { h: 'Payment deadline', p: ['The employer must pay all outstanding wages, other entitlements and the gratuity within 14 days of the termination of the contract.'] },
        { h: 'The optional savings scheme', p: ['The ministry launched a voluntary alternative scheme in which the employer invests the gratuity amounts in approved investment funds. The portal says the employer contribution is 5.83% of monthly basic salary if the employee has not completed 5 years, and 8.33% for more than 5 years, and the employee receives the subscriptions and returns within 14 days of leaving. It is optional for private sector employers and free zones.'] },
        { h: 'Illustrative calculation', p: ['An example of ours for illustration only, not from the source: with a last basic salary of AED 6,000 a month and 3 years of service, the daily wage is 6,000 ÷ 30 = AED 200, and the gratuity is 21 × 200 × 3 = AED 12,600. Always confirm the official method for the daily wage.'] },
      ],
    },
  },
  {
    slug: 'saudi-end-of-service-and-transfer',
    cat: 'hr',
    country: 'saudi',
    sources: [KSA_EOS, KSA_TRANSFER],
    ar: {
      title: 'السعودية: مكافأة نهاية الخدمة ونقل خدمات العامل الوافد (الإقامة)',
      desc: 'ما تذكره وزارة الموارد البشرية السعودية عن مكافأة نهاية الخدمة (نصف شهر وشهر) وحالات الاستقالة، وخدمة نقل خدمات العامل الوافد.',
      intro: 'ملخص لصفحات وزارة الموارد البشرية والتنمية الاجتماعية السعودية (مراجَع بتاريخ ' + REVIEWED + '). صفحة المكافأة مؤرخة 19 أغسطس 2020 على موقع الوزارة، فتأكد من آخر تحديث للنظام قبل الاعتماد عليها.',
      sections: [
        { h: 'مكافأة نهاية الخدمة', p: ['عند انتهاء علاقة العمل يدفع صاحب العمل للعامل مكافأة تعادل أجر نصف شهر عن كل سنة من السنوات الخمس الأولى، وأجر شهر عن كل سنة بعدها. تحسب على آخر أجر، ويستحق العامل مكافأة عن كسور السنة بما يتناسب مع المدة.'] },
        { h: 'حالة الاستقالة', p: [], ul: ['خدمة أقل من سنتين: لا يستحق مكافأة.', 'من سنتين إلى 5 سنوات: ثلث المكافأة.', 'أكثر من 5 سنوات وأقل من 10: ثلثا المكافأة.', 'العاملة التي تنتهي علاقتها خلال 6 أشهر من الزواج أو 3 أشهر من الولادة تستحق المكافأة كاملة.', 'من ترك العمل لقوة قاهرة يستحق المكافأة كاملة.'] },
        { h: 'ما هو الأجر هنا', p: ['تعرّف الوزارة الأجر بأنه الأجر الأساسي مضافًا إليه الزيادات الأخرى المستحقة مقابل الجهد أو المخاطر في العمل بحسب العقد أو لائحة العمل. ويمكن للطرفين الاتفاق على استبعاد بعض العمولات والنسب المتغيرة من أساس الحساب.'] },
        { h: 'نقل خدمات العامل الوافد', p: ['تذكر الوزارة خدمة إلكترونية لنقل العامل الوافد: يستخدمها صاحب العمل لتوظيف عامل غير سعودي يعمل حاليًا لدى صاحب عمل آخر في السعودية. الخطوات: الدخول إلى بوابة الخدمات الإلكترونية، اختيار خدمة نقل خدمات عامل وافد، إدخال رقم إقامة العامل، ثم تقديم الطلب. الخدمة مجانية ومدة تنفيذها فورية حسب الصفحة. وتذكر الصفحة أيضًا خدمة تتيح للعامل المقيم الانتقال لصاحب عمل جديد دون الحاجة لموافقة صاحب العمل الحالي. للتفاصيل والشروط ارجع لمنصة قوى والوزارة.'] },
        { h: 'تنبيه', p: ['هذا ملخص عام وليس استشارة قانونية. الشروط الدقيقة للنقل تعتمد على حالتك، ولذلك تحقق من المنصة الرسمية.'] },
      ],
    },
    en: {
      title: 'Saudi Arabia: end-of-service award and transferring an expatriate worker (iqama)',
      desc: 'What the Saudi Ministry of Human Resources says about the end-of-service award (half month and one month), resignation cases, and the expatriate worker transfer service.',
      intro: 'A summary of pages from the Saudi Ministry of Human Resources and Social Development (reviewed ' + REVIEWED + '). The award page is dated 19 August 2020 on the ministry site, so check the latest version of the law before relying on it.',
      sections: [
        { h: 'End-of-service award', p: ['When the employment relationship ends, the employer pays the worker an award equal to half a month of wage for each of the first five years and one month of wage for each year after. It is based on the last wage, and the worker is entitled to the award for parts of a year in proportion to the time served.'] },
        { h: 'If the worker resigns', p: [], ul: ['Service under two years: no award.', 'Two to 5 years: one third of the award.', 'More than 5 and less than 10 years: two thirds of the award.', 'A female worker whose relationship ends within 6 months of marriage or 3 months of childbirth gets the full award.', 'A worker who leaves because of force majeure gets the full award.'] },
        { h: 'What counts as wage here', p: ['The ministry defines wage as the basic wage plus other due increases set for the effort or risks of the job under the contract or labour regulations. The parties may agree to exclude some commissions and variable percentages from the calculation base.'] },
        { h: 'Transferring an expatriate worker', p: ['The ministry lists an electronic service for employers to hire a non-Saudi employee who currently works for another employer in Saudi Arabia. Steps: log in to the e-services portal, select the expatriate worker transfer service, enter the worker\'s iqama number and submit the request. The service is free and immediate, according to the page. The page also lists a service that lets a resident employee move to a new employer without the current employer\'s approval. For details and conditions, check the Qiwa platform and the ministry.'] },
        { h: 'Note', p: ['This is a general summary, not legal advice. Exact transfer conditions depend on your case, so verify on the official platform.'] },
      ],
    },
  },
  {
    slug: 'qatar-end-of-service-gratuity',
    cat: 'finance',
    country: 'qatar',
    sources: [QA_LAW],
    ar: {
      title: 'قطر: مكافأة نهاية الخدمة في قانون العمل (المادة 54)',
      desc: 'ما تنص عليه المادة 54 من قانون العمل القطري عن مكافأة نهاية الخدمة: سنة خدمة، ثلاثة أسابيع عن كل سنة كحد أدنى، الأجر الأساسي الأخير، وأنظمة التقاعد البديلة.',
      intro: 'هذا ملخص لنص قانون العمل القطري رقم 14 لسنة 2004 كما يعرضه موقع الميزان (البوابة القانونية القطرية)، مراجَع بتاريخ ' + REVIEWED + '. قد تُعدَّل المواد، فتأكد من آخر نسخة. ليس استشارة قانونية.',
      sections: [
        { h: 'من يستحقها', p: ['تنص المادة 54 على أن صاحب العمل يدفع عند انتهاء العقد مكافأة نهاية الخدمة، إضافة إلى أي مبالغ أخرى مستحقة، للعامل الذي أمضى سنة أو أكثر في العمل.'] },
        { h: 'كم تبلغ', p: ['يتفق الطرفان على المكافأة بشرط ألا تقل عن أجر ثلاثة أسابيع عن كل سنة عمل. ويستحق العامل مكافأة عن كسور السنة بما يتناسب مع المدة. ويؤخذ آخر أجر أساسي أساسًا للحساب.'] },
        { h: 'الخدمة المتصلة', p: ['تعتبر خدمة العامل متصلة إذا انتهت في غير الحالات المذكورة في المادة 61 من القانون ثم عاد للعمل خلال شهرين من انتهائها.'] },
        { h: 'الخصم', p: ['للمادة حكم يتيح لصاحب العمل أن يخصم من المكافأة المبلغ الذي يستحقه على العامل.'] },
        { h: 'نظام تقاعد أو ادخار لدى صاحب العمل', p: ['بحسب المادة 56، إذا كان لدى صاحب العمل نظام تقاعد أو نظام مشابه يمنح العامل منفعة أكبر من المكافأة، فلا يلتزم بدفع المكافأة مع منفعة النظام. وإذا كانت المنفعة الصافية أقل من المكافأة، يدفع المكافأة ويعيد للعامل ما ساهم به في النظام، ويمكن للعامل اختيار المكافأة أو منفعة النظام.'] },
        { h: 'مثال حسابي توضيحي', p: ['مثال من عندنا وليس من المصدر: إذا كان آخر أجر أساسي 5,000 ريال شهريًا وخدمة 4 سنوات، يكون أجر الأسبوع نحو 5,000 × 12 ÷ 52 = 1,154 ريالًا تقريبًا، والحد الأدنى = 3 × 1,154 × 4 ≈ 13,846 ريالًا. طريقة حساب أجر الأسبوع قد تختلف، فتأكد منها من الجهة المختصة.'] },
      ],
    },
    en: {
      title: 'Qatar: end-of-service gratuity under the Labour Law (Article 54)',
      desc: 'What Article 54 of the Qatari Labour Law says about end-of-service gratuity: one year of service, at least three weeks of pay per year, the last basic wage, and alternative retirement schemes.',
      intro: 'A summary of Qatar Labour Law No. 14 of 2004 as shown on Al Meezan (the Qatari Legal Portal), reviewed ' + REVIEWED + '. Articles can be amended, so check the latest version. Not legal advice.',
      sections: [
        { h: 'Who is entitled', p: ['Article 54 says the employer pays the end-of-service gratuity at the date of termination, in addition to any other amounts due, to a worker who has spent one year or more in employment.'] },
        { h: 'How much', p: ['The two parties agree the gratuity, provided it is not less than three weeks of remuneration for every year of employment. The worker gets gratuity for fractions of a year in proportion to the duration of employment. The last basic wage is the basis of the calculation.'] },
        { h: 'Continuous service', p: ['Employment is considered continuous if it ended in cases other than those in Article 61 of the law and the worker returned to work within two months.'] },
        { h: 'Deductions', p: ['The article lets the employer deduct from the gratuity any amount the worker owes the employer.'] },
        { h: 'A retirement or savings scheme at the employer', p: ['Under Article 56, an employer who runs a retirement system giving the worker a greater benefit than the gratuity does not have to pay the gratuity as well. If the net benefit is lower, the employer pays the gratuity and returns what the worker contributed, and the worker may choose either the gratuity or the scheme benefit.'] },
        { h: 'Illustrative calculation', p: ['An example of ours, not from the source: with a last basic wage of QAR 5,000 a month and 4 years of service, a week of wage is about 5,000 × 12 ÷ 52 = QAR 1,154, so the minimum is 3 × 1,154 × 4, about QAR 13,846. The way a weekly wage is derived may differ, so confirm it with the authority.'] },
      ],
    },
  },
  {
    slug: 'bahrain-end-of-service-gratuity-expats',
    cat: 'finance',
    country: 'bahrain',
    sources: [BH_SIO],
    ar: {
      title: 'البحرين: مكافأة نهاية الخدمة للعاملين غير البحرينيين عبر التأمينات الاجتماعية',
      desc: 'ما تذكره الهيئة العامة للتأمين الاجتماعي في البحرين عن مكافأة نهاية الخدمة للعامل الأجنبي: اشتراك صاحب العمل 4.2% و8.4%، 15 يومًا ثم شهر عن كل سنة، وطلب الصرف.',
      intro: 'ملخص لصفحة الأسئلة الشائعة للهيئة العامة للتأمين الاجتماعي في البحرين (SIO)، مراجَع بتاريخ ' + REVIEWED + '. ليس استشارة قانونية.',
      sections: [
        { h: 'ما هي', p: ['مبلغ مقطوع يُدفع للمؤمَّن عليه في نهاية فترة عمله لدى صاحب العمل مقابل خدمته.'] },
        { h: 'اشتراك صاحب العمل', p: ['يلتزم صاحب العمل باشتراك شهري يعادل 4.2% من أجر الموظف الشهري عن كل سنة من السنوات الثلاث الأولى، و8.4% من الأجر الشهري عن السنوات التالية حتى نهاية الخدمة. وصاحب العمل هو الملزم بدفع هذه الاشتراكات.'] },
        { h: 'كيف تُحسب', p: ['تُحسب على أساس الأجر الأساسي مضافًا إليه العلاوة الاجتماعية إن وجدت: أجر 15 يومًا عن كل سنة من السنوات الثلاث الأولى، وأجر شهر عن كل سنة بعدها. ولا تشمل البدلات والمزايا الأخرى. وتُحسب على آخر أجر تقاضاه الموظف قبل انتهاء العقد.'] },
        { h: 'من يشملهم النظام', p: ['كل الموظفين الأجانب في القطاع الخاص الذين تشملهم أحكام فرع التأمين ضد إصابات العمل في قانون التأمين الاجتماعي.'] },
        { h: 'التقديم والصرف', p: [], ul: ['يمكن التقديم فور انتهاء علاقة العمل، عبر موقع الهيئة بالدخول بالمفتاح الإلكتروني (المستوى المتقدم).', 'المطلوب نسخة من رقم الحساب المصرفي.', 'تُصرف المكافأة خلال 5 أيام عمل من تقديم الطلب، دفعة واحدة وليس على أقساط، وبدون رسوم.', 'للموظف المكافأة عن مدة خدمته في الشركة السابقة حتى لو انتقل إلى شركة أخرى.', 'المعلومات الناقصة أو الخاطئة قد تؤخر الطلب أو ترفضه.'] },
        { h: 'إذا رفض صاحب العمل الدفع', p: ['تذكر الهيئة أن للموظف تقديم شكوى إلى مركز حماية العمالة الوافدة التابع لهيئة تنظيم سوق العمل في شمال السيف.'] },
      ],
    },
    en: {
      title: 'Bahrain: end-of-service gratuity for non-Bahrainis through social insurance',
      desc: 'What the Bahrain Social Insurance Organization says about end-of-service gratuity for expatriate workers: employer contributions of 4.2% and 8.4%, 15 days then one month per year, and how to apply.',
      intro: 'A summary of the FAQ page of the Social Insurance Organization (SIO) of Bahrain, reviewed ' + REVIEWED + '. Not legal advice.',
      sections: [
        { h: 'What it is', p: ['A lump sum paid to the insured employee at the end of the employment period with the employer, in consideration of the service.'] },
        { h: 'Employer contribution', p: ['The employer must pay a monthly subscription equal to 4.2% of the employee\u2019s monthly wages for each of the first three years of service, and 8.4% of monthly wages for subsequent years until the end of employment. The employer is the one obliged to pay these contributions.'] },
        { h: 'How it is calculated', p: ['It is based on the basic salary plus the social allowance, if any: 15 days\u2019 salary for each year of the first three years, and one month\u2019s salary for each year after that. Other allowances and benefits are not included. It uses the last wages received before the contract ended.'] },
        { h: 'Who is covered', p: ['All expatriate employees in the private sector covered by the provisions of the employment injuries insurance branch of the Social Insurance Law.'] },
        { h: 'Applying and payment', p: [], ul: ['You can apply as soon as the employment relationship ends, through the SIO website, logging in with the electronic key (advanced level).', 'You must attach your bank account number.', 'Payment is made within 5 working days of submitting the application, as a lump sum and not in instalments, with no charges.', 'You are entitled to the gratuity for service in a previous company even if you moved to another company.', 'Incomplete or incorrect information may delay or lead to rejection of the application.'] },
        { h: 'If the employer refuses to pay', p: ['The SIO says the employee may file a complaint with the Expatriate Protection Centre of the Labour Market Regulatory Authority, located in North Seha.'] },
      ],
    },
  },
  {
    slug: 'oman-end-of-service-gratuity-labour-law-2023',
    cat: 'finance',
    country: 'oman',
    sources: [OM_LAW],
    ar: {
      title: 'عُمان: مكافأة نهاية الخدمة في قانون العمل الصادر بالمرسوم السلطاني 53/2023',
      desc: 'ما ينص عليه قانون العمل العُماني (المرسوم السلطاني 53/2023): المادة 61 عن مكافأة نهاية الخدمة، وحالات الفصل بدون مكافأة في المادة 40، وشهادة نهاية الخدمة.',
      intro: 'ملخص لنص المرسوم السلطاني 53/2023 بإصدار قانون العمل كما نُشر على موقع المراسيم السلطانية (decree.om) بتاريخ 25 يوليو 2023، ومراجَع بتاريخ ' + REVIEWED + '. ليس استشارة قانونية.',
      sections: [
        { h: 'المكافأة بحسب المادة 61', p: ['عند انتهاء علاقة العمل مع العمال الذين لا يستفيدون من أحكام قانون الحماية الاجتماعية، يدفع صاحب العمل للعامل مكافأة عن مدة خدمته لا تقل عن الأجر الأساسي عن كل سنة خدمة. ويستحق العامل المكافأة عن كسور السنة بما يتناسب مع المدة، ويؤخذ آخر أجر أساسي أساسًا للحساب. وتدخل مدة الخدمة التي بدأت قبل نفاذ القانون في حساب المدة.'] },
        { h: 'مدة سريان الحكم', p: ['تنص المادة على أن أحكامها تسري إلى حين دخول نظام الادخار المنصوص عليه في قانون الحماية الاجتماعية حيز النفاذ. ويجوز لصاحب العمل تسوية حقوق العامل عن مدة خدمته قبل بدء نظام الادخار، بالحساب على الأجر الأساسي بتاريخ التسوية.'] },
        { h: 'برنامج ادخار لدى صاحب العمل', p: ['إذا كان لدى صاحب العمل برنامج ادخار للعمال ونصت لائحته على أن ما يدفعه عن العامل بدل التزامه بالمكافأة، وكان يعادل المكافأة أو يزيد عليها، يُدفع هذا المبلغ للعامل بدل المكافأة، وإلا استحقت المكافأة. وإذا ساهم العامل في صندوق البرنامج فله مستحقاته منه والمكافأة معًا.'] },
        { h: 'الفصل بدون إشعار وبدون مكافأة', p: ['تحدد المادة 40 حالات يجوز فيها لصاحب العمل فصل العامل بدون إشعار وبدون مكافأة، منها انتحال هوية كاذبة أو التزوير للحصول على الوظيفة، والغياب بدون عذر مقبول أكثر من 7 أيام متصلة أو 10 أيام متقطعة في السنة بعد إنذار كتابي بحسب النص، وإفشاء أسرار المنشأة. راجع المادة كاملة.'] },
        { h: 'شهادة نهاية الخدمة', p: ['بحسب المادة 62، يعطي صاحب العمل العامل عند طلبه ودون مقابل شهادة نهاية خدمة تبين تاريخ بدء الخدمة وتاريخ تركها ونوع العمل والأجر وأي مستحقات أخرى.'] },
      ],
    },
    en: {
      title: 'Oman: end-of-service gratuity under the Labour Law (Royal Decree 53/2023)',
      desc: 'What the Omani Labour Law (Royal Decree 53/2023) says: Article 61 on end-of-service gratuity, dismissal without gratuity under Article 40, and the end-of-service certificate.',
      intro: 'A summary of Royal Decree 53/2023 issuing the Labour Law as published on the royal decrees site (decree.om) on 25 July 2023, reviewed ' + REVIEWED + '. Not legal advice.',
      sections: [
        { h: 'The gratuity under Article 61', p: ['When employment ends, for workers who do not benefit from the Social Protection Law, the employer pays a gratuity for the period of service of not less than the basic wage for each year of service. The worker is entitled to the gratuity for fractions of a year in proportion to the time served, and the final basic wage is the basis. Service that began before the law came into force counts.'] },
        { h: 'How long this rule applies', p: ['The article says its provisions apply until the savings system in the Social Protection Law comes into force. The employer may settle the worker\u2019s rights for the period before the savings system starts, calculated at the basic wage on the date of settlement.'] },
        { h: 'A savings programme at the employer', p: ['If the employer has a savings programme for workers and its rules say what the employer pays in it is in lieu of the gratuity, and it equals or exceeds the gratuity, that amount is paid instead; otherwise the gratuity is due. If the worker also contributes to the programme, he is entitled to both his programme dues and the gratuity.'] },
        { h: 'Dismissal without notice and without gratuity', p: ['Article 40 lists cases where an employer may dismiss without notice and without gratuity, including assuming a false identity or forgery to get the job, absence without an acceptable excuse for more than 7 consecutive or 10 intermittent days in a year (after a written warning, as the text sets out), and divulging establishment secrets. Read the full article.'] },
        { h: 'End-of-service certificate', p: ['Under Article 62, the employer must give the worker on request and free of charge an end-of-service certificate stating the start date, the leaving date, the type of work, the wage and other gratuities or benefits.'] },
      ],
    },
  },
];
