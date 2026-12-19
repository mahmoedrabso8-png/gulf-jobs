// مقالات التوظيف: نص عربي وإنجليزي مع مصادر رسمية. التاريخ = تاريخ آخر مراجعة للمصادر.
const REVIEWED = '2026-11-29';
const NCS_CV = { name: 'National Careers Service (UK): How to write a CV', url: 'https://nationalcareers.service.gov.uk/careers-advice/cv-sections' };
const NCS_STAR = { name: 'National Careers Service (UK): The STAR method', url: 'https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method/' };
const COS_CL = { name: 'CareerOneStop (US Department of Labor): Cover letters', url: 'https://www.careeronestop.org/JobSearch/Resumes/cover-letters.aspx' };
const COS_INT = { name: 'CareerOneStop: Interview tips', url: 'https://www.careeronestop.org/JobSearch/Interview/interview-tips.aspx' };
const COS_NEG = { name: 'CareerOneStop: Negotiate your salary', url: 'https://www.careeronestop.org/JobSearch/Interview/negotiate-your-salary.aspx' };
const UAE_OFFER = { name: 'UAE Government portal: Job offers and the employment process', url: 'https://u.ae/en/information-and-services/jobs/Sector-of-employment/employment-in-the-private-sector/job-offers-and-the-employment-process' };
const UAE_PERMITS = { name: 'UAE Government portal: Work permits', url: 'https://u.ae/en/information-and-services/jobs/sector-of-employment/employment-in-the-private-sector/work-permits' };
const UAE_LABOR_LAW = { name: 'UAE Federal Decree-Law No. 33 of 2021, consolidated text (uaelegislation.gov.ae)', url: 'https://uaelegislation.gov.ae/en/legislations/1541' };
const UAE_LABOR_LAW_AR = { name: 'UAE Federal Decree-Law No. 33 of 2021, Arabic text (uaelegislation.gov.ae)', url: 'https://www.uaelegislation.gov.ae/ar/legislations/1541' };
const UAE_EOS = { name: 'UAE Government portal: End of service benefits for workers in the private sector', url: 'https://u.ae/en/information-and-services/jobs/sector-of-employment/employment-in-the-private-sector/end-of-service-benefits-for-employees-in-the-private-sector' };
const KSA_EOS = { name: 'Saudi Ministry of Human Resources and Social Development: End-of-service award regulations', url: 'https://www.hrsd.gov.sa/en/knowledge-centre/articles/317' };
const KSA_TRANSFER = { name: 'Saudi Ministry of Human Resources and Social Development: Transferring expatriate worker service', url: 'https://www.hrsd.gov.sa/en/ministry-services/services/%D9%86%D9%82%D9%84-%D8%AE%D8%AF%D9%85%D8%A9-%D8%B9%D8%A7%D9%85%D9%84-%D9%88%D8%A7%D9%81%D8%AF' };
const QA_LAW = { name: 'Al Meezan (Qatar Legal Portal): Law No. 14 of 2004, Labour Law, Chapter Four (Articles 54 and 56)', url: 'https://www.almeezan.qa/LawArticles.aspx?LawTreeSectionID=12642&language=en&lawId=3961' };
const BH_SIO = { name: 'Social Insurance Organization (Bahrain): End of Service Gratuity for non-Bahrainis', url: 'https://www.sio.gov.bh/en/end-of-service-gratuity-for-non-bahrainis' };
const OM_LAW = { name: 'Royal Decree 53/2023 Issuing the Labour Law (decree.om), Articles 40 and 61', url: 'https://decree.om/2023/rd20230053/' };
const ABSHER = { name: 'Absher platform (Saudi Ministry of Interior): official portal', url: 'https://absher.sa/portal/landing.html' };
const MOI = { name: 'Saudi Ministry of Interior (official site)', url: 'https://www.moi.gov.sa/' };
const MASAR = { name: 'Masar: National Unified Employment Platform (Jadara), Saudi Arabia', url: 'https://eservices.masar.sa/Jadara/index.html' };
const HRSD_PLATFORMS = { name: 'Saudi Ministry of Human Resources and Social Development: ministry platforms', url: 'https://www.hrsd.gov.sa/ministry-platforms' };
const TAQAT = { name: 'Taqat platform (Human Resources Development Fund - HADAF)', url: 'https://www.taqat.sa/' };
const MOE_EMP = { name: 'Saudi Ministry of Education: employment strategy', url: 'https://moe.gov.sa/ar/ministry/national-transformation/employmentstrategy' };
const MOH_WORK = { name: 'Saudi Ministry of Health: Work with us', url: 'https://www.moh.gov.sa/ministry/about/pages/work-for-us.aspx' };
const MOJ_REC = { name: 'Saudi Ministry of Justice: recruitment page', url: 'https://www.moj.gov.sa/ar/Ministry/recruitment/Pages/default.aspx' };
const BOG_JOBS = { name: 'Board of Grievances (Saudi Arabia): jobs page', url: 'https://www.bog.gov.sa/Pages/jobs.aspx' };
const ZATCA_CAREERS = { name: 'ZATCA (Saudi tax and customs authority): careers portal', url: 'https://careers.zatca.gov.sa/' };
const ALMARAI = { name: 'Almarai: Careers (official site)', url: 'https://www.almarai.com/en/careers' };
const ALMARAI_SF = { name: 'Almarai job listings portal (SuccessFactors)', url: 'https://career012.successfactors.eu/career?company=AlMaraiP' };
const PANDA = { name: 'Panda Retail Company: official careers site', url: 'https://careers.panda.com.sa/ar/' };
const NGHA = { name: 'National Guard Health Affairs (Saudi Arabia): official careers portal', url: 'https://careers.ngha.med.sa/ar/' };
const SANG = { name: 'Saudi Arabian National Guard Ministry (official site)', url: 'https://www.sang.gov.sa/' };
const MOENERGY = { name: 'Saudi Ministry of Energy: official careers portal', url: 'https://careers.moenergy.gov.sa/ar/' };
const NEOM = { name: 'NEOM: official careers portal', url: 'https://careers.neom.com/' };
const SABIC = { name: 'SABIC: official jobs portal', url: 'https://jobs.sabic.com/' };
const ARAMCO = { name: 'Saudi Aramco: careers for Saudi applicants (official site)', url: 'https://www.aramco.com/ar/careers/for-saudi-applicants' };
const STC = { name: 'stc: official careers portal', url: 'https://careers.stc.com.sa/' };
const KFSHRC = { name: 'King Faisal Specialist Hospital and Research Centre: careers (official site)', url: 'https://www.kfshrc.edu.sa/ar/careers' };
const MOI_CAREERS = { name: 'Saudi Ministry of Interior: careers page (official site)', url: 'https://moi.gov.sa/Pages/Careers' };
const MOD = { name: 'Saudi Ministry of Defense (official site)', url: 'https://www.mod.gov.sa/' };
const GOV_RECRUIT = { name: 'Saudi national platform: unified military recruitment service', url: 'https://my.gov.sa/en/services/938899' };
const SAUDIA = { name: 'Saudia Airlines: official careers portal', url: 'https://careers.saudia.com/' };
const JARIR = { name: 'Jarir Bookstore: job opportunities page (official site)', url: 'https://www.jarir.com/job-opportunities' };
const SEC = { name: 'Saudi Electricity Company: careers (official site)', url: 'https://www.se.com.sa/en/careers' };
const SEC_JOBS = { name: 'Saudi Electricity Company: jobs portal', url: 'https://jobs.se.com.sa/' };
const NOON = { name: 'noon: official jobs portal (joinnoon)', url: 'https://joinnoon.com/jobs' };
const ALRAJHI = { name: 'Al Rajhi Bank: official careers portal', url: 'https://careers.alrajhibank.com.sa/ar/' };
const SNB = { name: 'Saudi National Bank (AlAhli): careers page (official site)', url: 'https://www.alahli.com/ar/pages/about-us/careers' };
const ALINMA = { name: 'Alinma Bank: official careers portal', url: 'https://career.alinma.com/jobs' };
const SFDA = { name: 'Saudi Food and Drug Authority: careers portal', url: 'https://careers.sfda.gov.sa/' };
const QIWA = { name: 'Qiwa platform (Saudi Ministry of Human Resources and Social Development)', url: 'https://www.qiwa.sa/en' };
const HRSD_CONTRACT_INIT = { name: 'HRSD: User guide for the Labour Reform Initiative services (PDF)', url: 'https://www.hrsd.gov.sa/sites/default/files/2025-04/%D8%AF%D9%84%D9%8A%D9%84%20%D8%A7%D9%84%D9%85%D8%B3%D8%AA%D8%AE%D8%AF%D9%85%20%D9%84%D8%AE%D8%AF%D9%85%D8%A9%20%D9%85%D8%A8%D8%A7%D8%AF%D8%B1%D8%A9%20%D8%AA%D8%AD%D8%B3%D9%8A%D9%86%20%D8%A7%D9%84%D8%B9%D9%84%D8%A7%D9%82%D8%A9%20%D8%A7%D9%84%D8%AA%D8%B9%D8%A7%D9%82%D8%AF%D9%8A%D8%A9.pdf' };
const UAE_GOLDEN = { name: 'UAE Government portal: Golden Visa', url: 'https://u.ae/en/information-and-services/visa-and-emirates-id/residence-visas/golden-visa' };
const UAE_GREEN = { name: 'UAE Government portal: Green Visa', url: 'https://u.ae/en/information-and-services/visa-and-emirates-id/residence-visas/green-visa' };

const ET_CAREERS = { name: 'Emirates Transport: Careers (official site)', url: 'https://et.ae/en/careers/' };
const ET_CAREERS_AR = { name: 'مواصلات الإمارات: صفحة الوظائف (الموقع الرسمي)', url: 'https://et.ae/ar/careers/' };
const ET_DRIVER = { name: 'Emirates Transport: School Bus Driver Opportunity Registration Form (official site)', url: 'https://et.ae/en/school-bus-driver-opportunity-registration-form/' };
const ET_ABOUT = { name: 'Emirates Transport: About (official site)', url: 'https://et.ae/en/about/' };
const MOURJAN_ABOUT = { name: 'Mourjan.com: About (official site)', url: 'https://www.mourjan.com/about/en/' };
const MOURJAN_ABOUT_AR = { name: 'مرجان: عن الموقع (الموقع الرسمي)', url: 'https://www.mourjan.com/about/' };
const MOURJAN_ALAIN = { name: 'مرجان: وظائف العين (قسم الوظائف)', url: 'https://www.mourjan.com/ae/al-ain/jobs/vacancies/' };
const MOURJAN_ALAIN_EN = { name: 'Mourjan: Job vacancies in Al Ain', url: 'https://www.mourjan.com/ae/al-ain/jobs/vacancies/en/' };
const UAE_FRAUD = { name: 'UAE Government portal: Tips to stay safe from labour and visa fraud', url: 'https://u.ae/en/information-and-services/visa-and-emirates-id/visa-information/tips-to-avoid-labour-and-visa-fraud' };

export const REVIEW_DATE = REVIEWED;
const ACCOR_CAREERS = { name: 'Accor: official careers site', url: 'https://careers.accor.com/' };
const ROTANA_CAREERS = { name: 'Rotana Hotels: current openings (official Workable portal)', url: 'https://apply.workable.com/rotana-hotels/' };
const AECOM_CAREERS = { name: 'AECOM: official careers site', url: 'https://aecom.jobs/' };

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
      title: 'How to write a clear CV: sections, format and tailoring',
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
      title: 'السيرة بالذكاء الاصطناعي: ما ينفع فيها وما لا ينفع',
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
      title: 'Using AI to write your CV: what it does and does not do',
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
      title: 'Cover letters: when to write one and how, in 3-4 paragraphs',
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
      title: 'التحضير للمقابلة الوظيفية: الأسئلة وما تفعله يوم المقابلة',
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
      title: 'Interview preparation: questions and what to do on the day',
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
      title: 'Salary negotiation: read an offer and what to ask in the Gulf',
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
    sources: [UAE_OFFER, UAE_LABOR_LAW, UAE_LABOR_LAW_AR, UAE_PERMITS],
    ar: {
      title: 'الإمارات: عرض العمل وعقد العمل وتصريح العمل خطوة بخطوة',
      desc: 'كيف تمر الوظيفة في القطاع الخاص بالإمارات: عرض العمل، عقد العمل، تصريح العمل ثم تأشيرة العمل، وأنواع تصاريح العمل. من البوابة الرسمية لحكومة الإمارات.',
      intro: 'قبل أن تبدأ العمل في القطاع الخاص بالإمارات، تمر بعدة خطوات رسمية. هذا ملخص لما تذكره البوابة الرسمية لحكومة الإمارات (مراجَع بتاريخ ' + REVIEWED + '). القوانين تتغير، فارجع للمصدر قبل أي قرار.',
      sections: [
        { h: 'الخطوات بالترتيب', p: ['تقول البوابة إن العملية تشمل: استلام عرض عمل رسمي، توقيع عقد العمل، استلام تصريح العمل، ثم تأشيرة العمل. وبعد توقيع العقد لا يجوز لصاحب العمل تغيير أو استبدال بنود عرض العمل إلا بموافقتك وفي حدود القانون.'] },
        { h: 'عرض العمل', p: ['يحتوي العرض على وصف لحقوق والتزامات الطرفين وفق قانون العمل الإماراتي مع شروط التوظيف. يجب أن يكون بالعربية والإنجليزية ولغة ثالثة يفهمها العامل، ومعه ملحق من موقع وزارة الموارد البشرية والتوطين يوضح أحكام القانون. يوقع صاحب العمل إلكترونيًا ويرسله إليك، وعليك أن تقرأه وتفهمه قبل التوقيع.'] },
        { h: 'عقد العمل', p: ['يجب أن يحدد العقد تاريخ البدء ونوع العمل ومكانه وشروطه ومدته والراتب. ويقدَّم إلى الوزارة خلال 14 يومًا من وصولك إلى الإمارات (أو من تاريخ تغيير الوضع إن كنت في الدولة). وحسب القانون الاتحادي رقم 33 لسنة 2021، يُبرم عقد العمل لمدة محددة قابلة للتجديد وفقًا لما يتفق عليه الطرفان، وتُضاف مدة التجديد أو المدد الجديدة إلى المدة الأصلية في احتساب مدة الخدمة المستمرة. ملاحظة: صفحة البوابة المذكورة في المصادر ما زالت تعرض الحد القديم (ثلاث سنوات)، والنص أعلاه هو النص النافذ في القانون.'] },
        { h: 'تصريح العمل', p: ['العمل في الإمارات بدون تصريح عمل ساري من الوزارة غير قانوني، ولا يجوز لأصحاب العمل توظيف شخص بدونه. وللوزارة 13 نوعًا من تصاريح العمل، منها تصريح استقدام عامل من خارج الدولة (صالح سنتين)، وتصريح نقل عامل بين منشأتين (سنتان)، وتصريح العمل بدوام جزئي، وتصريح العمل الحر، وتصريح عمل لحامل التأشيرة الذهبية، وتصريح مؤقت وتصريح مهمة.'] },
        { h: 'ماذا تفعل عمليًا (نصائح عامة منا)', p: [], ul: ['لا تدفع رسومًا لأحد مقابل تصريح العمل قبل أن تتأكد من الجهة الرسمية.', 'اقرأ عرض العمل جيدًا، ولا توقع قبل أن تفهم الراتب والمدة ومكان العمل.', 'احتفظ بنسخة من العرض والعقد.', 'إن شككت في أي إجراء فتحقق من موقع الوزارة أو البوابة الرسمية.'] },
        { h: 'بنود أساسية يجب مراجعتها قبل توقيع عرض العمل الإماراتي', p: ['قبل توقيع عرض العمل الصادر عبر وزارة الموارد البشرية والتوطين (MOHRE)، دقّق في تطابق الأرقام والبنود لأن العقد النهائي يجب أن يعكس عرض العمل بدقة:'], ul: ['تفصيل الراتب إلى راتب أساسي (Basic Salary) وبدلات (سكن، مواصلات، اتصال)، لأن مكافأة نهاية الخدمة تُحسب على الراتب الأساسي فقط.', 'مدة العقد المحدد وفترة التجربة (التي لا تتجاوز 6 أشهر قانونًا) وفترة الإشعار المتبادلة (من 30 إلى 90 يومًا).', 'تغطية التأمين الصحي، تذكرة السفر السنوية إن وُجدت، وتأكيد أن صاحب العمل يتحمل بالكامل رسوم استقدام وتصريح العمل والإقامة دون تحميلها للموظف.'] },
        { h: 'كيف تتحقق من صحة عرض العمل وتأشيرة الدخول قبل السفر؟', p: ['لحماية نفسك من عروض التوظيف الوهمية، استخدم القنوات الحكومية الرسمية للتحقق قبل دفع أي مبالغ أو ترك وظيفتك الحالية:'], ul: ['تحقق من رقم عرض العمل وتصريح العمل عبر تطبيق أو موقع وزارة الموارد البشرية والتوطين (MOHRE) باستخدام رقم العرض ورقم جواز السفر.', 'تحقق من صلاحية أذن الدخول (Entry Permit) عبر بوابة الهيئة الاتحادية للهوية والجنسية (ICP) أو الإدارة العامة للإقامة وشؤون الأجانب بدبي (GDRFA).', 'لا تدفع أبدًا رسوم توظيف أو رسوم تأشيرة لوسيط؛ إذ يحظر القانون الإماراتي تحصيل رسوم الاستقدام من العامل.'] },
      ],
      faq: [
        ['هل يمكن لصاحب العمل في الإمارات تغيير شروط عقد العمل مقارنة بعرض العمل؟', 'لا يحق لصاحب العمل تخفيض الحقوق المتفق عليها في عرض العمل الموقع، ويُسمح فقط بإضافة مزايا أفضل للعامل عند توقيع العقد الرسمي.'],
        ['كم الحد الأقصى لفترة التجربة في قانون العمل الإماراتي؟', 'لا تتجاوز فترة التجربة 6 أشهر، ويجب على صاحب العمل إخطار العامل كتابيًا قبل 14 يومًا على الأقل في حال إنهاء الخدمة خلالها.'],
        ['من يدفع رسوم تصريح العمل وتأشيرة الإقامة في الإمارات؟', 'يتحمل صاحب العمل قانونيًا جميع رسوم تصريح العمل والإقامة، ويُمنع تحميلها للعامل أو خصمها من راتبه.'],
        ['كيف أتأكد أن عرض العمل الإماراتي حقيقي وليس احتياليًا؟', 'اطلب رقم عرض العمل الرسمي الصادر من MOHRE وتحقق منه مباشرة عبر موقع أو تطبيق الوزارة، وتأكد من مطابقة اسم الشركة ورخصتها التجارية.'],
      ],
    },
    en: {
      title: 'UAE: job offer, contract and work permit step by step',
      desc: 'How a private sector job works in the UAE: job offer, employment contract, work permit then work visa, and the types of work permit. From the official UAE Government portal.',
      intro: 'Before you start a private sector job in the UAE you go through several official steps. This is a summary of what the official UAE Government portal says (reviewed ' + REVIEWED + '). Rules change, so check the source before any decision.',
      sections: [
        { h: 'The steps in order', p: ['The portal says the process involves receiving a formal job offer, signing the employment contract, receiving the work permit and then the work visa. After the contract is signed, the employer may not alter or replace provisions of the offer unless you consent and the change is within the law.'] },
        { h: 'The job offer', p: ['The offer describes the rights and obligations of both parties under UAE Labour Law, with the terms of employment. It must be in Arabic and English and a third language the worker understands, with an annex from the Ministry of Human Resources and Emiratisation (MoHRE) outlining the law. The employer signs electronically and sends it to you. You should read and understand it before signing.'] },
        { h: 'The employment contract', p: ['The contract must specify the start date, type of work, workplace, terms, duration and salary. It must be submitted to MoHRE within 14 days of your arrival in the UAE (or from the date of status change if you are already in the country). Under Federal Decree-Law No. 33 of 2021, the contract is concluded for a definite period, renewable by agreement of the parties, and any renewal period is added to the original period when counting continuous service. Note: the government portal page listed in the sources still shows the older three-year cap; the legislation text above is the current one.'] },
        { h: 'The work permit', p: ['Working in the UAE without a valid work permit issued by MoHRE is illegal, and employers may not employ a person without one. MoHRE has 13 types of work permit, including a permit to recruit a worker from outside the UAE (valid two years), a permit to transfer a worker between establishments (two years), part-time, freelance, Golden visa holder, temporary and mission permits.'] },
        { h: 'What to do in practice (our general tips)', p: [], ul: ['Do not pay anyone a fee for a work permit before you confirm with the official authority.', 'Read the job offer carefully and do not sign before you understand the salary, duration and workplace.', 'Keep a copy of the offer and the contract.', 'If anything looks doubtful, check the ministry website or the official portal.'] },
        { h: 'Key Clauses to Verify Before Signing a UAE Job Offer', p: ['Because the official MOHRE employment contract must mirror the signed job offer, review these clauses carefully before signing:'], ul: ['Exact split between Basic Salary and allowances (housing, transport), since end-of-service gratuity is calculated solely on Basic Salary.', 'Fixed-term contract duration, probation period (maximum 6 months), and mutual notice period (30 to 90 days).', 'Health insurance coverage, annual flight entitlement if promised, and confirmation that the employer pays all visa and work-permit fees.'] },
        { h: 'Verifying Your Job Offer and Entry Permit Before Traveling', p: ['Protect yourself from recruitment scams by checking official portals before resigning from your current job:'], ul: ['Verify your MOHRE job offer number and work permit status directly on the MOHRE website or mobile app.', 'Check your Entry Permit validity via the ICP Smart Services portal (or GDRFA for Dubai visas).', 'Never pay recruitment or visa fees to an agent. Charging workers for recruitment costs is illegal under UAE labor law.'] },
      ],
      faq: [
        ['Can an employer change terms between the UAE job offer and the final contract?', 'No. The signed MOHRE contract cannot reduce the terms agreed in the official job offer; only improvements benefiting the employee are permitted.'],
        ['What is the maximum probation period in the UAE?', 'Probation cannot exceed 6 months, and an employer terminating during probation must give at least 14 days of written notice.'],
        ['Who pays for the UAE work permit and residence visa?', 'The employer is legally responsible for all recruitment, work-permit, and visa costs and cannot deduct them from the employee.'],
        ['How do I verify if a UAE job offer is genuine?', 'Request the official MOHRE offer number and validate it directly on mohre.gov.ae or the MOHRE app alongside the company trade licence.'],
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
      title: 'UAE: end-of-service gratuity and how it is calculated',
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
      title: 'Saudi Arabia: end-of-service award and iqama transfer',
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
      title: 'Qatar: end-of-service gratuity under Labour Law Art. 54',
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
      title: 'البحرين: مكافأة نهاية الخدمة للعاملين غير البحرينيين',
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
      title: 'Bahrain: end-of-service gratuity for non-Bahrainis',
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
      title: 'عُمان: مكافأة نهاية الخدمة في قانون العمل 53/2023',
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
      title: 'Oman: end-of-service gratuity under Labour Law 53/2023',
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
  {
    slug: 'absher-jobs',
    cat: 'other',
    country: 'saudi',
    sources: [ABSHER, MOI],
    ar: {
      title: 'أبشر توظيف: كيف تجد الوظائف وتقدم عليها عبر منصة أبشر',
      desc: 'دليل أبشر توظيف: ما هي المنصة، خطوات التقديم على الوظائف العسكرية والأمنية، والاستعلام عن نتائج القبول، من المصدر الرسمي.',
      intro: 'أبشر هي المنصة الإلكترونية الرسمية لوزارة الداخلية السعودية، ويُقصد بـ«أبشر توظيف» بوابة الوظائف والقبول داخلها التي تُنشر عليها إعلانات القطاعات العسكرية والأمنية. هذا الدليل يشرح طريقة التقديم والاستعلام من المصدر الرسمي.',
      sections: [
        { h: 'ما هي منصة أبشر للتوظيف؟', p: ['أبشر منصة وزارة الداخلية للخدمات الإلكترونية للمواطنين والمقيمين، وداخلها قسم للوظائف والقبول تُعلن عليه الجهات العسكرية والأمنية وظائفها، مثل وظائف وزارة الداخلية وقطاعاتها. الوصول إلى هذا القسم يحتاج حساب أبشر مفعّلًا.', 'من يبحث عن «أبشر توظيف» أو «ابشر للوظائف» يقصد هذه البوابة تحديدًا: بوابة واحدة تجمع إعلانات القبول والتسجيل للوظائف العسكرية والأمنية في السعودية.'] },
        { h: 'خطوات التقديم على وظائف أبشر', p: ['التقديم يتم إلكترونيًا بالكامل عند فتح باب القبول لأي جهة:'], ul: ['فعّل حسابك في أبشر وأكمل بياناتك الشخصية.', 'ادخل إلى منصة أبشر ثم قسم الوظائف أو القبول والتسجيل.', 'اختر الجهة والوظيفة واقرأ الشروط كاملة: المؤهل والعمر واللياقة والجنسية.', 'عبّئ طلب التوظيف بدقة، فأي خطأ في البيانات قد يستبعد الطلب.', 'احتفظ برقم الطلب لمتابعة حالته لاحقًا.'] },
        { h: 'الاستعلام عن نتائج القبول', p: ['بعد إغلاق التقديم تُعلن كل جهة نتائج القبول المبدئي داخل حسابك في أبشر، وتُرسل إشعارات للمقبولين مبدئيًا لاستكمال المراحل التالية مثل المقابلة والفحص الطبي بحسب الجهة. الحالة تُحدَّث داخل حسابك أولًا بأول، فراجعها دوريًا ولا تعتمد على روابط منسوبة لغير الجهة الرسمية.'] },
        { h: 'وظائف وزارة الداخلية والقطاعات العسكرية', p: ['وظائف وزارة الداخلية وقطاعاتها مثل الأمن العام والدفاع المدني والجوازات تُعلن عبر أبشر في مواعيد محددة تُنشر قبل فتح التقديم. الشروط تختلف من جهة لأخرى ومن رتبة لأخرى، فاقرأ إعلان كل جهة بتمعّن قبل التقديم.'] },
        { h: 'تنبيه مهم', p: ['التقديم على الوظائف الحكومية السعودية عبر القنوات الرسمية مجاني ولا يتطلب أي رسوم. أي جهة أو رقم أو رابط يطلب مبلغًا مقابل التوظيف أو «تثبيت القبول» ليس قناة رسمية مهما بدا مقنعًا. اعتمد فقط على منصة أبشر وموقع وزارة الداخلية.', 'ولوظائف القطاع الخاص في السعودية ودول الخليج تصفّح وظائف موقعنا المحدثة يوميًا؛ كل إعلان عندنا ينقلك إلى صفحة التقديم الرسمية للشركة.'] },
      ],
    },
    en: {
      title: 'Absher jobs: find and apply for government jobs via Absher',
      desc: 'A guide to Absher jobs: what the platform is, how to apply for military and security sector vacancies, and how to check admission results. Based on official sources.',
      intro: 'Absher is the official e-services platform of the Saudi Ministry of Interior. The term Absher jobs refers to the jobs and admission section inside it, where military and security sector vacancies are announced. This guide explains applying and checking results from official sources.',
      sections: [
        { h: 'What is the Absher jobs portal?', p: ['Absher is the Ministry of Interior platform for citizens and residents. Its jobs and admission section carries vacancies announced by military and security bodies, including Ministry of Interior sectors. You need an activated Absher account to use it.'] },
        { h: 'How to apply', p: ['Applications are fully electronic once a body opens admission:'], ul: ['Activate your Absher account and complete your profile.', 'Open Absher and go to the jobs or admission section.', 'Choose the body and role and read the full requirements: education, age, fitness, nationality.', 'Fill the application carefully; wrong data can disqualify it.', 'Keep your application number to track its status.'] },
        { h: 'Checking admission results', p: ['After applications close, each body publishes preliminary results inside your Absher account and notifies shortlisted candidates for the next stages such as interviews or medical checks, depending on the body. Check your account regularly and ignore unofficial links.'] },
        { h: 'Ministry of Interior and military sector jobs', p: ['Ministry of Interior sector jobs such as Public Security, Civil Defense and Passports are announced on Absher at set times. Requirements differ by body and rank, so read each announcement carefully before applying.'] },
        { h: 'Important warning', p: ['Applying for Saudi government jobs through official channels is free. Anyone asking for money for hiring or for confirming admission is not an official channel. Rely only on Absher and the Ministry of Interior website.'] },
      ],
    },
  },
  {
    slug: 'saudi-government-jobs',
    cat: 'other',
    country: 'saudi',
    sources: [MASAR, HRSD_PLATFORMS, TAQAT, MOE_EMP, MOH_WORK, MOJ_REC, BOG_JOBS, ZATCA_CAREERS],
    ar: {
      title: 'وظائف حكومية في السعودية: بوابات التوظيف الرسمية وطريقة التقديم',
      desc: 'دليل الوظائف الحكومية السعودية: منصة مسار (جدارة)، طاقات، وبوابات توظيف الوزارات والهيئات الرسمية في مكان واحد.',
      intro: 'الوظائف الحكومية في السعودية لا تُنشر في مكان واحد: الوظائف المدنية تمر بمنصة مسار (جدارة)، والعسكرية عبر أبشر، ولكل وزارة وهيئة بوابتها. هذا الدليل يجمع القنوات الرسمية المعتمدة في صفحة واحدة.',
      sections: [
        { h: 'المنصة الوطنية الموحدة للتوظيف (جدارة عبر مسار)', p: ['معظم الوظائف الحكومية المدنية تُعلن عبر المنصة الوطنية الموحدة للتوظيف المعروفة بجدارة على منصة مسار. تنشئ حسابًا وتبني ملفك الوظيفي من مؤهل وخبرة ودورات، ثم تقدم على الإعلانات المناسبة، وتتم المفاضلة بحسب معايير كل إعلان.', 'كثير ممن يبحث عن «وظائف حكومية» أو «بوابة الوظائف الحكومية» يقصد هذه المنصة تحديدًا، فهي البوابة الرئيسية للتوظيف الحكومي المدني في السعودية.'] },
        { h: 'طاقات: وظائف القطاع الخاص وبرامج الدعم', p: ['منصة طاقات التابعة لصندوق تنمية الموارد البشرية (هدف) تجمع وظائف القطاع الخاص وبرامج التدريب والدعم، ومنها برامج العمل عن بعد. حساب طاقات مفيد حتى لو كان هدفك وظيفة حكومية، لأن كثيرًا من الفرص والبرامج يُعلن عنه هناك.'] },
        { h: 'بوابات توظيف الوزارات والهيئات', p: ['بعض الجهات تستقبل التقديم عبر بواباتها الخاصة إضافة إلى مسار. أهمها، وروابطها في قائمة المصادر أسفل الصفحة:'], ul: ['وزارة التعليم: صفحة استراتيجية التوظيف وإعلانات الوظائف التعليمية.', 'وزارة الصحة: صفحة «اعمل معنا» وإعلانات الوزارة.', 'وزارة العدل: صفحة التوظيف في موقع الوزارة.', 'ديوان المظالم: صفحة الوظائف في بوابة الديوان.', 'هيئة الزكاة والضريبة والجمارك: بوابة التوظيف الخاصة بالهيئة.'] },
        { h: 'الوظائف العسكرية والأمنية', p: ['وظائف القطاعات العسكرية والأمنية مثل وزارة الدفاع ووزارة الداخلية والحرس الوطني تُعلن عبر بوابات القبول الخاصة بها، وأغلبها يمر بمنصة أبشر. اقرأ دليلنا المفصل عن أبشر توظيف في قسم المقالات.'] },
        { h: 'كيف تجهز نفسك', p: [], ul: ['جهّز سيرة ذاتية محدثة ووثائقك بصيغة PDF واضحة.', 'فعّل حساباتك في مسار وأبشر قبل مواعيد الإعلانات.', 'اقرأ شروط كل إعلان كاملة؛ التقديم على وظيفة لا تنطبق عليك شروطها يضيع وقتك.', 'التوظيف الحكومي مجاني؛ تجاهل أي جهة تطلب مالًا مقابل التقديم أو القبول.'] },
      ],
    },
    en: {
      title: 'Government jobs in Saudi Arabia: the official portals',
      desc: 'A guide to Saudi government jobs: the Masar platform (Jadara), Taqat, and the official recruitment portals of ministries and authorities in one place.',
      intro: 'Saudi government jobs are not published in one place: civil jobs go through the Masar platform (Jadara), military ones through Absher, and each ministry and authority has its own portal. This guide collects the official channels in one page.',
      sections: [
        { h: 'The National Unified Employment Platform (Jadara on Masar)', p: ['Most civil government jobs are announced on the National Unified Employment Platform, known as Jadara, on Masar. You create an account, build your profile with education, experience and courses, then apply to matching announcements; nomination follows the criteria of each announcement.'] },
        { h: 'Taqat: private sector jobs and support programs', p: ['Taqat, run by the Human Resources Development Fund (HADAF), lists private sector jobs and training and support programs, including remote work programs. A Taqat account is useful even if your goal is a government job.'] },
        { h: 'Ministry and authority portals', p: ['Some bodies accept applications through their own portals in addition to Masar. The main ones, linked in the sources list below:'], ul: ['Ministry of Education: employment strategy page and teaching job announcements.', 'Ministry of Health: the Work with us page and ministry announcements.', 'Ministry of Justice: the recruitment page on the ministry site.', 'Board of Grievances: the jobs page on its portal.', 'ZATCA: the authority careers portal.'] },
        { h: 'Military and security jobs', p: ['Military and security sector jobs such as the ministries of Defense and Interior and the National Guard are announced on their own admission portals, mostly through Absher. Read our detailed Absher jobs guide in the guides section.'] },
        { h: 'How to prepare', p: [], ul: ['Prepare an updated CV and clear PDF copies of your documents.', 'Activate your Masar and Absher accounts before announcement dates.', 'Read each announcement fully; applying where you do not meet the conditions wastes your time.', 'Government hiring is free; ignore anyone asking for money to apply or be accepted.'] },
      ],
    },
  },
  {
    slug: 'almarai-careers',
    cat: 'other',
    country: 'saudi',
    sources: [ALMARAI, ALMARAI_SF],
    ar: {
      title: 'توظيف المراعي: التقديم على الوظائف من القناة الرسمية',
      desc: 'كيف تقدم على وظائف المراعي: موقع التوظيف الرسمي وبوابة الوظائف، وظائف الثانوية، وتنبيه من رسائل التوظيف المزيفة.',
      intro: 'شركة المراعي تستقبل طلبات التوظيف عبر موقعها الرسمي فقط. هذا الدليل يشرح القناة المعتمدة وخطوات التقديم، ويجيب عن الأسئلة الشائعة مثل وظائف الثانوية ورقم التوظيف.',
      sections: [
        { h: 'القناة الرسمية للتقديم', p: ['تنشر المراعي وظائفها على صفحة الوظائف في موقعها الرسمي، وعلى بوابة الوظائف التابعة لها حيث تُعرض الإعلانات المتاحة حاليًا مع شروط كل وظيفة. التقديم يكون بإنشاء حساب في البوابة ورفع السيرة الذاتية واختيار الوظيفة المناسبة.'] },
        { h: 'وظائف المراعي لحملة الثانوية', p: ['كثيرون يبحثون عن «وظائف شركة المراعي للثانوي». المؤهل المطلوب يختلف من وظيفة لأخرى: بعض الوظائف التشغيلية تقبل الثانوية العامة، وبعضها يشترط دبلومًا أو بكالوريوس. الطريقة الوحيدة الصحيحة لمعرفة ذلك هي قراءة خانة المتطلبات في كل إعلان على البوابة الرسمية.'] },
        { h: 'هل يوجد رقم هاتف لتوظيف المراعي؟', p: ['البحث عن «رقم شركة المراعي للتوظيف» شائع، لكن التوظيف يتم عبر الموقع الرسمي لا عبر الهاتف. أي رقم أو حساب يطلب رسومًا أو عمولة مقابل وظيفة ليس قناة رسمية؛ الشركات الكبرى لا تطلب أموالًا من المتقدمين.'] },
        { h: 'نصائح للتقديم', p: [], ul: ['اكتب بياناتك كما في الوثائق الرسمية تمامًا.', 'حدّث سيرتك قبل التقديم وخصصها لنوع الوظيفة.', 'قدّم على أكثر من إعلان يناسب مؤهلاتك بدل انتظار إعلان واحد.', 'تابع حالة طلبك من حسابك في البوابة.'] },
      ],
    },
    en: {
      title: 'Almarai careers: apply through the official channel',
      desc: 'How to apply for Almarai jobs: the official careers site and job portal, secondary certificate jobs, and a warning about fake hiring messages.',
      intro: 'Almarai accepts job applications through its official website only. This guide explains the official channel and application steps, and answers common questions about secondary-certificate jobs and hiring phone numbers.',
      sections: [
        { h: 'The official application channel', p: ['Almarai publishes its vacancies on the careers page of its official website and on its job portal, where current openings appear with the requirements of each role. You apply by creating an account on the portal, uploading your CV and choosing a suitable role.'] },
        { h: 'Almarai jobs for secondary certificate holders', p: ['Many people search for Almarai jobs with a secondary certificate. The required qualification differs from one role to another: some operational roles accept a secondary certificate, others require a diploma or a bachelor degree. The only correct way to know is to read the requirements field in each announcement on the official portal.'] },
        { h: 'Is there a hiring phone number?', p: ['Searching for an Almarai hiring phone number is common, but hiring happens through the official website, not by phone. Any number or account asking for fees or commission in exchange for a job is not an official channel; large companies do not ask applicants for money.'] },
        { h: 'Application tips', p: [], ul: ['Write your data exactly as in your official documents.', 'Update your CV before applying and tailor it to the role type.', 'Apply to more than one suitable announcement instead of waiting for one.', 'Track your application status from your portal account.'] },
      ],
    },
  },
  {
    slug: 'panda-careers',
    cat: 'other',
    country: 'saudi',
    sources: [PANDA],
    ar: {
      title: 'مرجان وظائف: التقديم على وظائف بنده من موقع التوظيف الرسمي',
      desc: 'وظائف مرجان وبنده: قناة التقديم الرسمية لشركة بنده للتجزئة، وخطوات التقديم على وظائف الفروع والمستودعات والإدارة.',
      intro: 'بنده ومنها هايبر بنده ومرجان من أكبر شركات التجزئة في السعودية، وتوظيفها يتم عبر موقعها الرسمي للوظائف. هذا الدليل يشرح القناة وطريقة التقديم.',
      sections: [
        { h: 'بنده ومرجان: جهة واحدة', p: ['البحث عن «مرجان وظائف» أو «وظائف بنده» يقود إلى نفس الجهة: شركة بنده للتجزئة. تُنشر إعلانات الوظائف على موقع التوظيف الرسمي للشركة، ويشمل وظائف المتاجر والمستودعات والمكاتب الإدارية بحسب ما يُعلن.'] },
        { h: 'طريقة التقديم', p: [], ul: ['ادخل موقع التوظيف الرسمي لشركة بنده للتجزئة.', 'تصفح الوظائف المتاحة وابحث بالمدينة أو المسمى.', 'اقرأ شروط الإعلان ثم أنشئ حسابًا وقدّم طلبك مع سيرتك.', 'تابع حالة طلبك من حسابك في الموقع نفسه.'] },
        { h: 'تنبيه', p: ['التقديم مجاني وعبر الموقع الرسمي فقط. الرسائل والأرقام التي تطلب رسوم «تسجيل» أو «تأمين» مقابل وظيفة في بنده ليست من الشركة.'] },
      ],
    },
    en: {
      title: 'Panda and Marjan jobs: the official Panda careers site',
      desc: 'Panda and Marjan jobs: the official application channel of Panda Retail Company, and the steps to apply for store, warehouse and office roles.',
      intro: 'Panda, including Hyper Panda and Marjan, is one of the largest retailers in Saudi Arabia, and its hiring happens through its official careers site. This guide explains the channel and how to apply.',
      sections: [
        { h: 'Panda and Marjan are one company', p: ['Searching for Marjan jobs or Panda jobs leads to the same employer: Panda Retail Company. Vacancies are published on the company careers site, covering stores, warehouses and head office roles as announced.'] },
        { h: 'How to apply', p: [], ul: ['Open the official Panda Retail careers site.', 'Browse the available jobs and search by city or title.', 'Read the announcement requirements, then create an account and apply with your CV.', 'Track your application status from your account on the same site.'] },
        { h: 'Warning', p: ['Applying is free and only through the official site. Messages and numbers asking for registration or insurance fees in exchange for a Panda job are not from the company.'] },
      ],
    },
  },
  {
    slug: 'ngha-careers',
    cat: 'other',
    country: 'saudi',
    sources: [NGHA, SANG, ABSHER],
    ar: {
      title: 'الحرس الوطني التوظيف: الشؤون الصحية والقبول العسكري',
      desc: 'توظيف الحرس الوطني: بوابة وظائف الشؤون الصحية بوزارة الحرس الوطني، والقبول العسكري في وزارة الحرس الوطني، وخطوات التقديم.',
      intro: '«الحرس الوطني التوظيف» مساران مختلفان: وظائف مدنية وصحية في الشؤون الصحية بوزارة الحرس الوطني، وقبول عسكري في وزارة الحرس الوطني. لكل مسار بوابته الرسمية، وهذا الدليل يوضحها.',
      sections: [
        { h: 'وظائف الشؤون الصحية بالحرس الوطني', p: ['الشؤون الصحية بوزارة الحرس الوطني، أي مستشفيات ومرافق الحرس الوطني الصحية، تنشر وظائفها الطبية والإدارية والفنية على بوابة التوظيف الرسمية الخاصة بها. التقديم إلكتروني: إنشاء حساب وبناء السيرة الذاتية ثم التقديم على الإعلان المناسب.'] },
        { h: 'القبول العسكري في وزارة الحرس الوطني', p: ['الوظائف العسكرية في وزارة الحرس الوطني تُعلن عبر صفحات القبول والتسجيل في الموقع الرسمي للوزارة في مواعيد محددة. شروط القبول العسكري من عمر ومؤهل ولياقة تُنشر مع كل إعلان، وكثير من هذه الإعلانات يستقبل التقديم عبر منصة أبشر.'] },
        { h: 'خطوات عامة', p: [], ul: ['حدد المسار المناسب لك: صحي أو مدني أم عسكري.', 'أنشئ حسابك في البوابة الرسمية للمسار.', 'اقرأ شروط الإعلان كاملة قبل التقديم.', 'لا تتعامل مع أي جهة تطلب رسومًا؛ التقديم الرسمي مجاني.'] },
      ],
    },
    en: {
      title: 'National Guard jobs: Health Affairs careers, official sources',
      desc: 'Saudi National Guard hiring: the National Guard Health Affairs careers portal, military admission at the National Guard Ministry, and how to apply.',
      intro: 'National Guard hiring has two different tracks: civil and medical jobs at National Guard Health Affairs, and military admission at the National Guard Ministry. Each track has its own official portal, explained here.',
      sections: [
        { h: 'National Guard Health Affairs jobs', p: ['National Guard Health Affairs, the hospitals and medical facilities of the National Guard, publishes its medical, administrative and technical vacancies on its own official careers portal. Applying is electronic: create an account, build your CV, then apply to a suitable announcement.'] },
        { h: 'Military admission at the National Guard Ministry', p: ['Military jobs at the National Guard Ministry are announced on the admission and registration pages of the ministry official site at set times. Admission conditions such as age, education and fitness are published with each announcement, and many of these announcements accept applications through Absher.'] },
        { h: 'General steps', p: [], ul: ['Decide which track fits you: medical or civil, or military.', 'Create your account on the official portal of that track.', 'Read the announcement conditions fully before applying.', 'Do not deal with anyone asking for fees; official application is free.'] },
      ],
    },
  },
  {
    slug: 'moenergy-careers',
    cat: 'other',
    country: 'saudi',
    sources: [MOENERGY],
    ar: {
      title: 'وزارة الطاقة توظيف: الوظائف وطريقة التقديم الرسمية',
      desc: 'وظائف وزارة الطاقة السعودية: بوابة التوظيف الرسمية للوزارة، طريقة التسجيل والتقديم على الإعلانات المتاحة.',
      intro: 'وزارة الطاقة السعودية تستقبل طلبات التوظيف عبر بوابتها الرسمية للوظائف. هذا الدليل يشرح طريقة التسجيل والتقديم من المصدر الرسمي.',
      sections: [
        { h: 'بوابة التوظيف الرسمية', p: ['لدى وزارة الطاقة بوابة وظائف رسمية تُنشر عليها الإعلانات المتاحة مع شروط كل وظيفة. التقديم يكون بالتسجيل كباحث عن عمل في البوابة، ثم التقديم على الوظيفة المناسبة لمؤهلك وخبرتك.'] },
        { h: 'خطوات التقديم', p: [], ul: ['ادخل بوابة وظائف وزارة الطاقة الرسمية.', 'سجّل كباحث عن عمل وأكمل ملفك وسيرتك.', 'تصفح الوظائف المتاحة واقرأ متطلبات كل منها.', 'قدّم على الوظيفة وتابع حالة طلبك من حسابك.'] },
        { h: 'تنبيه', p: ['قناة التوظيف المعتمدة الوحيدة هي البوابة الرسمية. لا توجد رسوم للتقديم، وأي جهة تطلب مالًا مقابل وظيفة في الوزارة ليست قناة رسمية.'] },
      ],
    },
    en: {
      title: 'Ministry of Energy jobs: the official careers portal',
      desc: 'Saudi Ministry of Energy jobs: the ministry official careers portal, and how to register and apply for available announcements.',
      intro: 'The Saudi Ministry of Energy accepts job applications through its official careers portal. This guide explains registration and application from the official source.',
      sections: [
        { h: 'The official careers portal', p: ['The Ministry of Energy has an official careers portal where available announcements are published with the requirements of each role. You apply by registering as a job seeker on the portal, then applying to the role that matches your education and experience.'] },
        { h: 'Application steps', p: [], ul: ['Open the official Ministry of Energy careers portal.', 'Register as a job seeker and complete your profile and CV.', 'Browse the available jobs and read the requirements of each.', 'Apply for the role and track your application status from your account.'] },
        { h: 'Warning', p: ['The only approved hiring channel is the official portal. There are no application fees, and anyone asking for money in exchange for a ministry job is not an official channel.'] },
      ],
    },
  },
  {
    slug: 'taqat-hadaf',
    cat: 'other',
    country: 'saudi',
    sources: [TAQAT, HRSD_PLATFORMS],
    ar: {
      title: 'هدف طاقات وجدارات: خطوات التسجيل، وظائف القطاع الخاص ومكافأة تمهير',
      desc: 'دليل التسجيل في طاقات وجدارات وصندوق هدف: خطوات التقديم على وظائف القطاع الخاص، شروط ومكافأة تمهير (3,000 ريال)، وبرامج دعم الشهادات المهنية ووصول.',
      intro: 'طاقات هي منصة التوظيف الوطنية التابعة لصندوق تنمية الموارد البشرية المعروف بـ«هدف». من يبحث عن «هدف طاقات» أو «هدف للتوظيف» أو «طاقات للتوظيف» يقصد هذه المنصة التي تجمع وظائف القطاع الخاص وبرامج دعم التوظيف والتدريب في السعودية.',
      sections: [
        { h: 'ما هي منصة طاقات؟', p: ['طاقات منصة وطنية تديرها الجهات الحكومية المعنية بسوق العمل السعودي، وتجمع في مكان واحد وظائف القطاع الخاص وبرامج دعم التوظيف مثل دعم الأجور وبرامج التدريب على رأس العمل. التسجيل والاستخدام للباحثين عن عمل مجاني عبر الموقع الرسمي.'] },
        { h: 'التسجيل وبناء الملف', p: ['خطوات البدء على المنصة:'], ul: ['أنشئ حسابًا على منصة طاقات بحساب النفاذ الوطني الموحد.', 'أكمل ملفك: المؤهل والخبرة والمهارات والمدينة المفضلة.', 'فعّل إشعارات الوظائف المناسبة لتصلك الفرص الجديدة أولًا.', 'قدّم على الإعلانات من داخل المنصة وتتبع حالة كل طلب.'] },
        { h: 'برامج الدعم المتاحة عبر هدف', p: ['إلى جانب إعلانات الوظائف، تعلن المنصة عن برامج صندوق تنمية الموارد البشرية مثل برامج دعم التوظيف ودعم التدريب. تختلف شروط كل برنامج وفترات التقديم فيه، فراجع صفحة البرنامج على الموقع الرسمي قبل التقديم.'] },
        { h: 'تنبيه مهم', p: ['منصة طاقات الرسمية لا تطلب أي رسوم مقابل التسجيل أو التوظيف. احذر أي جهة تستخدم اسم «هدف» أو «طاقات» وتطلب مبالغ مالية، واعتمد فقط على الرابط الرسمي المذكور في المصادر أدناه.'] },
      ],
    },
    en: {
      title: 'HADAF Taqat: registration, jobs and support programs',
      desc: 'A guide to the Taqat platform run by the Human Resources Development Fund (HADAF): registration, job search, and employment and training support programs, from official sources.',
      intro: 'Taqat is the national employment platform of the Saudi Human Resources Development Fund, known as HADAF. People searching for hadaf taqat or taqat jobs mean this platform, which brings together private-sector vacancies and employment and training support programs.',
      sections: [
        { h: 'What is Taqat?', p: ['Taqat is a national platform run by the bodies responsible for the Saudi labor market. It brings private-sector jobs and support programs such as wage support and on-the-job training into one place. Registration and use are free for job seekers on the official site.'] },
        { h: 'Registration and profile', p: ['Getting started:'], ul: ['Create an account using the national single sign-on.', 'Complete your profile: education, experience, skills and preferred city.', 'Turn on alerts for suitable vacancies.', 'Apply inside the platform and track each application.'] },
        { h: 'HADAF support programs', p: ['Alongside job ads, the platform announces HADAF programs such as employment support and training support. Each program has its own conditions and application windows, so read its page on the official site before applying.'] },
        { h: 'Important warning', p: ['The official Taqat platform never charges fees for registration or hiring. Beware of anyone using the HADAF or Taqat name and asking for money; use only the official link in the sources below.'] },
      ],
    },
  },
  {
    slug: 'neom-careers',
    cat: 'other',
    country: 'saudi',
    sources: [NEOM],
    ar: {
      title: 'وظائف نيوم: التقديم على بوابة التوظيف الرسمية لمشروع NEOM',
      desc: 'دليل وظائف نيوم: بوابة التوظيف الرسمية، أنواع الفرص المتاحة، وخطوات التقديم الصحيحة، من المصدر الرسمي فقط.',
      intro: 'نيوم مشروع وطني كبير في شمال غرب السعودية، ووظائف نيوم من أكثر ما يبحث عنه الباحثون عن عمل في المملكة. التقديم يتم حصريًا عبر بوابة التوظيف الرسمية للمشروع، وهذا الدليل يشرح الطريق الصحيح.',
      sections: [
        { h: 'أين تُعلن وظائف نيوم؟', p: ['المكان الوحيد المعتمد لإعلانات وظائف نيوم هو بوابة التوظيف الرسمية على موقع المشروع. تنشر البوابة الشواغر في مجالات متنوعة مثل الهندسة والتقنية والضيافة والعمليات، وتُحدَّث باستمرار كلما فُتحت فرص جديدة.'] },
        { h: 'خطوات التقديم', p: ['التقديم إلكتروني بالكامل عبر البوابة:'], ul: ['افتح بوابة وظائف نيوم الرسمية من المصادر أدناه.', 'ابحث بالكلمة المفتاحية أو صفِّ حسب القسم والموقع.', 'اقرأ الوصف والمتطلبات كاملة قبل التقديم.', 'أنشئ حسابًا وارفع سيرتك الذاتية وأكمل بياناتك.', 'تابع حالة طلبك من حسابك على البوابة نفسها.'] },
        { h: 'نصائح قبل التقديم', p: ['جهّز سيرة ذاتية محدثة بالإنجليزية توضح خبرتك ومشاريعك، لأن معظم الإعلانات تُنشر بها. اقرأ متطلبات كل وظيفة بعناية؛ بعض الأدوار تتطلب خبرة محددة أو إقامة داخل مواقع المشروع.'] },
        { h: 'تنبيه مهم', p: ['نيوم لا توظف عبر مكاتب أو أفراد يطلبون رسومًا. أي إعلان يطلب مبلغًا مقابل التوظيف في نيوم غير رسمي، والتقديم المجاني الوحيد يكون عبر بوابة المشروع.'] },
      ],
    },
    en: {
      title: 'NEOM jobs: applying through the official careers portal',
      desc: 'A guide to NEOM jobs: the official careers portal, the kinds of roles advertised, and the correct application steps. From official sources only.',
      intro: 'NEOM is a major national project in northwest Saudi Arabia, and NEOM jobs are among the most searched in the Kingdom. Applications go exclusively through the project official careers portal; this guide shows the right path.',
      sections: [
        { h: 'Where are NEOM jobs advertised?', p: ['The only approved place for NEOM vacancies is the official careers portal on the project website. It lists roles across fields such as engineering, technology, hospitality and operations, and is updated as new roles open.'] },
        { h: 'How to apply', p: ['Applications are fully electronic through the portal:'], ul: ['Open the official NEOM careers portal from the sources below.', 'Search by keyword or filter by department and location.', 'Read the full description and requirements first.', 'Create an account, upload your CV and complete your details.', 'Track your application status in the same portal.'] },
        { h: 'Before you apply', p: ['Prepare an updated English CV showing your experience and projects, since most ads are published in English. Read each role requirements carefully; some need specific experience or relocation to project sites.'] },
        { h: 'Important warning', p: ['NEOM does not hire through offices or individuals charging fees. Any ad asking for money for a NEOM job is unofficial; the only free route is the project portal.'] },
      ],
    },
  },
  {
    slug: 'aramco-careers',
    cat: 'other',
    country: 'saudi',
    sources: [ARAMCO],
    ar: {
      title: 'وظائف أرامكو: التقديم عبر البوابة الرسمية للمتقدمين',
      desc: 'دليل وظائف أرامكو: بوابة التقديم الرسمية للمتقدمين السعوديين، برامج الخريجين والمتدربين، وخطوات التقديم، من المصدر الرسمي.',
      intro: 'أرامكو السعودية من أكبر جهات العمل في المملكة، و«ارامكو توظيف» من أعلى عبارات البحث في مجال الوظائف. التقديم يتم عبر البوابة الرسمية للشركة فقط، وهذا الدليل يلخص القنوات والخطوات.',
      sections: [
        { h: 'بوابة التقديم الرسمية', p: ['تخصص أرامكو صفحة للمتقدمين السعوديين على موقعها الرسمي تُعرض فيها الفرص المتاحة وبرامج التوظيف. لا تعتمد الشركة مكاتب توظيف خارجية ولا تطلب رسومًا في أي مرحلة.'] },
        { h: 'أنواع الفرص', p: ['تنشر البوابة وظائف لأصحاب الخبرة في تخصصات مثل الهندسة والتقنية والإدارة، إضافة إلى برامج مخصصة للخريجين الجدد وبرامج تدريبية للطلاب بحسب ما يُعلن في كل فترة. تختلف الشروط من فرصة لأخرى، فاقرأ صفحة كل إعلان بتمعن.'] },
        { h: 'خطوات التقديم', p: ['التقديم إلكتروني عبر البوابة:'], ul: ['افتح صفحة المتقدمين السعوديين من المصادر أدناه.', 'استعرض الفرص واختر المناسب لتخصصك وخبرتك.', 'أنشئ ملفك وأرفق سيرتك الذاتية والمستندات المطلوبة.', 'تابع بريدك وحسابك على البوابة لأي تحديث.'] },
        { h: 'تنبيه مهم', p: ['تنبّه أرامكو رسميًا من رسائل وإعلانات مزيفة تنتحل اسمها وتطلب أموالًا أو بيانات. القناة الوحيدة المعتمدة هي موقع الشركة الرسمي، وأي عرض يصلك برسالة يطلب مبلغًا فهو احتيال.'] },
      ],
    },
    en: {
      title: 'Saudi Aramco jobs: the official portal for Saudi applicants',
      desc: 'A guide to Aramco jobs: the official application portal for Saudi applicants, graduate and internship programs, and the application steps. From the official source.',
      intro: 'Saudi Aramco is one of the largest employers in the Kingdom, and Aramco hiring is among the top job searches. Applications go through the company official portal only; this guide summarizes the channels and steps.',
      sections: [
        { h: 'The official application portal', p: ['Aramco dedicates a page for Saudi applicants on its official site showing current opportunities and hiring programs. The company does not use external hiring offices and charges no fees at any stage.'] },
        { h: 'Types of opportunities', p: ['The portal lists experienced-hire roles in fields like engineering, technology and management, plus programs for new graduates and student internships as announced each period. Conditions differ per opening, so read each page carefully.'] },
        { h: 'How to apply', p: ['Applications are electronic through the portal:'], ul: ['Open the Saudi applicants page from the sources below.', 'Browse openings and pick what fits your specialty and experience.', 'Create your profile and attach your CV and required documents.', 'Watch your email and portal account for updates.'] },
        { h: 'Important warning', p: ['Aramco officially warns of fake messages and ads using its name to ask for money or data. The only approved channel is the company official site; any offer asking for a payment is a scam.'] },
      ],
    },
  },
  {
    slug: 'sabic-careers',
    cat: 'other',
    country: 'saudi',
    sources: [SABIC],
    ar: {
      title: 'وظائف سابك: التقديم على بوابة الوظائف الرسمية لشركة SABIC',
      desc: 'دليل وظائف سابك: بوابة الوظائف الرسمية، التخصصات المطلوبة، وخطوات التقديم الصحيحة، من المصدر الرسمي فقط.',
      intro: 'سابك من كبرى شركات البتروكيماويات في العالم ومقرها الرياض، و«سابك توظيف» و«وظائف سابك» من أكثر عمليات البحث في السعودية. التقديم يتم عبر بوابة الوظائف الرسمية للشركة، وهذا الدليل يشرح الخطوات.',
      sections: [
        { h: 'أين تجد وظائف سابك؟', p: ['المكان المعتمد الوحيد هو بوابة الوظائف الرسمية على موقع سابك، وتتوفر بواجهة عربية. تُنشر عليها الشواغر في مقرات الشركة ومواقعها الصناعية داخل السعودية وخارجها، وتُحدَّث كلما فتحت وظائف جديدة.'] },
        { h: 'خطوات التقديم', p: ['التقديم إلكتروني بالكامل:'], ul: ['افتح بوابة وظائف سابك من المصادر أدناه.', 'ابحث بالتخصص أو المدينة وصفِّ النتائج.', 'اقرأ الوصف الوظيفي والمتطلبات كاملة.', 'سجّل حسابًا وأرفق سيرتك الذاتية وأكمل الطلب.', 'تابع حالة الطلب من حسابك على البوابة.'] },
        { h: 'التخصصات الشائعة', p: ['تتركز أغلب الفرص في التخصصات الهندسية والفنية والتشغيلية المرتبطة بالصناعة، إضافة إلى وظائف إدارية وتقنية. بعض المواقع الصناعية تشترط الاستعداد للعمل بنظام المناوبات، ويوضح كل إعلان شروطه بدقة.'] },
        { h: 'تنبيه مهم', p: ['سابك لا تطلب أي رسوم مقابل التقديم أو التوظيف. تجاهل أي إعلان أو حساب يدّعي تمثيل الشركة ويطلب مبالغ، واعتمد فقط على البوابة الرسمية.'] },
      ],
    },
    en: {
      title: 'SABIC jobs: applying through the company official jobs portal',
      desc: 'A guide to SABIC jobs: the official jobs portal, in-demand specialties, and the correct application steps. From the official source only.',
      intro: 'SABIC is one of the world largest petrochemical companies, headquartered in Riyadh, and SABIC jobs are among the most searched in Saudi Arabia. Applications go through the company official jobs portal; this guide explains the steps.',
      sections: [
        { h: 'Where to find SABIC jobs', p: ['The only approved place is the official jobs portal on the SABIC website, available in Arabic. It lists vacancies at the company head office and industrial sites inside and outside Saudi Arabia, updated as roles open.'] },
        { h: 'How to apply', p: ['Applications are fully electronic:'], ul: ['Open the SABIC jobs portal from the sources below.', 'Search by specialty or city and filter results.', 'Read the full job description and requirements.', 'Register an account, attach your CV and complete the application.', 'Track your application status in the portal.'] },
        { h: 'Common specialties', p: ['Most openings are in engineering, technical and operational specialties tied to industry, plus administrative and technology roles. Some industrial sites require shift work; each ad states its conditions precisely.'] },
        { h: 'Important warning', p: ['SABIC charges no fees for applying or hiring. Ignore any ad or account claiming to represent the company and asking for money; rely only on the official portal.'] },
      ],
    },
  },
  {
    slug: 'stc-careers',
    cat: 'other',
    country: 'saudi',
    sources: [STC],
    ar: {
      title: 'وظائف stc: بوابة التوظيف الرسمية لمجموعة الاتصالات',
      desc: 'دليل وظائف stc: بوابة التوظيف الرسمية، برامج الخريجين والتدريب، وخطوات التقديم، من المصدر الرسمي فقط.',
      intro: 'مجموعة stc أكبر مشغل اتصالات في السعودية، ووظائف stc من أكثر ما يبحث عنه الخريجون وأصحاب الخبرة في التقنية. التقديم يتم عبر بوابة التوظيف الرسمية للمجموعة، وهذا الدليل يشرح الطريق.',
      sections: [
        { h: 'بوابة وظائف stc الرسمية', p: ['تجمع بوابة التوظيف الرسمية كل شواغر المجموعة وشركاتها التابعة: وظائف لأصحاب الخبرة وبرامج للخريجين الجدد وفرص تدريب. البوابة هي المرجع الوحيد الموثوق لمعرفة المتاح حاليًا.'] },
        { h: 'خطوات التقديم', p: ['التقديم إلكتروني عبر البوابة:'], ul: ['افتح بوابة وظائف stc من المصادر أدناه.', 'تصفح الأقسام: وظائف عامة أو برامج الخريجين والتدريب.', 'اقرأ متطلبات كل وظيفة أو برنامج بتمعن.', 'أنشئ ملفك وأكمل بياناتك وأرفق سيرتك.', 'تابع التحديثات عبر حسابك وبريدك.'] },
        { h: 'برامج الخريجين والتدريب', p: ['إلى جانب الوظائف العادية تعلن المجموعة برامج مخصصة لحديثي التخرج وبرامج تدريب تعاوني للطلاب في مواعيد محددة خلال السنة. لكل برنامج شروط قبول ونافذة تقديم تُنشر على البوابة.'] },
        { h: 'تنبيه مهم', p: ['stc لا توظف عبر روابط خارج بوابتها ولا تطلب رسومًا. أي جهة تعدك بوظيفة في stc مقابل مبلغ فهي ليست رسمية.'] },
      ],
    },
    en: {
      title: 'stc jobs: the Saudi telecom group official careers portal',
      desc: 'A guide to stc jobs: the official careers portal, graduate and training programs, and application steps. From the official source only.',
      intro: 'The stc group is the largest telecom operator in Saudi Arabia, and stc jobs are among the most searched by graduates and technology professionals. Applications go through the group official careers portal; this guide shows the way.',
      sections: [
        { h: 'The official stc careers portal', p: ['The official careers portal gathers all group and subsidiary vacancies: experienced-hire roles, new-graduate programs and training opportunities. It is the only trusted reference for what is currently open.'] },
        { h: 'How to apply', p: ['Applications are electronic through the portal:'], ul: ['Open the stc careers portal from the sources below.', 'Browse the sections: general jobs or graduate and training programs.', 'Read the requirements of each role or program carefully.', 'Create your profile, complete your details and attach your CV.', 'Follow updates through your account and email.'] },
        { h: 'Graduate and training programs', p: ['Besides regular roles, the group announces programs for fresh graduates and cooperative training for students at set times during the year. Each program has its conditions and application window on the portal.'] },
        { h: 'Important warning', p: ['stc does not hire through links outside its portal and charges no fees. Anyone promising you an stc job for a payment is not official.'] },
      ],
    },
  },
  {
    slug: 'saudi-banks-jobs',
    cat: 'other',
    country: 'saudi',
    sources: [ALRAJHI, SNB, ALINMA],
    ar: {
      title: 'وظائف بنوك في السعودية: الراجحي والأهلي والإنماء',
      desc: 'دليل وظائف البنوك السعودية: بوابات توظيف مصرف الراجحي والبنك الأهلي السعودي ومصرف الإنماء، وكيفية التقديم الصحيحة، من المصادر الرسمية.',
      intro: 'القطاع المصرفي السعودي من أكبر القطاعات توظيفًا، وعبارات مثل «وظائف بنوك» و«وظائف بنك الراجحي» و«وظائف البنك الأهلي» و«وظائف بنك الانماء» من الأكثر بحثًا. هذا الدليل يجمع بوابات التوظيف الرسمية لأكبر البنوك في صفحة واحدة.',
      sections: [
        { h: 'مصرف الراجحي', p: ['لمصرف الراجحي بوابة توظيف رسمية بالعربية تُنشر عليها وظائف الفروع والإدارات المختلفة وبرامج الخريجين. التقديم إلكتروني بالكامل عبر البوابة، والرابط في المصادر أدناه.'] },
        { h: 'البنك الأهلي السعودي (SNB)', p: ['ينشر البنك الأهلي السعودي شواغره على صفحة التوظيف في موقعه الرسمي، وتشمل وظائف مصرفية وتقنية وإدارية إضافة إلى برامج مخصصة للخريجين. تُحدَّث الصفحة كلما توفرت فرص جديدة.'] },
        { h: 'مصرف الإنماء', p: ['لمصرف الإنماء بوابة توظيف مستقلة تعرض الوظائف الشاغرة وتتيح التقديم المباشر بعد إنشاء حساب. راجع وصف كل وظيفة وشروطها قبل التقديم.'] },
        { h: 'نصائح عامة لوظائف البنوك', p: ['جهّز سيرة ذاتية واضحة تبرز مؤهلك وأي خبرة مصرفية أو خدمة عملاء، وراقب برامج الخريجين لأنها بوابة شائعة لدخول القطاع. كل البنوك توظف مجانًا عبر بواباتها الرسمية فقط، فاحذر أي جهة تطلب رسومًا باسم بنك.'] },
      ],
    },
    en: {
      title: 'Bank jobs in Saudi Arabia: Al Rajhi, SNB and Alinma',
      desc: 'A guide to Saudi bank jobs: the official hiring portals of Al Rajhi Bank, Saudi National Bank and Alinma Bank, and how to apply correctly. From official sources.',
      intro: 'The Saudi banking sector is one of the biggest employers, and searches like bank jobs, Al Rajhi Bank jobs and Alinma Bank jobs are among the most common. This guide gathers the official hiring portals of the biggest banks in one page.',
      sections: [
        { h: 'Al Rajhi Bank', p: ['Al Rajhi Bank runs an official Arabic careers portal listing branch and head-office roles and graduate programs. Applications are fully electronic through the portal; the link is in the sources below.'] },
        { h: 'Saudi National Bank (SNB)', p: ['Saudi National Bank publishes its vacancies on the careers page of its official site, covering banking, technology and administrative roles plus graduate programs. The page is updated as new roles open.'] },
        { h: 'Alinma Bank', p: ['Alinma Bank runs its own careers portal showing open vacancies with direct application after creating an account. Read each role description and conditions before applying.'] },
        { h: 'General tips for bank jobs', p: ['Prepare a clear CV highlighting your education and any banking or customer-service experience, and watch graduate programs since they are a common entry route. All banks hire for free through their official portals only; beware of anyone charging fees in a bank name.'] },
      ],
    },
  },
  {
    slug: 'kfshrc-careers',
    cat: 'other',
    country: 'saudi',
    sources: [KFSHRC],
    ar: {
      title: 'وظائف مستشفى الملك فيصل التخصصي: بوابة التوظيف الرسمية',
      desc: 'دليل وظائف مستشفى الملك فيصل التخصصي ومركز الأبحاث: بوابة التوظيف الرسمية، أنواع الوظائف الطبية والإدارية، وخطوات التقديم.',
      intro: 'مستشفى الملك فيصل التخصصي ومركز الأبحاث من أبرز المؤسسات الصحية في السعودية، و«وظائف مستشفى الملك فيصل التخصصي» و«وظائف التخصصي» من أكثر عبارات البحث في المجال الصحي. التقديم عبر البوابة الرسمية للمستشفى فقط.',
      sections: [
        { h: 'بوابة التوظيف الرسمية', p: ['تُنشر كل وظائف المستشفى على صفحة التوظيف في موقعه الرسمي: وظائف طبية وتمريضية وفنية وإدارية في فروعه بالرياض وجدة والمدينة. البوابة تعرض المتاح حاليًا وتتيح التقديم المباشر.'] },
        { h: 'خطوات التقديم', p: ['التقديم إلكتروني عبر البوابة:'], ul: ['افتح صفحة التوظيف الرسمية من المصادر أدناه.', 'ابحث بالتخصص أو المدينة.', 'اقرأ متطلبات الوظيفة: المؤهل والترخيص المهني والخبرة.', 'أنشئ حسابًا وأكمل طلبك وأرفق المستندات.', 'تابع حالة طلبك عبر البوابة.'] },
        { h: 'ملاحظة للممارسين الصحيين', p: ['الوظائف الطبية والتمريضية تشترط عادة تسجيلًا وترخيصًا من الهيئة السعودية للتخصصات الصحية. تأكد من سريان ترخيصك قبل التقديم، فهو شرط أساسي في أغلب الإعلانات الصحية.'] },
        { h: 'تنبيه مهم', p: ['المستشفى لا يطلب رسومًا مقابل التقديم. أي إعلان يطلب مبلغًا باسم المستشفى غير رسمي، والقناة الوحيدة هي موقعه الرسمي.'] },
      ],
    },
    en: {
      title: 'King Faisal Specialist Hospital jobs: official careers portal',
      desc: 'A guide to King Faisal Specialist Hospital and Research Centre jobs: the official careers portal, types of medical and administrative roles, and application steps.',
      intro: 'King Faisal Specialist Hospital and Research Centre is one of the leading health institutions in Saudi Arabia, and its jobs are among the most searched in the health field. Applications go through the hospital official portal only.',
      sections: [
        { h: 'The official careers portal', p: ['All hospital vacancies are published on the careers page of its official site: medical, nursing, technical and administrative roles in its Riyadh, Jeddah and Madinah branches. The portal shows current openings and allows direct application.'] },
        { h: 'How to apply', p: ['Applications are electronic through the portal:'], ul: ['Open the official careers page from the sources below.', 'Search by specialty or city.', 'Read the requirements: education, professional license and experience.', 'Create an account, complete your application and attach documents.', 'Track your application status in the portal.'] },
        { h: 'Note for health practitioners', p: ['Medical and nursing roles usually require registration and licensing from the Saudi Commission for Health Specialties. Make sure your license is valid before applying; it is a core condition in most health ads.'] },
        { h: 'Important warning', p: ['The hospital charges no application fees. Any ad asking for money in the hospital name is unofficial; the only channel is its official site.'] },
      ],
    },
  },
  {
    slug: 'moi-jobs',
    cat: 'other',
    country: 'saudi',
    sources: [MOI_CAREERS, ABSHER, MOI],
    ar: {
      title: 'وظائف وزارة الداخلية: قوى الأمن والأحوال المدنية',
      desc: 'دليل وظائف وزارة الداخلية السعودية: بوابة التوظيف، وظائف قوى الأمن والأمن العام والأحوال المدنية، والتقديم عبر أبشر، من المصادر الرسمية.',
      intro: 'تُعلن وزارة الداخلية السعودية وظائفها المدنية والعسكرية عبر قنوات رسمية محددة: صفحة التوظيف على موقع الوزارة ومنصة أبشر للقبول والتسجيل. من يبحث عن «وزارة الداخلية توظيف» أو «وظائف قوى الامن» أو «وظائف الامن العام» أو «وظائف الاحوال المدنية» يجد طريقه هنا.',
      sections: [
        { h: 'قنوات التوظيف الرسمية', p: ['للوزارة صفحة توظيف على موقعها الرسمي تُنشر عليها الإعلانات المدنية، بينما تُعلن الوظائف العسكرية والأمنية عبر منصة أبشر في قسم القبول والتسجيل عند فتح باب التقديم لكل جهة.'] },
        { h: 'وظائف قوى الأمن والأمن العام', p: ['إعلانات قوى الأمن والأمن العام تُنشر في مواعيد محددة عبر أبشر، وتشمل شروطًا مثل الجنسية السعودية والمؤهل المطلوب واللياقة الطبية والعمر. تختلف الشروط من إعلان لآخر ومن رتبة لأخرى، فاقرأ نص الإعلان كاملًا قبل التقديم.'] },
        { h: 'وظائف الأحوال المدنية', p: ['تُعلن وظائف الأحوال المدنية عبر القنوات الرسمية نفسها بحسب الاحتياج. بعض الإعلانات مخصصة للرجال وأخرى للنساء، ويوضح كل إعلان شروطه ومواعيده بدقة.'] },
        { h: 'تنبيه مهم', p: ['التقديم على وظائف وزارة الداخلية مجاني بالكامل وعبر القناتين الرسميتين فقط: موقع الوزارة ومنصة أبشر. أي رابط أو رقم يطلب رسومًا أو يعد بالقبول مقابل مبلغ فهو احتيال.'] },
      ],
    },
    en: {
      title: 'Ministry of Interior jobs: security forces and civil affairs',
      desc: 'A guide to Saudi Ministry of Interior jobs: the careers portal, security forces, public security and civil affairs vacancies, and applying through Absher. From official sources.',
      intro: 'The Saudi Ministry of Interior announces its civilian and military jobs through set official channels: the careers page on the ministry site and the Absher platform for admission and registration. People searching for interior ministry jobs, security forces jobs or civil affairs jobs will find the route here.',
      sections: [
        { h: 'Official hiring channels', p: ['The ministry has a careers page on its official site for civilian announcements, while military and security vacancies are announced on Absher in the admission and registration section when each body opens applications.'] },
        { h: 'Security forces and public security jobs', p: ['Security forces and public security ads appear at set times on Absher, with conditions such as Saudi nationality, the required qualification, medical fitness and age. Conditions differ between ads and ranks, so read the full text before applying.'] },
        { h: 'Civil affairs jobs', p: ['Civil affairs vacancies are announced through the same official channels as needed. Some ads are for men and others for women, and each states its conditions and dates precisely.'] },
        { h: 'Important warning', p: ['Applying for ministry jobs is completely free and only through the two official channels: the ministry site and Absher. Any link or number asking for fees or promising admission for money is a scam.'] },
      ],
    },
  },
  {
    slug: 'mod-jobs',
    cat: 'other',
    country: 'saudi',
    sources: [MOD, GOV_RECRUIT, ABSHER],
    ar: {
      title: 'وظائف وزارة الدفاع: التجنيد الموحد وطريقة التقديم',
      desc: 'دليل وظائف وزارة الدفاع السعودية: بوابة التجنيد الموحد، الوظائف العسكرية للرجال والنساء، وخطوات التقديم، من المصادر الرسمية.',
      intro: 'تُعلن وزارة الدفاع السعودية عن الوظائف العسكرية عبر بوابة التجنيد الموحد على المنصة الوطنية، وعبارات مثل «وزارة الدفاع توظيف» و«وظائف عسكرية» و«وظائف عسكرية للنساء» من الأكثر بحثًا. هذا الدليل يشرح القناة الرسمية والخطوات.',
      sections: [
        { h: 'بوابة التجنيد الموحد', p: ['التقديم على الوظائف العسكرية في وزارة الدفاع يتم عبر خدمة التجنيد الموحد على المنصة الوطنية للخدمات الحكومية، وتُفتح فترات القبول في مواعيد تُعلن مسبقًا على القنوات الرسمية للوزارة.'] },
        { h: 'الوظائف العسكرية للرجال والنساء', p: ['تشمل إعلانات الوزارة رتبًا مختلفة بحسب المؤهل، وبعض فترات القبول تكون مخصصة للنساء وأخرى للرجال أو لكليهما. يوضح كل إعلان الرتب المتاحة والمؤهل المطلوب والعمر والشروط الطبية والبدنية.'] },
        { h: 'خطوات التقديم', p: ['عند فتح باب القبول:'], ul: ['ادخل خدمة التجنيد الموحد من المصادر أدناه بحساب النفاذ الوطني.', 'اقرأ الإعلان كاملًا وتأكد من انطباق الشروط.', 'عبّئ بياناتك بدقة وأرفق المستندات المطلوبة.', 'احتفظ برقم الطلب لمتابعة نتائج القبول المبدئي.'] },
        { h: 'تنبيه مهم', p: ['التجنيد عبر القنوات الرسمية مجاني، ولا توجد جهة وسيطة معتمدة. احذر الحسابات التي تدّعي «تثبيت القبول» أو تطلب رسومًا باسم الوزارة.'] },
      ],
    },
    en: {
      title: 'Ministry of Defense jobs: unified recruitment, how to apply',
      desc: 'A guide to Saudi Ministry of Defense jobs: the unified recruitment portal, military roles for men and women, and application steps. From official sources.',
      intro: 'The Saudi Ministry of Defense announces military jobs through the unified recruitment portal on the national platform, and searches like defense ministry hiring and military jobs are among the most common. This guide explains the official channel and steps.',
      sections: [
        { h: 'The unified recruitment portal', p: ['Applications for ministry military jobs go through the unified recruitment service on the national government services platform. Admission windows open at dates announced in advance on the ministry official channels.'] },
        { h: 'Military roles for men and women', p: ['Announcements cover different ranks by qualification; some windows are for women, others for men or both. Each ad states the available ranks, required education, age, and medical and physical conditions.'] },
        { h: 'How to apply', p: ['When admission opens:'], ul: ['Enter the unified recruitment service from the sources below with national single sign-on.', 'Read the full ad and confirm you meet the conditions.', 'Fill your data accurately and attach required documents.', 'Keep your application number to follow preliminary results.'] },
        { h: 'Important warning', p: ['Recruitment through official channels is free and there is no approved intermediary. Beware of accounts claiming to confirm admission or charging fees in the ministry name.'] },
      ],
    },
  },
  {
    slug: 'saudia-careers',
    cat: 'other',
    country: 'saudi',
    sources: [SAUDIA],
    ar: {
      title: 'وظائف الخطوط السعودية: بوابة التوظيف وبرامج الطيران',
      desc: 'دليل وظائف الخطوط الجوية السعودية: بوابة التوظيف الرسمية، وظائف الضيافة الجوية وبرامج الطيارين والخريجين، وخطوات التقديم.',
      intro: 'الخطوط الجوية السعودية الناقل الوطني للمملكة، و«وظائف الخطوط السعودية» من أكثر عبارات البحث في قطاع الطيران. التقديم عبر بوابة التوظيف الرسمية للشركة، وهذا الدليل يشرح الخطوات وأنواع الفرص.',
      sections: [
        { h: 'بوابة التوظيف الرسمية', p: ['تُنشر كل شواغر الشركة على بوابة التوظيف الرسمية: وظائف أرضية وإدارية وتقنية، إضافة إلى وظائف الضيافة الجوية وبرامج الطيارين والخريجين بحسب ما يُعلن. البوابة متاحة بالعربية وتُحدَّث باستمرار.'] },
        { h: 'الضيافة الجوية وبرامج الطيارين', p: ['وظائف المضيفات والمضيفين الجويين وبرامج تدريب الطيارين تُفتح في فترات محددة بشروط خاصة مثل العمر والطول واللغة واللياقة، ويذكر كل إعلان شروطه بالتفصيل. الإقبال عليها كبير، فجهّز مستنداتك مبكرًا وراقب البوابة.'] },
        { h: 'خطوات التقديم', p: ['التقديم إلكتروني عبر البوابة:'], ul: ['افتح بوابة وظائف الخطوط السعودية من المصادر أدناه.', 'استعرض الشواغر أو صفحات البرامج الخاصة.', 'اقرأ الشروط كاملة قبل التقديم.', 'أنشئ حسابًا وأكمل الطلب وأرفق المستندات.', 'تابع بريدك لأي دعوة للاختبار أو المقابلة.'] },
        { h: 'تنبيه مهم', p: ['الشركة لا تطلب رسومًا في أي مرحلة من مراحل التوظيف. أي جهة تعدك بوظيفة في الخطوط السعودية مقابل مبلغ فهي غير رسمية.'] },
      ],
    },
    en: {
      title: 'Saudia Airlines jobs: careers portal and crew programs',
      desc: 'A guide to Saudia Airlines jobs: the official careers portal, cabin crew roles and pilot and graduate programs, and application steps.',
      intro: 'Saudia is the Kingdom flag carrier, and Saudia jobs are among the most searched in aviation. Applications go through the company official careers portal; this guide explains the steps and opportunity types.',
      sections: [
        { h: 'The official careers portal', p: ['All company vacancies are published on the official careers portal: ground, administrative and technical roles, plus cabin crew vacancies and pilot and graduate programs as announced. The portal is available in Arabic and updated regularly.'] },
        { h: 'Cabin crew and pilot programs', p: ['Cabin crew roles and pilot training programs open in set windows with special conditions such as age, height, language and fitness, detailed in each ad. Demand is high, so prepare documents early and watch the portal.'] },
        { h: 'How to apply', p: ['Applications are electronic through the portal:'], ul: ['Open the Saudia careers portal from the sources below.', 'Browse vacancies or the dedicated program pages.', 'Read the full conditions before applying.', 'Create an account, complete the application and attach documents.', 'Watch your email for test or interview invitations.'] },
        { h: 'Important warning', p: ['The company charges no fees at any hiring stage. Anyone promising you a Saudia job for a payment is not official.'] },
      ],
    },
  },
  {
    slug: 'jarir-careers',
    cat: 'other',
    country: 'saudi',
    // 19 Dec: the page ranks ~8.5 for جرير توظيف / وظائف جرير and gets no clicks, so it now answers
    // "how do I apply" in its first sentence and carries the live openings we hold for this employer.
    employer: 'jarir|مكتبة جرير',
    employerName: 'مكتبة جرير',
    sources: [JARIR],
    ar: {
      title: 'وظائف جرير: كيف تقدم على وظائف مكتبة جرير — الخطوات والرابط الرسمي',
      desc: 'التقديم على وظائف مكتبة جرير يتم عبر صفحة الفرص الوظيفية الرسمية للشركة: الخطوات بالترتيب، أنواع الوظائف في المعارض، وما تحتاجه قبل التقديم. لا رسوم على التقديم.',
      intro: 'للتقديم على وظائف مكتبة جرير: افتح صفحة الفرص الوظيفية على موقع الشركة، انتقل منها إلى بوابة التقديم، اختر الشاغر الذي يناسب مدينتك ومؤهلك، وأرفق سيرتك الذاتية. التقديم مجاني ويتم على موقع الشركة وحده، وهذا الدليل يشرح الخطوات وما تتوقعه في كل واحدة.',
      sections: [
        { h: 'صفحة الفرص الوظيفية', p: ['تخصص جرير صفحة للفرص الوظيفية على موقعها الرسمي تُنقل منها إلى بوابة التقديم الإلكترونية. تُنشر الوظائف بحسب احتياج المعارض والإدارات في مختلف المدن.'] },
        { h: 'أنواع الوظائف', p: ['تشمل وظائف جرير عادة وظائف مبيعات وخدمة عملاء في المعارض ووظائف إدارية وتقنية في المكاتب. بعض الوظائف تناسب حديثي التخرج، ويوضح كل إعلان المؤهل والخبرة المطلوبة ومدينة العمل.'] },
        { h: 'خطوات التقديم', p: ['التقديم إلكتروني:'], ul: ['افتح صفحة الفرص الوظيفية من المصادر أدناه.', 'انتقل إلى بوابة التقديم واستعرض الشواغر.', 'اختر الوظيفة المناسبة واقرأ شروطها.', 'عبّئ بياناتك وأرفق سيرتك الذاتية.', 'تابع بريدك لأي تواصل من الشركة.'] },
        { h: 'تنبيه مهم', p: ['التقديم على وظائف جرير مجاني عبر موقع الشركة فقط. احذر الإعلانات التي تنتحل اسم الشركة على القنوات غير الرسمية أو تطلب رسومًا.'] },
      ],
    },
    en: {
      title: 'Jarir jobs: how to apply to Jarir Bookstore, step by step',
      desc: 'Applications go through the official Jarir Bookstore job opportunities page: the steps in order, the kinds of roles in its showrooms, and what you need before you apply. No fees at any stage.',
      intro: 'To apply for a job at Jarir Bookstore: open the job opportunities page on the company site, follow it to the application portal, pick the opening that fits your city and qualifications, and attach your CV. Applying is free and only through the company site; this guide walks the steps and what to expect at each one.',
      sections: [
        { h: 'The job opportunities page', p: ['Jarir dedicates a job opportunities page on its official site that leads to its electronic application portal. Vacancies are posted according to showroom and department needs across cities.'] },
        { h: 'Types of roles', p: ['Jarir roles usually include sales and customer service in showrooms and administrative and technology roles in offices. Some suit fresh graduates; each ad states the required education, experience and work city.'] },
        { h: 'How to apply', p: ['Applications are electronic:'], ul: ['Open the job opportunities page from the sources below.', 'Go to the application portal and browse openings.', 'Pick a suitable role and read its conditions.', 'Fill your details and attach your CV.', 'Watch your email for any contact from the company.'] },
        { h: 'Important warning', p: ['Applying for Jarir jobs is free and only through the company site. Beware of ads impersonating the company on unofficial channels or asking for fees.'] },
      ],
    },
  },
  {
    slug: 'sec-careers',
    cat: 'other',
    country: 'saudi',
    sources: [SEC, SEC_JOBS],
    ar: {
      title: 'وظائف شركة الكهرباء: بوابة التوظيف الرسمية',
      desc: 'دليل وظائف الشركة السعودية للكهرباء: بوابة الوظائف الرسمية، برامج الخريجين والتدريب الصناعي، وخطوات التقديم، من المصادر الرسمية.',
      intro: 'الشركة السعودية للكهرباء من أكبر شركات المرافق في المنطقة، و«وظائف شركة الكهرباء» من عبارات البحث الدائمة. للشركة صفحة توظيف رسمية وبوابة وظائف مستقلة، وهذا الدليل يشرح الطريق الصحيح.',
      sections: [
        { h: 'بوابة الوظائف الرسمية', p: ['تنشر الشركة شواغرها على صفحة التوظيف في موقعها الرسمي وعلى بوابة الوظائف المرتبطة بها: وظائف هندسية وفنية وإدارية في مختلف مناطق المملكة، وتتوفر البوابة بواجهة عربية.'] },
        { h: 'برامج الخريجين والتدريب', p: ['تعلن الشركة برامج مخصصة للخريجين الجدد وبرامج تدريب صناعي للطلاب في مواعيد محددة. لكل برنامج شروط قبول ونافذة تقديم تُنشر على البوابة، وهي بوابة شائعة لدخول الشركة.'] },
        { h: 'خطوات التقديم', p: ['التقديم إلكتروني عبر البوابة:'], ul: ['افتح بوابة وظائف الشركة من المصادر أدناه.', 'ابحث بالتخصص أو المنطقة.', 'اقرأ الوصف والشروط كاملة.', 'أنشئ حسابًا وأرفق سيرتك والمستندات.', 'تابع حالة طلبك عبر البوابة.'] },
        { h: 'تنبيه مهم', p: ['التوظيف في الشركة مجاني وعبر بوابتها الرسمية فقط. لا تتعامل مع أي جهة تطلب رسومًا باسم الشركة.'] },
      ],
    },
    en: {
      title: 'Saudi Electricity Company jobs: the official careers portal',
      desc: 'A guide to Saudi Electricity Company jobs: the official jobs portal, graduate and industrial training programs, and application steps. From official sources.',
      intro: 'Saudi Electricity Company is one of the largest utilities in the region, and electricity company jobs are a constant search. The company has an official careers page and a dedicated jobs portal; this guide shows the right path.',
      sections: [
        { h: 'The official jobs portal', p: ['The company posts its vacancies on the careers page of its official site and the linked jobs portal: engineering, technical and administrative roles across the Kingdom, with an Arabic interface available.'] },
        { h: 'Graduate and training programs', p: ['The company announces programs for fresh graduates and industrial training for students at set times. Each program has its conditions and application window on the portal, and these are a common entry route.'] },
        { h: 'How to apply', p: ['Applications are electronic through the portal:'], ul: ['Open the company jobs portal from the sources below.', 'Search by specialty or region.', 'Read the full description and conditions.', 'Create an account and attach your CV and documents.', 'Track your application status in the portal.'] },
        { h: 'Important warning', p: ['Hiring at the company is free and only through its official portal. Do not deal with anyone charging fees in the company name.'] },
      ],
    },
  },
  {
    slug: 'noon-careers',
    cat: 'other',
    country: 'saudi',
    sources: [NOON],
    ar: {
      title: 'وظائف نون: بوابة التوظيف الرسمية لشركة noon وطريقة التقديم',
      desc: 'دليل وظائف نون: بوابة joinnoon الرسمية، أنواع الوظائف في التقنية والعمليات والمستودعات، وخطوات التقديم، من المصدر الرسمي.',
      intro: 'نون من أكبر منصات التجارة الإلكترونية في المنطقة، و«وظائف نون» من عبارات البحث الشائعة في السعودية والإمارات. للشركة بوابة توظيف رسمية باسم joinnoon، وهذا الدليل يشرح كيف تقدم من خلالها.',
      sections: [
        { h: 'بوابة joinnoon الرسمية', p: ['تنشر نون شواغرها على بوابتها الرسمية joinnoon: وظائف تقنية وتجارية وتسويقية إضافة إلى وظائف العمليات والمستودعات والتوصيل في دول عملها. البوابة تعرض المتاح حاليًا وتتيح التقديم المباشر.'] },
        { h: 'خطوات التقديم', p: ['التقديم إلكتروني عبر البوابة:'], ul: ['افتح بوابة joinnoon من المصادر أدناه.', 'صفِّ الوظائف حسب الدولة أو القسم.', 'اقرأ الوصف والمتطلبات بتمعن.', 'أكمل نموذج التقديم وأرفق سيرتك.', 'تابع بريدك لأي تحديث من فريق التوظيف.'] },
        { h: 'نصائح', p: ['وظائف الشركات التقنية تُقيّم سيرتك بسرعة، فاجعلها مختصرة ومرتبة بالإنجليزية وأبرز فيها إنجازات قابلة للقياس. لوظائف المستودعات والتوصيل اقرأ شروط العمل الميداني وساعات الدوام في نص الإعلان.'] },
        { h: 'تنبيه مهم', p: ['نون لا تطلب رسومًا مقابل التوظيف. أي إعلان يطلب مبلغًا أو بيانات بنكية باسم الشركة فهو احتيال، والقناة الوحيدة هي البوابة الرسمية.'] },
      ],
    },
    en: {
      title: 'noon jobs: the official joinnoon portal, how to apply',
      desc: 'A guide to noon jobs: the official joinnoon portal, types of roles in technology, operations and warehouses, and application steps. From the official source.',
      intro: 'noon is one of the largest e-commerce platforms in the region, and noon jobs are a common search in Saudi Arabia and the UAE. The company runs an official careers portal called joinnoon; this guide explains how to apply through it.',
      sections: [
        { h: 'The official joinnoon portal', p: ['noon publishes its vacancies on its official joinnoon portal: technology, commercial and marketing roles plus operations, warehouse and delivery jobs across its countries. The portal shows current openings with direct application.'] },
        { h: 'How to apply', p: ['Applications are electronic through the portal:'], ul: ['Open the joinnoon portal from the sources below.', 'Filter jobs by country or department.', 'Read the description and requirements carefully.', 'Complete the application form and attach your CV.', 'Watch your email for updates from the hiring team.'] },
        { h: 'Tips', p: ['Tech companies scan CVs quickly, so keep yours short, well-ordered, in English, with measurable achievements. For warehouse and delivery roles, read the field-work conditions and shift hours in the ad text.'] },
        { h: 'Important warning', p: ['noon charges no hiring fees. Any ad asking for money or banking data in the company name is a scam; the only channel is the official portal.'] },
      ],
    },
  },
  {
    slug: 'saudi-qiwa-contract-transfer-guide',
    cat: 'admin',
    country: 'saudi',
    sources: [QIWA, KSA_TRANSFER, KSA_EOS, HRSD_CONTRACT_INIT],
    ar: {
      title: 'دليل منصة قوى في السعودية 2026: توثيق العقود ونقل الكفالة والخدمات',
      desc: 'شرح شامل لمنصة قوى السعودية: كيف توثق عقد عملك الإلكتروني، شروط نقل الخدمات (الكفالة) بموافقة أو بدون موافقة صاحب العمل، وفترة الإشعار النظامية من المصادر الرسمية.',
      intro: 'منصة «قوى» هي البوابة الرقمية الرسمية لوزارة الموارد البشرية والتنمية الاجتماعية لإدارة عقود العمل ونقل الخدمات في القطاع الخاص السعودي. فهم آليتها يحفظ حقوقك الوظيفية والمالية بالكامل.',
      sections: [
        { h: 'أولاً: توثيق عقد العمل الإلكتروني عبر قوى', p: ['يُلزم النظام أصحاب العمل في القطاع الخاص برفع وتوثيق عقود الموظفين السعوديين والمقيمين إلكترونيًا عبر منصة قوى. لا يصبح العقد ساريًا إلا بعد مراجعته والموافقة عليه من حساب الموظف في قوى أفراد.'], ul: ['راجع مسمى الوظيفة، والراتب الأساسي، وبدل السكن والنقل، ومدة العقد وفترة التجربة قبل الضغط على «موافقة».', 'يمكنك طلب تعديل أي بند غير مطابق للعرض الوظيفي قبل التوثيق.', 'احتفظ بنسخة PDF من العقد الموثّق؛ فهي المرجع المعتمد أمام المحاكم العمالية وعند حساب مكافأة نهاية الخدمة.'] },
        { h: 'ثانيًا: شروط نقل الخدمات (نقل الكفالة) عبر قوى', p: ['أعادت مبادرة تحسين العلاقة التعاقدية تنظيم انتقال الموظف الوافد بين المنشآت عبر قوى وفق ضوابط واضحة:'], ul: ['الانتقال بعد إتمام السنة الأولى: يحق للعامل نقل خدماته لمنشأة جديدة بعد إشعار صاحب العمل الحالي إلكترونيًا وفق فترة الإشعار المنصوص عليها في العقد الموثّق.', 'حالات الانتقال دون موافقة صاحب العمل الحالي: عند عدم وجود عقد عمل موثّق خلال ثلاثة أشهر من دخول العامل المملكة، أو تأخر صرف الراتب لثلاثة أشهر متتالية، أو انتهاء رخصة العمل أو الإقامة دون تجديد، أو وقوع المنشأة في النطاق الأحمر.', 'بلاغ انقطاع العامل عن العمل ليس سببًا للانتقال بل يمنع الاستفادة من خدمة التنقل الوظيفي: ينصّ دليل المستخدم لمبادرة تحسين العلاقة التعاقدية الصادر عن وزارة الموارد البشرية والتنمية الاجتماعية على أن العامل الذي عليه بلاغ انقطاع عن العمل لا يمكنه الاستفادة من خدمة التنقل الوظيفي. وبعد أن يقدّم صاحب العمل طلب إنهاء العلاقة التعاقدية بسبب الانقطاع تصبح حالة العامل «منقطع عن العمل» ويحق له خلال 60 يومًا الانتقال إلى صاحب عمل آخر أو الخروج النهائي، وبعد مضي المدة تصبح حالته «متغيب عن العمل».'] },
        { h: 'ثالثًا: خطوات قبول طلب نقل الخدمة في قوى أفراد', p: ['عندما يرسل صاحب العمل الجديد عرضًا وظيفيًا وطلب نقل خدمة، اتبع الخطوات التالية:'], ul: ['سجّل الدخول إلى حسابك الشخصي في «قوى أفراد».', 'افتح قسم «الخدمات» ثم «النقل الوظيفي».', 'راجع العرض الوظيفي الجديد وتفاصيل الراتب ومدة فترة الإشعار بدقة.', 'اضغط «موافقة» لبدء سريان فترة الإشعار تلقائيًا حتى انتقال الكفالة للمنشأة الجديدة.'] },
        { h: 'رابعًا: حقوقك المالية عند الانتقال', p: ['انتقالك النظامي لا يُسقط حقوقك في رصيد الإجازات المتبقي أو مكافأة نهاية الخدمة وفق المادتين 84 و85 من نظام العمل السعودي. تأكد من تصفية مستحقاتك وتوثيق المخالصة، واستخدم حاسبة مكافأة نهاية الخدمة السعودية على موقع تجاه للتحقق من المبلغ المستحق.'] },
      ],
    },
    en: {
      title: 'Saudi Qiwa Platform Guide 2026: Contract Attestation & Sponsorship Transfer',
      desc: 'Official overview of Saudi Arabia Qiwa platform: electronic work contract authentication, expatriate job mobility (transfer) rules, notice periods, and end-of-service rights.',
      intro: 'Qiwa is the official digital platform of Saudi Arabia’s Ministry of Human Resources and Social Development (HRSD) for managing private-sector contracts and job transfers. Knowing how it works protects your career and financial rights.',
      sections: [
        { h: '1. Electronic work contract authentication', p: ['Private-sector employers must upload and authenticate contracts for both Saudi and expatriate employees on Qiwa. Always review your job title, basic salary, allowances, probation period, and notice period in Qiwa Individuals before approving.'] },
        { h: '2. Expatriate service transfer (job mobility) rules', p: ['Under Saudi Arabia’s Labor Reform Initiative, expatriate workers can transfer to a new employer through Qiwa:'], ul: ['Standard transfer: eligible after completing the first year of a documented contract by serving the agreed electronic notice period.', 'Immediate transfer without current employer approval: applies when no documented contract exists, salaries are unpaid for 3 consecutive months, iqama/work permit has expired, or the employer falls into the Red Nitaqat zone.'] },
        { h: '3. Accepting a transfer request on Qiwa', p: ['When your new employer submits a job offer and transfer request, sign in to Qiwa Individuals, open Job Mobility, verify the new contract terms, and approve to initiate the notice period automatically.'] },
        { h: '4. Protecting your end-of-service award', p: ['Transferring legally preserves your accrued annual leave and End of Service Benefit under Articles 84 and 85 of the Saudi Labor Law. Calculate your expected payout before signing any final settlement.'] },
      ],
    },
  },
  {
    slug: 'uae-golden-green-visa-professionals',
    cat: 'admin',
    country: 'uae',
    sources: [UAE_GOLDEN, UAE_GREEN, UAE_PERMITS],
    ar: {
      title: 'الإقامة الذهبية والإقامة الخضراء في الإمارات 2026: الشروط والرواتب للموظفين والعمل الحر',
      desc: 'مقارنة رسمية بين الإقامة الذهبية (10 سنوات) والإقامة الخضراء (5 سنوات) في الإمارات للموظفين المهرة وأصحاب العمل الحر: حد الراتب، المؤهل، والمزايا من بوابة حكومة الإمارات.',
      intro: 'توفر دولة الإمارات مسارات إقامة طويلة الأمد بدون كفيل للمتخصصين والمهارات العليا والعمل الحر. هذا الدليل يوضح الفروقات العملية وشروط الأهلية بين الإقامة الذهبية والإقامة الخضراء وفق البوابة الرسمية لحكومة الإمارات.',
      sections: [
        { h: 'أولاً: الإقامة الذهبية للمتخصصين وأصحاب المهارات (10 سنوات)', p: ['تُمنح الإقامة الذهبية لمدة 10 سنوات قابلة للتجديد دون الحاجة لكفيل أو ضامن داخل الدولة. وتشمل فئة «المتخصصين» مجالات الطب، الهندسة، تقنية المعلومات، العلوم، الإدارة التنفيذية، والتعليم وفق شروط محددة:'], ul: ['وجود عقد عمل ساري المفعول في دولة الإمارات.', 'أن تكون المهنة مصنّفة ضمن المستوى المهني الأول أو الثاني حسب تصنيف وزارة الموارد البشرية والتوطين.', 'الحد الأدنى للمؤهل العلمي شهادة بكالوريوس أو ما يعادلها.', 'ألا يقل الراتب الشهري عن 30,000 درهم إماراتي (وفق الضوابط المعلنة من الجهات الاتحادية والمحلية).'] },
        { h: 'ثانيًا: الإقامة الخضراء للعمالة الماهرة والعمل الحر (5 سنوات)', p: ['تُعد الإقامة الخضراء خيارًا مرنًا لمدة 5 سنوات قابلة للتجديد دون كفيل من جهة العمل، وتنقسم إلى مسارين رئيسيين:'], ul: ['مسار العامل الماهر: عقد عمل سارٍ، مستوى مهني أول أو ثانٍ أو ثالث، شهادة بكالوريوس على الأقل، وراتب شهري لا يقل عن 15,000 درهم إماراتي.', 'مسار العمل الحر (Freelance): تصريح عمل حر من وزارة الموارد البشرية، شهادة بكالوريوس أو دبلوم تخصصي، وإثبات دخل سنوي من العمل الحر لا يقل عن 360,000 درهم خلال العامين السابقين (أو إثبات الملاءة المالية طوال فترة الإقامة).'] },
        { h: 'ثالثًا: أبرز مزايا الإقامتين مقارنة بإقامة العمل التقليدية', p: ['كلا النظامين يمنحان استقرارًا كبيرًا للموظف وعائلته:'], ul: ['فترة سماح مرنة تصل إلى 6 أشهر بعد انتهاء الإقامة أو إلغائها لتجديد الوضع أو مغادرة الدولة.', 'إمكانية استقدام أفراد الأسرة (الزوجة والأبناء الذكور حتى 25 عامًا والبنات غير المتزوجات دون قيود عمرية).', 'عدم إلغاء الإقامة الذهبية بالبقاء خارج دولة الإمارات لأكثر من 6 أشهر.'] },
        { h: 'رابعًا: كيف تتحقق من أهليتك وتقدم رسميًا؟', p: ['يتم التقديم حصريًا عبر القنوات الحكومية الرسمية: الهيئة الاتحادية للهوية والجنسية (ICP) أو الإدارة العامة للإقامة وشؤون الأجانب بدبي (GDRFA). تجنّب أي وسيط غير مرخص يعدك بإقامة دون استيفاء الشروط النظامية.'] },
      ],
    },
    en: {
      title: 'UAE Golden Visa vs Green Visa 2026: Salary & Eligibility for Skilled Professionals',
      desc: 'Official comparison of UAE 10-year Golden Visa and 5-year Green Visa for skilled employees and freelancers: salary thresholds, degree rules, and family sponsorship.',
      intro: 'The UAE offers long-term, self-sponsored residency options for skilled professionals and freelancers. Here is a clear breakdown of the Golden Visa and Green Visa based on official UAE Government guidelines.',
      sections: [
        { h: '1. UAE 10-Year Golden Visa for Skilled Professionals', p: ['Granted for 10 years (renewable) without an employer sponsor. Eligible specialists in medicine, engineering, IT, science, and executive roles generally need:'], ul: ['A valid UAE employment contract.', 'An occupation classified in MoHRE Skill Level 1 or 2.', 'A minimum Bachelor’s degree or equivalent.', 'A monthly salary of at least AED 30,000 (subject to federal/emirate verification rules).'] },
        { h: '2. UAE 5-Year Green Visa (Skilled Employees & Freelancers)', p: ['A 5-year self-sponsored residency with two main tracks:'], ul: ['Skilled employee track: valid employment contract, MoHRE Skill Level 1, 2, or 3, Bachelor’s degree or equivalent, and minimum monthly salary of AED 15,000.', 'Freelancer / self-employment track: MoHRE freelance permit, Bachelor’s degree or specialized diploma, and proof of annual self-employment income of at least AED 360,000 for the previous two years (or proof of financial solvency).'] },
        { h: '3. Key advantages over standard work visas', p: ['Both visas provide up to 6 months grace period upon expiry or cancellation, easier family sponsorship (sons up to age 25, unmarried daughters of any age), and — for Golden Visa holders — no 6-month outside-UAE stay restriction.'] },
        { h: '4. Official application channels', p: ['Apply only through official UAE portals: ICP (Federal Authority for Identity, Citizenship, Customs & Port Security) or GDRFA Dubai. Never pay unauthorized agents promising exemptions from published requirements.'] },
      ],
    },
  },
  {
    slug: 'ats-cv-keywords-gulf-jobs',
    cat: 'admin',
    sources: [NCS_CV, NCS_STAR],
    ar: {
      title: 'دليل تجاوز أنظمة فرز السير الذاتية (ATS) في شركات الخليج الكبرى 2026',
      desc: 'كيف تجعل سيرتك الذاتية تجتاز أنظمة ATS في أرامكو ونيوم وطيران الإمارات وكريم ونون: قواعد التنسيق، استخراج الكلمات المفتاحية، وأداة الفحص المجانية.',
      intro: 'تعتمد معظم الشركات الكبرى والبنوك وشركات التقنية في السعودية والإمارات وقطر على أنظمة تتبع المتقدمين (ATS) لفرز مئات السير الذاتية آليًا قبل أن يراها مسؤول التوظيف. تنسيق بسيط خاطئ قد يُقصي مرشحًا مؤهلًا تمامًا.',
      sections: [
        { h: 'أولاً: كيف يقرأ نظام ATS سيرتك الذاتية؟', p: ['يحوّل نظام ATS ملف السيرة إلى نص خام ثم يبحث عن المسميات الوظيفية والمهارات التقنية والشهادات وسنوات الخبرة المطلوبة في الإعلان. كلما زادت نسبة تطابق الكلمات المفتاحية في سيرتك مع متطلبات الإعلان، ارتفع ترتيبك في قائمة المرشحين.'] },
        { h: 'ثانيًا: 6 أخطاء تنسيق ترفض سيرتك آليًا', ul: ['استخدام قوالب ذات عمودين أو جداول معقدة أو رسوم بيانية لنسب المهارات (مثل أشرطة النجوم والنسب).', 'حفظ السيرة كصورة مسحوبة بالسكانر بدل ملف PDF نصي أو DOCX.', 'وضع رقم الهاتف والبريد الإلكتروني داخل الترويسة العلوية (Header) أو التذييل (Footer) التي قد يتجاهلها النظام.', 'استخدام عناوين أقسام مبتكرة غير قياسية بدل العناوين الواضحة: Summary، Experience، Education، Skills.', 'إرسال نفس السيرة العامة لكل وظيفة دون تعديل الكلمات المفتاحية.', 'حشو الكلمات المفتاحية بشكل غير حقيقي؛ فالمسؤول البشري يراجع السيرة بعد الفرز الآلي.'] },
        { h: 'ثالثًا: كيف تستخرج الكلمات المفتاحية الصحيحة من الإعلان؟', p: ['اقرأ قسم «Requirements» و«Qualifications» في الإعلان وحدّد 3 أنواع من المصطلحات: المسمى الوظيفي الدقيق، الأدوات والتقنيات (مثل SAP أو SQL أو IFRS أو PMP)، والمهارات العملية (مثل Budgeting أو Stakeholder Management). أدرج ما تتقنه منها فعليًا داخل نقاط إنجازاتك باستخدام أسلوب STAR بالأرقام.'] },
        { h: 'رابعًا: افحص سيرتك مجانًا قبل التقديم', p: ['قبل إرسال أي طلب وظيفي، الصق نص سيرتك الذاتية ونص إعلان الوظيفة في أداة «فاحص توافق السيرة الذاتية مع ATS» المجانية على موقعنا لمعرفة نسبة التطابق والكلمات الناقصة فورًا، أو أنشئ نسخة نظيفة بعمود واحد عبر منشئ السيرة الذاتية المجاني.'] },
      ],
    },
    en: {
      title: 'How to Pass ATS Screening in Major Gulf Companies (2026 Resume Guide)',
      desc: 'Practical guide to beating Applicant Tracking Systems (ATS) used by Saudi, UAE, and Qatari employers: clean single-column layout, keyword matching, and free ATS check.',
      intro: 'Major Gulf enterprises, banks, and tech companies use Applicant Tracking Systems (ATS) to filter hundreds of resumes per role before a recruiter ever reads them. Poor formatting or missing keywords can filter out qualified candidates automatically.',
      sections: [
        { h: '1. How ATS software evaluates your resume', p: ['An ATS parses your PDF or DOCX into plain text, extracts job titles, skills, certifications, and dates, and ranks candidates by relevance to the job description.'] },
        { h: '2. Formatting mistakes that break ATS parsing', ul: ['Multi-column layouts, text boxes, skill-bar graphics, or heavy tables.', 'Image-only PDFs where text cannot be highlighted or copied.', 'Placing phone/email inside Word headers or footers.', 'Using vague section titles instead of standard Experience, Education, Skills, and Certifications headings.'] },
        { h: '3. Matching keywords honestly with measurable results', p: ['Mirror the exact role title and hard skills mentioned in the job ad (e.g., IFRS, Python, Power BI, PMP, SAP) whenever you genuinely have that experience, and back each bullet with numbers using the STAR method.'] },
        { h: '4. Test your CV before submitting', p: ['Use our free ATS Resume Compatibility Checker to compare your resume text directly against any job ad and spot missing keywords in seconds.'] },
      ],
    },
  },
  {
    slug: 'remote-jobs-gulf-arab-professionals',
    cat: 'tech',
    sources: [NCS_CV, COS_NEG],
    ar: {
      title: 'دليل الوظائف عن بُعد (Remote) بدخل مرتفع في الخليج والعالم العربي 2026',
      desc: 'أكثر التخصصات المطلوبة للعمل عن بُعد من المنزل للشركات الخليجية والعالمية، كيف تثبت جاهزيتك للعمل عن بعد في السيرة الذاتية، وكيف تقارن عروض الرواتب.',
      intro: 'لم يعد العمل عن بُعد مقتصرًا على البرمجة؛ إذ توسعت شركات التقنية والتجارة الإلكترونية والخدمات المالية في الخليج وأوروبا وأمريكا في توظيف كفاءات عربية عن بُعد برواتب تنافسية ومواعيد مرنة.',
      sections: [
        { h: 'أولاً: أكثر مجالات العمل عن بُعد طلبًا في 2026', ul: ['هندسة البرمجيات وتطوير الويب والتطبيقات (Frontend / Backend / DevOps / QA).', 'تحليل البيانات والذكاء الاصطناعي وذكاء الأعمال (SQL / Python / Power BI).', 'التسويق الرقمي وتحسين محركات البحث (SEO) وإدارة الحملات الإعلانية والمحتوى.', 'تصميم واجهات وتجربة المستخدم (UI/UX) وإدارة المنتجات الرقمية (Product Management).', 'دعم العملاء ثنائي اللغة (عربي/إنجليزي) والمبيعات التقنية والمحاسبة السحابية.'] },
        { h: 'ثانيًا: ما الذي تبحث عنه الشركات في موظف العمل عن بُعد؟', p: ['المهارة التقنية وحدها لا تكفي للعمل عن بُعد؛ تركز فرق التوظيف على الاستقلالية والانضباط والتواصل الكتابي الواضح:'], ul: ['إتقان أدوات العمل التعاوني (Slack، Notion، Jira، GitHub، Zoom).', 'القدرة على توثيق العمل كتابيًا بوضوح باللغة الإنجليزية (والعربية في الأسواق الإقليمية).', 'وجود معرض أعمال حي (Portfolio أو GitHub أو دراسات حالة موثقة بالأرقام) يثبت إنتاجيتك دون إشراف مباشر.'] },
        { h: 'ثالثًا: التمييز بين «عن بُعد عالميًا» و«عن بُعد داخل دولة محددة»', p: ['انتبه في نص الإعلان لعبارة «Remote — Worldwide / EMEA» مقابل «Remote — US/UK only» أو «Remote inside KSA/UAE»؛ لأن بعض الشركات تشترط الإقامة الضريبية في منطقة زمنية أو دولة معينة. يمكنك تصفح قسم الوظائف عن بُعد المحدّث يوميًا على موقعنا والذي يجمع الفرص المفتوحة للمنطقة والعالم.'] },
        { h: 'رابعًا: تقييم عرض العمل عن بُعد ومقارنة الراتب', p: ['عند استلام عرض عمل عن بُعد (بدوام كامل أو عقد مقاول مستقل)، قارن الراتب السنوي والشهري بدقة، وتأكد من طريقة التحويل البنكي، والإجازات المدفوعة، والتأمين الطبي، ورسوم التحويل بين العملات.'] },
      ],
    },
    en: {
      title: 'High-Paying Remote Jobs Guide for Gulf & Arab Professionals (2026)',
      desc: 'Top remote career tracks open to MENA and GCC talent, how to stand out in remote applications, and how to evaluate international vs regional remote offers.',
      intro: 'Remote hiring across the Gulf, EMEA, and global tech companies has matured far beyond software engineering. Here is how Arab and GCC-based professionals can win high-paying remote roles.',
      sections: [
        { h: '1. Most in-demand remote tracks in 2026', ul: ['Software Engineering, QA, Cloud & DevOps.', 'Data Analytics, BI & AI Engineering.', 'Performance Marketing, SEO, Growth & Content Strategy.', 'UI/UX Design & Digital Product Management.', 'Bilingual Customer Success, Technical Sales & Cloud Accounting.'] },
        { h: '2. What remote hiring managers look for', p: ['Beyond technical proficiency, remote teams prioritize strong written communication, async collaboration (Slack, Notion, Linear, Jira), self-management, and a visible portfolio or measurable track record.'] },
        { h: '3. Checking timezone and location eligibility', p: ['Always verify whether a listing specifies Worldwide, EMEA/GMT+2–+4 overlap, or country-specific residency (e.g., Remote in UAE/KSA). Browse our daily updated Remote Jobs hub for verified global and regional openings.'] },
        { h: '4. Evaluating remote compensation packages', p: ['Compare full-time EOR contracts versus independent contractor agreements, factoring in annual leave, health coverage, currency conversion fees, and local residency requirements.'] },
      ],
    },
  },
  {
    slug: 'human-resources-complete-guide',
    cat: 'admin',
    country: 'saudi',
    sources: [
      HRSD_PLATFORMS,
      TAQAT,
      QIWA,
      { name: 'SHRM: Human Resources Body of Applied Skills and Knowledge', url: 'https://www.shrm.org/credentials/certification' },
      { name: 'CIPD: Profession Map for HR and People Professionals', url: 'https://www.cipd.org/en/the-people-profession/the-profession-map/' },
    ],
    ar: {
      title: 'دليل إدارة الموارد البشرية (HR): الأقسام، المهام، الرواتب والتخصص 2026',
      desc: 'دليل عملي شامل في إدارة الموارد البشرية (HR): الفرق بين HR وشؤون الموظفين، الأقسام الـ 6، المسميات والرواتب، تخصص الدبلوم والبكالوريوس، ومؤشرات KPIs ومصطلحات HR.',
      intro: 'تُعد «إدارة الموارد البشرية» (Human Resources — HR) العمود الفقري لأي شركة أو جهة حكومية حديثة في السعودية والخليج والعالم العربي، وتتصدر وظائفها قوائم الطلب بفضل سياسات التوطين والتحول الرقمي. يغطي هذا الدليل الشامل كل جوانب المجال من المفهوم والأقسام حتى التخصص والرواتب والنماذج العملية.',
      sections: [
        {
          h: '1) ما هي إدارة الموارد البشرية (HR) وما الفرق بينها وبين شؤون الموظفين؟',
          p: ['إدارة الموارد البشرية هي الإدارة المسؤولة عن استقطاب الكفاءات، وتطويرها، وتحفيزها، وقياس أدائها، ومواءمة خطط القوى العاملة مع الأهداف الاستراتيجية للمنشأة. أما «إدارة شؤون الموظفين» (Personnel / HR Operations) فهي جزء تشغيلي داخل الموارد البشرية يركز على الملفات اليومية: عقود العمل، الحضور والانصراف، الإجازات، مسير الرواتب، والتأمينات الاجتماعية.', 'وباختصار: شؤون الموظفين تدير الإجراءات النظامية والورقية والمنصات الحكومية (مثل قوى ومدد والتأمينات ومقيم)، بينما تشمل إدارة الموارد البشرية الاستراتيجية التخطيط، الاستقطاب، التدريب، التطوير التنظيمي (OD)، وبناء ثقافة العمل.'],
        },
        {
          h: '2) أقسام إدارة الموارد البشرية الرئيسية ومهام كل قسم',
          p: ['في الشركات المتوسطة والكبيرة تنقسم إدارة الموارد البشرية إلى 6 أقسام متكاملة:'],
          ul: [
            'قسم الاستقطاب والتوظيف (Talent Acquisition & Recruitment): تحليل الاحتياج الوظيفي، صياغة الإعلانات، فرز السير الذاتية، إجراء المقابلات، وإصدار العروض الوظيفية.',
            'قسم عمليات الموارد البشرية وشؤون الموظفين (HR Operations): توثيق العقود في قوى، إدارة ملفات الموظفين، متابعة الحضور والانصراف، الإجازات، نقل الكفالة، وإنهاء الخدمة.',
            'قسم الرواتب والتعويضات والمزايا (Compensation & Benefits — C&B): إعداد مسير الرواتب الشهري (Payroll)، هيكلة السلالم الوظيفية، البدلات، المكافآت، التأمين الطبي، والالتزام بحماية الأجور (مدد).',
            'قسم التدريب والتطوير (Learning & Development — L&D): تحديد الفجوات المهارية، تصميم خطط التدريب، وبرامج تهيئة الموظفين الجدد (Onboarding).',
            'قسم التطوير التنظيمي وإدارة الأداء (OD & Performance Management): تصميم الهياكل التنظيمية، كتابة الأوصاف الوظيفية (Job Descriptions)، ووضع مؤشرات قياس الأداء (KPIs) وتقييم الأداء السنوي.',
            'قسم علاقات الموظفين والامتثال (Employee Relations): معالجة الشكاوى والتظلمات، تطبيق لائحة تنظيم العمل ونظام العمل السعودي أو الخليجي، وتعزيز الارتباط الوظيفي.',
          ],
        },
        {
          h: '3) المسميات الوظيفية والمهام اليومية (من منسق إلى مدير HR)',
          p: ['يتدرج المسار الوظيفي في مجال الموارد البشرية عبر مسميات واضحة:'],
          ul: [
            'منسق / مساعد موارد بشرية (HR Coordinator): حفظ ملفات الموظفين، جدولة المقابلات، إعداد خطابات التعريف بالراتب، ومتابعة طلبات الإجازات.',
            'أخصائي عمليات موارد بشرية (HR Operations Specialist): إدارة منصات قوى ومدد والتأمينات الاجتماعية (GOSI) وأبشر أعمال، وتحديث بيانات الموظفين والالتزام بنطاقات التوطين.',
            'أخصائي توظيف (Recruitment Specialist): البحث عن المرشحين عبر لينكدإن وطاقات وبوابات التوظيف، وإدارة رحلة المرشح حتى المباشرة.',
            'شريك أعمال موارد بشرية (HRBP — HR Business Partner): حلقة الوصل بين الإدارة العليا وإدارة الموارد البشرية لترجمة أهداف الأعمال إلى خطط قوى عاملة.',
            'مدير الموارد البشرية (HR Manager / HR Director): وضع الاستراتيجية السنوية للموارد البشرية، إقرار الميزانيات والسياسات، قيادة فرق الـ HR، وضمان الامتثال القانوني.',
          ],
        },
        {
          h: '4) تخصص الموارد البشرية (دبلوم، بكالوريوس، ماجستير) ومستقبله',
          p: ['يُدرَّس تخصص إدارة الموارد البشرية في الجامعات السعودية والخليجية (مثل جامعة الملك سعود وجامعة الملك عبدالعزيز والجامعة السعودية الإلكترونية) والمؤسسة العامة للتدريب التقني والمهني ضمن 3 مسارات:', 'الدبلوم (سنتان) يؤهل لوظائف منسق وأخصائي عمليات وشؤون موظفين؛ والبكالوريوس (4 سنوات) يفتح الباب لمسارات التوظيف والتعويضات والتطوير التنظيمي؛ والماجستير التنفيذي (MBA / MSc HR) يسرّع الوصول لمناصب مدير الموارد البشرية والمستشارين.'],
          ul: [
            'أبرز مواد التخصص: مبادئ إدارة الموارد البشرية، تخطيط القوى العاملة، نظام العمل والتأمينات، إدارة الأداء والتعويضات، السلوك التنظيمي، ونظم معلومات الموارد البشرية (HRIS).',
            'مستقبل التخصص: مرتفع الطلب جدًا في السعودية والخليج بفضل قرارات توطين مهن الموارد البشرية وتوسع الشركات والمشاريع الكبرى.',
          ],
        },
        {
          h: '5) متوسط رواتب الموارد البشرية ومؤشرات الأداء (KPIs) والنماذج الأساسية',
          p: ['تتفاوت رواتب الموارد البشرية حسب الخبرة وحجم المنشأة والمدينة، وتتراوح تقريبًا في السوق السعودي بين 5,500–8,000 ريال لمنسق/أخصائي مبتدئ، و9,000–16,000 ريال لأخصائي أول أو شريك أعمال (HRBP)، وتصل إلى 20,000–45,000+ ريال لمديري الموارد البشرية في الشركات الكبرى.'],
          ul: [
            'أهم مؤشرات قياس الأداء (HR KPIs): معدل دوران الموظفين (Turnover Rate)، متوسط زمن التوظيف (Time to Hire)، تكلفة التوظيف (Cost per Hire)، نسبة الالتزام بالتوطين، ومعدل الرضا والارتباط الوظيفي.',
            'أهم النماذج التي يحتاجها كل موظف HR: نموذج طلب توظيف، نموذج الوصف الوظيفي، نموذج تقييم المقابلة، نموذج مباشرة عمل، نموذج تقييم الأداء، نموذج طلب إجازة، نموذج خطاب تعريف بالراتب، ونموذج مخالصة نهاية الخدمة.',
          ],
        },
        {
          h: '6) قاموس سريع لأهم مصطلحات الموارد البشرية بالإنجليزي',
          ul: [
            'Onboarding: تهيئة الموظف الجديد ودمجه في بيئة العمل.',
            'Payroll: مسير الرواتب والاستقطاعات الشهرية.',
            'Turnover Rate: معدل الدوران الوظيفي (نسبة من يغادرون الشركة سنويًا).',
            'OD (Organizational Development): التطوير التنظيمي والهيكلة.',
            'KPIs (Key Performance Indicators): مؤشرات قياس الأداء الرئيسية.',
            'ATS (Applicant Tracking System): نظام تتبع وفرز السير الذاتية للمتقدمين.',
            'EOSB (End of Service Benefit): مكافأة نهاية الخدمة.',
          ],
        },
      ],
    },
    en: {
      title: 'Complete Human Resources (HR) Guide: Functions, Departments, Roles, Salaries & KPIs',
      desc: 'A comprehensive guide to Human Resources (HR) in Saudi Arabia and the GCC: HR vs Personnel, core departments, job titles, degrees, salary ranges, essential templates, and English HR terminology.',
      intro: 'Human Resources (HR) is one of the fastest-growing career fields in Saudi Arabia and the GCC, driven by localization policies and digital workplace transformation. This guide covers HR foundations, departments, job descriptions, education tracks, salaries, and KPIs.',
      sections: [
        {
          h: "1. What is Human Resources (HR), and how is it different from personnel administration?",
          p: ["Human Resources is the function responsible for attracting talent, developing it, motivating it, measuring its performance, and aligning the workforce plan with the organisation’s strategy. Personnel administration (Personnel, or HR Operations) is one operational part inside HR: it runs the daily files, meaning employment contracts, attendance, leave, payroll, and social insurance.", "In short: personnel handles the statutory, paper and government-platform work (in Saudi Arabia that is Qiwa, Mudad, GOSI and Muqeem), while strategic HR covers planning, recruitment, training, organisational development (OD), and building the workplace culture."],
        },
        {
          h: "2. The main HR departments and what each one actually does",
          p: ["In a medium or large company, HR splits into six departments that depend on each other:"],
          ul: [
            "Talent Acquisition & Recruitment: analysing the workforce need, writing the job ad, screening CVs, running interviews, and issuing offers.",
            "HR Operations: authenticating contracts on Qiwa, keeping employee files, tracking attendance and leave, handling sponsorship transfers, and running offboarding.",
            "Compensation & Benefits (C&B): preparing the monthly payroll, structuring salary grades, allowances and bonuses, managing medical insurance, and complying with wage protection through Mudad.",
            "Learning & Development (L&D): identifying skills gaps, designing training plans, and running onboarding programmes for new joiners.",
            "Organisational Development & Performance Management: designing the org structure, writing job descriptions, setting KPIs, and running the annual appraisal.",
            "Employee Relations & Compliance: handling grievances and the disciplinary process, and keeping the company inside the labour law.",
          ],
        },
        {
          h: "3. The job titles and the daily work, from coordinator to HR manager",
          p: ["The HR career runs through clear titles, and knowing what each one does tells you which to apply for:"],
          ul: [
            "HR Coordinator: keeping employee files, scheduling interviews, issuing salary certificates, and following up leave requests.",
            "HR Operations Specialist: running Qiwa, Mudad, GOSI and Absher Business, keeping employee data current, and holding the company inside its Saudization band.",
            "Recruitment Specialist: sourcing candidates on LinkedIn, Taqat and job boards, and managing the candidate journey through to the first day.",
            "HR Business Partner (HRBP): the link between senior management and HR, translating business goals into workforce plans.",
            "HR Manager / HR Director: setting the annual HR strategy, approving budgets and policies, leading the HR team, and owning legal compliance.",
          ],
        },
        {
          h: "4. Studying HR (diploma, bachelor’s, master’s) and where the field is going",
          p: ["HR is taught at Saudi and Gulf universities and at the Technical and Vocational Training Corporation, in three tracks. A two-year diploma qualifies you for coordinator and operations roles; a four-year bachelor’s opens recruitment, compensation, and organisational development; an executive master’s (MBA or MSc HR) speeds the route to HR manager and consultant positions."],
          ul: [
            "Core subjects: HR principles, workforce planning, labour law and social insurance, performance and compensation management, organisational behaviour, and HR information systems (HRIS).",
            "The field’s prospects: demand is very high in Saudi Arabia and the Gulf, driven by the Saudization of HR professions and by the expansion of large companies and projects.",
          ],
        },
        {
          h: "5. Typical HR salaries, the KPIs that matter, and the forms every HR desk needs",
          p: ["Salaries vary with experience, company size and city. In the Saudi market they run roughly SAR 5,500–8,000 for a coordinator or junior specialist, SAR 9,000–16,000 for a senior specialist or HR business partner, and SAR 20,000–45,000+ for HR managers in large companies."],
          ul: [
            "The KPIs that matter: turnover rate, time to hire, cost per hire, Saudization compliance, and employee engagement and satisfaction.",
            "The forms every HR desk needs: job requisition, job description, interview scorecard, joining report, performance appraisal, leave request, salary certificate, and end-of-service settlement.",
          ],
        },
        {
          h: "6. A quick glossary of the HR terms you will hear in interviews",
          p: ["These seven terms come up in almost every HR interview and on almost every HR job description. Learn them in English, because that is how they are written on the contract and in the systems you will use:"],
          ul: [
            "Onboarding: bringing a new employee into the role, the team, and the workplace.",
            "Payroll: the monthly salary run and its deductions.",
            "Turnover Rate: the share of employees who leave the company in a year.",
            "OD (Organizational Development): organisational design and restructuring.",
            "KPIs (Key Performance Indicators): the measures used to judge performance.",
            "ATS (Applicant Tracking System): the system that screens and ranks incoming CVs.",
            "EOSB (End of Service Benefit): the end-of-service award.",
          ],
        }
      ],
    },
  },
  {
    slug: 'best-hr-software-systems-gulf',
    cat: 'tech',
    country: 'saudi',
    sources: [
      QIWA,
      HRSD_PLATFORMS,
      { name: 'Mudad: Saudi Payroll & Wage Protection Platform', url: 'https://mudad.com.sa/' },
      { name: 'GOSI: General Organization for Social Insurance', url: 'https://www.gosi.gov.sa/' },
    ],
    ar: {
      title: 'أفضل برامج وأنظمة إدارة الموارد البشرية السحابية في السعودية والخليج 2026 (جسر، SAP، أوراكل، مينا)',
      desc: 'مقارنة شاملة لأفضل برنامج موارد بشرية وشؤون موظفين سحابي في السعودية والخليج: جسر (Jisr)، SAP SuccessFactors، Oracle Fusion HCM، مينا آيتك (MenaITech)، اكتفاء، وحلول مجانية وExcel مع الربط مع قوى ومدد والتأمينات.',
      intro: 'اختيار «برنامج إدارة الموارد البشرية» (HRMS / HRIS) المناسب أصبح ضرورة لكل شركة في السعودية والإمارات والخليج لضبط مسير الرواتب، الحضور والانصراف، الخدمة الذاتية للموظفين، والامتثال التلقائي لمنصات قوى ومدد وحماية الأجور والتأمينات الاجتماعية.',
      sections: [
        {
          h: '1) لماذا تحتاج المنشآت إلى نظام موارد بشرية سحابي (Cloud HRIS)؟',
          p: ['إدارة شؤون الموظفين يدويًا عبر الجداول الورقية تُعرّض الشركات لأخطاء مكلفة في حساب العمل الإضافي، الغياب، التأمينات الاجتماعية، ومكافأة نهاية الخدمة. أنظمة الموارد البشرية السحابية الحديثة تجمع كل العمليات في منصة واحدة وتتيح تطبيق جوال للخدمة الذاتية للموظفين (Employee Self-Service) لرفع الإجازات وخطابات التعريف ومراجعة قسائم الرواتب فورًا.'],
        },
        {
          h: '2) مقارنة أفضل أنظمة وبرامج الموارد البشرية في السعودية والخليج',
          ul: [
            'نظام جسر للموارد البشرية (Jisr HR): من أشهر الأنظمة السحابية المصممة خصيصًا للسوق السعودي؛ يتميز بتوافق كامل مع نظام العمل السعودي، والربط المباشر مع منصة «مدد» لحماية الأجور ومنصة «مقيم» والتأمينات الاجتماعية (GOSI)، مع تطبيق حضور وانصراف بالبصمة والموقع الجغرافي.',
            'نظام SAP SuccessFactors: المعيار العالمي للشركات العملاقة والمجموعات متعددة الفروع في الخليج (مثل أرامكو وسابك والبنوك الكبرى)؛ يغطي التوظيف، إدارة الأداء، التخطيط الوظيفي، ومسير الرواتب المعقد بتكامل تام مع نظام SAP ERP.',
            'نظام أوراكل للموارد البشرية (Oracle Fusion Cloud HCM): منتشر بقوة في الوزارات والهيئات الحكومية والشركات الكبرى؛ يوفر تحليلات قوى عاملة متقدمة وخدمة ذاتية شاملة للموظفين والمديرين.',
            'نظام مينا آيتك (MenaITech / MenaHR): نظام عربي عريق واسع الانتشار في الأردن والسعودية والإمارات ومصر، يدعم قوانين العمل والضرائب في أكثر من دولة عربية مع وحدة متكاملة للرواتب والخدمة الذاتية (MenaME).',
            'برامج أخرى بارزة في المنطقة: ZenHR (زين إتش آر)، Bayzat (بيزات في الإمارات والسعودية مع مزايا التأمين الطبي)، ونظام «اكتفاء» و«توطين/موارد» للشركات الصغيرة والمتوسطة.',
          ],
        },
        {
          h: '3) ماذا عن برامج الموارد البشرية المجانية وقوالب Excel؟',
          p: ['إذا كانت منشأتك ناشئة وتضم أقل من 15 موظفًا، يمكنك البدء مؤقتًا بـ «قالب Excel للموارد البشرية والرواتب» أو خطط مجانية محدودة من أنظمة مفتوحة المصدر مثل OrangeHRM أو Odoo HR (تطبيق الموظفين الأساسي). لكن بمجرد تجاوز 20–30 موظفًا أو الحاجة للربط المباشر مع «مدد» و«التأمينات» وأجهزة البصمة، يصبح النظام السحابي المخصص أوفر وقتًا وأقل خطأً بكثير.'],
        },
        {
          h: '4) 7 معايير أساسية قبل شراء أي نظام موارد بشرية وشؤون موظفين',
          ul: [
            'التوافق التام مع نظام العمل المحلي (السعودي/الإماراتي/المصري) وحساب نهاية الخدمة والإجازات والعمل الإضافي تلقائيًا.',
            'الربط المباشر (API) مع منصة مدد لحماية الأجور (WPS) والتأمينات الاجتماعية (GOSI) ومنصة مقيم.',
            'وجود تطبيق جوال عربي وإنجليزي سهل للخدمة الذاتية للموظفين (ESS) وسلاسل الموافقات.',
            'تكامل مرن مع أجهزة البصمة أو تسجيل الحضور الجغرافي (GPS) للفرق الميدانية والعمل عن بعد.',
            'أمن المعلومات واستضافة البيانات وفق ضوابط الأمن السيبراني وحماية البيانات الشخصية.',
            'دعم فني محلي سريع باللغة العربية ووضوح تسعير الاشتراك (تكلفة الموظف شهريًا دون رسوم خفية).',
            'إمكانية تصدير تقارير مسير الرواتب والقيود المحاسبية إلى برامج المحاسبة (مثل قيود، دفترة، SAP، Oracle).',
          ],
        },
      ],
    },
    en: {
      title: 'Best Cloud HR & Payroll Software Systems in Saudi Arabia & GCC (2026 Comparison)',
      desc: 'Compare top HRMS platforms in Saudi Arabia and the GCC: Jisr HR, SAP SuccessFactors, Oracle Fusion HCM, MenaITech, ZenHR, Bayzat, and free/Excel options for SMEs.',
      intro: 'Selecting the right cloud HR and payroll system (HRIS/HRMS) is critical for GCC companies to automate attendance, WPS payroll compliance, employee self-service, and end-of-service calculations.',
      sections: [
        {
          h: '1. Why a Cloud HR System Matters for GCC Employers',
          p: ["Managing employee records on paper sheets and spreadsheets exposes a company to costly errors in overtime, absence, social insurance (GOSI) contributions, and end-of-service awards. A modern cloud HR platform brings every process into one system and adds a mobile employee self-service app, so staff submit leave, request letters, and check payslips without going through HR. The saving is not only time: it is the record showing each calculation followed the labour law in force, which is what an inspection asks for."],
        },
        {
          h: '2. Comparing the Leading HR Systems in Saudi Arabia and the Gulf',
          ul: [
            'Jisr HR: one of the best-known cloud systems built specifically for the Saudi market, with full compliance with Saudi Labour Law, direct integration with Mudad for wage protection, Muqeem, and GOSI, plus fingerprint and GPS attendance on mobile.',
            'SAP SuccessFactors: the global standard for very large employers and multi-branch groups in the Gulf, covering recruitment, performance management, career planning, and complex payroll with full integration into SAP ERP.',
            'Oracle Fusion Cloud HCM: strongly represented in ministries, government entities, and large enterprises, offering advanced workforce analytics and self-service for both employees and managers.',
            'MenaITech (MenaHR / MenaME): a long-established Arab HR suite used widely in Jordan, Saudi Arabia, the UAE, and Egypt, supporting labour and tax law in more than one Arab country with an integrated payroll and self-service module.',
            'Other notable regional options: ZenHR, Bayzat in the UAE and Saudi Arabia (which bundles medical insurance benefits), and Aktfaa and Towteen/Mawarid for small and medium businesses.',
          ],
        },
        {
          h: '3. Free HR Software & Excel Templates for Small Teams',
          p: ['A startup with fewer than 15 employees can start temporarily with a structured HR and payroll Excel template, or with the limited free tiers of open-source systems such as OrangeHRM or Odoo HR. Once headcount passes 20 to 30, or you need direct integration with Mudad, GOSI, and fingerprint devices, a dedicated cloud system saves far more time and produces far fewer errors than the spreadsheet.'],
        },
        {
          h: '4. Seven Criteria to Check Before Buying Any HR System',
          p: ["A demo can look convincing and still fail on the two things that matter: local compliance and payroll. Check these seven before you sign:"],
          ul: [
            "Full compliance with the local labour law (Saudi, UAE, or Egyptian), with automatic end-of-service, leave, and overtime calculations.",
            "Direct API integration with Mudad for wage protection (WPS), GOSI, and the Muqeem platform.",
            "An easy Arabic and English mobile app for employee self-service (ESS) and approval chains.",
            "Flexible integration with fingerprint devices or GPS attendance for field and remote teams.",
            "Information security and data hosting that meet the cybersecurity and personal-data protection requirements that apply to you.",
            "Fast local support in Arabic, and transparent subscription pricing: cost per employee per month, with no hidden fees.",
            "Payroll and journal-entry exports that reach your accounting software (Qoyod, Daftra, SAP, Oracle).",
          ],
        },
      ],
    },
  },
  {
    slug: 'hr-certifications-shrm-cipd-courses',
    cat: 'admin',
    country: 'saudi',
    sources: [
      TAQAT,
      { name: 'HADAF: Professional Certifications Support Program', url: 'https://www.hrdf.org.sa/' },
      { name: 'SHRM Certification Portal', url: 'https://www.shrm.org/credentials/certification' },
      { name: 'CIPD Qualifications (Levels 3, 5, 7)', url: 'https://www.cipd.org/en/learning/qualifications/' },
      { name: 'Doroob National E-Training Platform', url: 'https://doroob.sa/' },
    ],
    ar: {
      title: 'أفضل شهادات ودورات الموارد البشرية المعتمدة 2026: الفرق بين SHRM وCIPD ودورات هدف المجانية',
      desc: 'دليل شامل لأقوى شهادات ودورات إدارة الموارد البشرية: مقارنة تفصيلية بين شهادة SHRM (الأمريكية) وCIPD (البريطانية)، دعم صندوق هدف لاسترداد الرسوم، دبلوم HR، وأفضل دورات الموارد البشرية المجانية.',
      intro: 'تُعد الشهادات المهنية في الموارد البشرية أسرع وسيلة لمضاعفة فرص التوظيف وزيادة الراتب في السوق الخليجي. يوضح هذا الدليل الفرق الدقيق بين أقوى شهادتين عالميتين (SHRM وCIPD) وكيفية الاستفادة من دعم صندوق تنمية الموارد البشرية «هدف» ومنصة «دروب» المجانية.',
      sections: [
        {
          h: '1) الفرق بين شهادة SHRM الأمريكية وشهادة CIPD البريطانية',
          p: ['يتكرر سؤال «أيهما أفضل: SHRM أم CIPD؟» لدى كل باحث عن التميز في مجال الـ HR في السعودية والإمارات، وإليك المقارنة العملية الدقيقة:'],
          ul: [
            'الجهة المانحة: SHRM صادرة عن جمعية إدارة الموارد البشرية الأمريكية (الأقوى في الشركات الأمريكية والعالمية والقطاع الخاص السعودي)، بينما CIPD صادرة عن المعهد الملكي البريطاني (الأكثر طلبًا في الإمارات وقطر والشركات البريطانية والحكومية الخليجية).',
            'طريقة الحصول عليها: SHRM تعتمد على اختبار إلكتروني شامل (SHRM-CP للممارسين وSHRM-SCP للقياديين) ولا تشترط دراسة دورة طويلة، بينما CIPD تعتمد على دراسة منهج وتقديم واجبات وأبحاث تطبيقية عبر 3 مستويات (Level 3 للمبتدئين، Level 5 للمتوسطين، Level 7 للمديرين).',
            'المدة والتكلفة: يمكن اجتياز SHRM خلال 2–4 أشهر من المذاكرة المركزة، بينما تستغرق CIPD عادةً من 6 إلى 12 شهرًا وتكلفتها أعلى نسبيًا لكنها تمنح تأسيسًا تطبيقيًا عميقًا.',
            'الخلاصة في الاختيار: إذا كنت تبحث عن شهادة سريعة الاختبار ومطلوبة بقوة في السعودية فابدأ بـ SHRM-CP (أو aPHRi للمبتدئين تمامًا)؛ وإذا كنت تستهدف الإمارات أو تفضل التعلم بالمشاريع العملية دون اختبار واحد حاسم فاختر CIPD Level 3 أو Level 5.',
          ],
        },
        {
          h: '2) دعم صندوق تنمية الموارد البشرية «هدف» للشهادات المهنية الاحترافية',
          p: ['يدعم برنامج «الشهادات المهنية الاحترافية» من صندوق تنمية الموارد البشرية (هدف) المواطنين السعوديين بتعويض تكاليف الاختبار والتدريب (وفق الضوابط المعلنة في بوابة هدف) لعدد كبير من الشهادات المعتمدة عالميًا، ومن أبرزها شهادات الموارد البشرية (مثل SHRM-CP وSHRM-SCP وPHRi وSPHRi وCIPD المعتمدة). تأكد دائمًا من قائمة الشهادات المدعومة حاليًا عبر موقع هدف الرسمي قبل التسجيل.'],
        },
        {
          h: '3) أفضل دورات الموارد البشرية المجانية والمعتمدة للمبتدئين',
          ul: [
            'منصة «دروب» (Doroob.sa) التابعة لصندوق هدف: تقدم دورات مجانية بشهادات معتمدة في أساسيات الموارد البشرية، نظام العمل السعودي، تخطيط القوى العاملة، ومنصة قوى.',
            'شهادة aPHRi من معهد HRCI: ممتازة لحديثي التخرج والباحثين عن أول وظيفة HR بدون خبرة سابقة.',
            'دبلوم الموارد البشرية (سنتان) من المؤسسة العامة للتدريب التقني والمهني أو الجامعات السعودية: مناسب لمن يحمل الثانوية العامة ويريد دخول المجال أكاديميًا.',
            'شهادة محترف عمليات الموارد البشرية / مسير الرواتب ونظام العمل: دورات تطبيقية قصيرة تركز على قوى ومدد والتأمينات وExcel للموارد البشرية.',
          ],
        },
        {
          h: '4) خطة عملية لاجتياز اختبار الموارد البشرية وبناء سيرة قوية',
          ul: [
            'ابدأ بإتقان نظام العمل المحلي (السعودي أو الإماراتي) وExcel (دوال VLOOKUP وPivot Tables لحساب الرواتب والغياب).',
            'أكمل 3–4 دورات مجانية موثقة على منصة «دروب» وأضفها فورًا لسيرتك الذاتية.',
            'استهدف شهادة دولية واحدة مركزة (aPHRi أو SHRM-CP أو CIPD Level 3/5) بدل تشتيت وقتك في عشرات الشهادات غير المعتمدة.',
          ],
        },
      ],
    },
    en: {
      title: 'Best HR Certifications & Courses in the Gulf (2026): SHRM vs CIPD & HADAF Support',
      desc: 'SHRM vs CIPD comparison for Saudi Arabia and UAE HR professionals, HADAF reimbursement overview, entry-level aPHRi, and free Doroob HR courses.',
      intro: 'Globally recognized HR certifications dramatically accelerate hiring and salary growth across Saudi Arabia and the UAE. Here is how SHRM and CIPD compare and how to choose the right credential.',
      sections: [
        {
          h: '1. SHRM (US) vs CIPD (UK): Which Should You Choose?',
          p: ['Every HR jobseeker in Saudi Arabia and the UAE reaches the same question: SHRM or CIPD. The comparison that decides it has four parts, not one:'],
          ul: [
            'Who issues it: SHRM comes from the US Society for Human Resource Management, which carries most weight with American and multinational companies and with the Saudi private sector. CIPD comes from the UK Chartered Institute of Personnel and Development, which is the qualification most often asked for in the UAE, Qatar, British companies, and Gulf semi-government employers.',
            'How you earn it: SHRM is a single comprehensive computer-based exam, SHRM-CP for practitioners and SHRM-SCP for senior leaders, and it does not require you to complete a long course first. CIPD is study plus submitted assignments and applied research, across three levels: Level 3 for beginners, Level 5 for mid-career, Level 7 for managers.',
            'How long and how much: SHRM can be passed in two to four months of focused study. CIPD usually takes six to twelve months and costs more, and in return it gives you a deeper applied foundation rather than exam preparation.',
            'What to choose: if you want a fast exam-based credential that the Saudi market asks for by name, start with SHRM-CP, or aPHRi if you have no experience at all. If you are targeting the UAE, or you learn better through applied projects than through one decisive exam, take CIPD Level 3 or Level 5.',
          ],
        },
        {
          h: '2. HADAF Professional Certification Reimbursement & Free Courses',
          p: ['HADAF, the Saudi Human Resources Development Fund, runs a Professional Certifications Support programme that reimburses Saudi nationals for exam and training costs on a long list of internationally accredited credentials, HR among them. The HR credentials named on the programme include SHRM-CP, SHRM-SCP, PHRi, SPHRi, and accredited CIPD qualifications. Reimbursement is governed by the rules published on the HADAF portal, so check the currently supported list on the official site before you register and pay: the list changes, and a certificate that was covered last year may not be covered today.'],
        },
        {
          h: "3. Free and Accredited HR Courses for Beginners",
          p: ["If you are starting from zero, you do not need to pay for a credential before you know the field. These are the free and low-cost routes that carry weight in the Gulf market:"],
          ul: [
            "Doroob (Doroob.sa), HADAF's national platform: free courses with accredited certificates in HR fundamentals, Saudi Labor Law, workforce planning, and the Qiwa platform.",
            "HRCI aPHRi: designed for fresh graduates and people applying for a first HR role with no prior experience.",
            "A two-year HR diploma from the Technical and Vocational Training Corporation or a Saudi university: the academic route for high-school holders who want a formal qualification.",
            "HR operations and payroll practitioner courses: short applied programmes built around Qiwa, Mudad, GOSI, and the Excel skills payroll work actually needs.",
          ],
        },
        {
          h: "4. A Practical Plan to Pass the Exam and Build a CV That Survives Screening",
          p: ["Most people fail these exams by studying broadly instead of practising the work. A plan that holds up:"],
          ul: [
            "Master the local labour law (Saudi or UAE) and Excel first: VLOOKUP and Pivot Tables for payroll and absence calculations are what the job asks for daily.",
            "Complete three or four documented free courses on Doroob and add them to your CV the same week, with the certificate link.",
            "Target one focused international credential (aPHRi, SHRM-CP, or CIPD Level 3 or 5) instead of spreading your time across dozens of unaccredited certificates.",
          ],
        },
      ],
    },
  },
  {
    slug: 'remote-part-time-jobs-women-students-saudi',
    cat: 'admin',
    country: 'saudi',
    sources: [
      HRSD_PLATFORMS,
      TAQAT,
      { name: 'Teleworks: Saudi Official Remote Work Portal (HRSD)', url: 'https://teleworks.sa/' },
      { name: 'MRN: Saudi Flexible Work Platform (HRSD)', url: 'https://mrn.sa/' },
      { name: 'Bab Rizq Jameel Recruitment', url: 'https://www.babrizqjameel.com/' },
    ],
    ar: {
      title: 'وظائف عن بعد للنساء والطلاب ودوام جزئي بدون خبرة 2026: بوابة العمل عن بعد الرسمية ومنصة مرن',
      desc: 'دليل شامل للبحث عن وظائف عن بعد للنساء بشهادة الثانوية أو البكالوريوس، وظائف خدمة عملاء وإدخال بيانات من المنزل، وظائف دوام جزئي للطلاب (منصة مرن)، وحقيقة وظائف بدون تأمينات وكيف تحمي نفسك من الاحتيال.',
      intro: 'يتزايد البحث يوميًا عن «وظائف عن بعد للنساء» و«وظائف خدمة عملاء عن بعد» و«وظائف دوام جزئي للطلاب» في السعودية والخليج. هذا الدليل يضع بين يديك القنوات الحكومية والرسمية الموثوقة (مثل بوابة العمل عن بعد ومنصة مرن وطاقات وباب رزق جميل) ويكشف لك حقيقة إعلانات «العمل من المنزل براتب خيالي».',
      sections: [
        {
          h: '1) بوابة العمل عن بعد الرسمية (Teleworks.sa) لوزارة الموارد البشرية',
          p: ['بوابة «العمل عن بعد» (teleworks.sa) هي المنصة الرسمية المعتمدة من وزارة الموارد البشرية والتنمية الاجتماعية لربط السعوديين والسعوديات بالمنشآت التي توفر وظائف نظامية عن بُعد بعقد موثّق وتأمينات اجتماعية كاملة وراتب شهري ثابت.'],
          ul: [
            'التسجيل مجاني بالكامل عبر النفاذ الوطني الموحد (أبشر).',
            'تتنوع الوظائف بين: خدمة العملاء عن بعد، إدخال البيانات، التسويق الرقمي، المحاسبة، الموارد البشرية، التصميم، والبرمجة.',
            'تشمل فرصًا مناسبة لحملة الثانوية العامة والدبلوم والبكالوريوس، مع أولوية كبيرة للنساء وذوي الإعاقة والباحثين عن عمل في المناطق البعيدة.',
          ],
        },
        {
          h: '2) وظائف دوام جزئي للطلاب (ثانوي وجامعة) عبر منصة «مرن» (MRN)',
          p: ['لطلاب الجامعات والثانوي والراغبين بعمل مسائي أو 4 ساعات يوميًا دون الالتزام بدوام كامل، أطلقت وزارة الموارد البشرية منصة «العمل المرن» (mrn.sa) التي تتيح العمل بالساعة بعقود رسمية موثقة لدى الشركات الكبرى في التجزئة والمطاعم والمقاهي والفعاليات والمبيعات.'],
          ul: [
            'أبرز الوظائف المتاحة للطلاب بدوام جزئي: كاشير، باريستا، مصفف أرفف، خدمة عملاء، منظم فعاليات، ومندوب توصيل.',
            'تُحتسب ساعات العمل المرن رسميًا في التأمينات الاجتماعية عند بلوغ النصاب الشهري دون التأثير على الدراسة.',
          ],
        },
        {
          h: '3) أبرز مجالات العمل عن بعد للنساء بدون خبرة أو بشهادة الثانوية',
          ul: [
            'وظائف خدمة العملاء والكول سنتر عن بعد (الرد على الهاتف والواتساب وتذاكر الدعم لشركات التجارة الإلكترونية والاتصالات).',
            'وظائف إدخال البيانات وتنسيق المتاجر الإلكترونية (إضافة المنتجات وتحديث المخزون عبر سلة وزد وShopify).',
            'وظائف التسويق الإلكتروني وإدارة حسابات التواصل الاجتماعي والرد على التعليقات.',
            'وظائف الموارد البشرية والتوظيف عن بعد (فرز السير الذاتية وتنسيق المقابلات).',
            'قنوات إضافية موثوقة: بوابة «باب رزق جميل»، «طاقات»، «سمارت لينك»، ومنصات العمل الحر المعتمدة (مثل بحر ومستقل).',
          ],
        },
        {
          h: '4) حقيقة «وظائف بدون تأمينات» والتحذير من إعلانات التوظيف الوهمية',
          p: ['يبحث البعض عن «وظائف بدون تأمينات» أو «سعودة بدون دوام براتب 5000» أو «تغليف إكسسوارات وحلويات من المنزل». انتبه بشدة للنقاط التالية:'],
          ul: [
            'التوطين الوهمي (السعودة بدون عمل فعلي) مخالفة قانونية صريحة تعرّض المنشأة والعامل للمساءلة والعقوبات وحرمان دعم «هدف».',
            'العمل النظامي في القطاع الخاص يتطلب تسجيلًا في التأمينات الاجتماعية وعقدًا موثقًا في قوى (أو عقد عمل مرن في منصة مرن) لحماية راتبك وحقك في نهاية الخدمة.',
            'أي إعلان على واتساب أو تيليجرام يطلب رسوم تسجيل، أو تحويل مبلغ لشراء «مواد تغليف»، أو رقم حسابك البنكي وأبشر مقابل «وظيفة من المنزل براتب 7500» هو احتيال مؤكد 100%.',
          ],
        },
      ],
    },
    en: {
      title: 'Remote & Part-Time Jobs for Women and Students in Saudi Arabia (2026 Official Guide)',
      desc: 'How to find verified remote jobs for women, customer service and data entry from home, student part-time work via Teleworks.sa and MRN, and how to avoid fake job scams.',
      intro: 'Demand for legitimate remote work for women, students, and entry-level candidates in Saudi Arabia has grown rapidly. This guide outlines official government-backed portals and protects you from fake work-from-home offers.',
      sections: [
        {
          h: '1. Saudi Official Remote Work Portal (Teleworks.sa)',
          p: ['The Teleworks portal (teleworks.sa) is the official platform approved by the Ministry of Human Resources and Social Development to connect Saudi men and women with employers that offer formal remote jobs under a documented contract, full GOSI registration, and a fixed monthly salary. Registration is free through the national single sign-on (Nafath).'],
          ul: [
            'Registration is free and runs through the national single sign-on (Nafath / Absher).',
            'Roles range across remote customer service, data entry, digital marketing, accounting, human resources, design, and programming.',
            'Openings suit high-school, diploma, and degree holders, with priority for women, people with disabilities, and job seekers in remote regions.',
          ],
        },
        {
          h: '2. Part-Time & Flexible Hourly Jobs for Students (MRN.sa)',
          p: ['For university and high-school students who want evening work or four hours a day without a full-time commitment, the Ministry of Human Resources launched the Flexible Work platform (mrn.sa), which offers hourly work under documented contracts with large employers in retail, restaurants, cafes, events, and sales.'],
          ul: [
            'The most common student roles are cashier, barista, shelf stocker, customer service, event organiser, and delivery representative.',
            'Flexible-work hours are counted officially with GOSI once the monthly threshold is reached, without interfering with study.',
          ],
        },
        {
          h: "3. Where the Remote Work Actually Is for Women and Students Without Experience",
          ul: [
            "Customer service and call-centre work: answering calls, WhatsApp, and support tickets for e-commerce and telecom companies.",
            "Data entry and online store coordination: adding products and updating stock on Salla, Zid, and Shopify.",
            "Digital marketing, social media account management, and replying to comments.",
            "Remote HR and recruitment support: screening CVs and coordinating interviews.",
            "Other trusted channels: Bab Rizq Jameel, Taqat, Smart Link, and licensed freelance platforms such as Bahar and Mostaql.",
          ],
        },
        {
          h: '4. "No GOSI" Jobs and Fake Work-From-Home Ads',
          p: ['Some people search for "jobs without social insurance", "Saudization without attendance for SAR 5,000", or "packing accessories and sweets at home". Treat each of these with care:'],
          ul: [
            'Fake Saudization, where a national is registered but does no real work, is a clear legal violation that exposes both the employer and the worker to penalties and blocks Hadaf support.',
            'Formal private-sector work requires GOSI registration and a contract documented on Qiwa, or a flexible-work contract on MRN, to protect your salary and your end-of-service entitlement.',
            'Any WhatsApp or Telegram ad asking for a registration fee, a transfer to buy "packing materials", or your bank details and Absher access in exchange for "a home job at SAR 7,500" is a certain scam.',
          ],
        },
      ],
    },
  },
  {
    slug: 'saudi-hr-manpower-retail-companies-careers',
    cat: 'other',
    country: 'saudi',
    sources: [
      ZATCA_CAREERS,
      { name: 'Tamkeen Human Resources: Official Site', url: 'https://www.tamkeenhr.com/' },
      { name: 'Maharah Human Resources: Official Site', url: 'https://www.maharah.com/' },
      { name: 'Johns Hopkins Aramco Healthcare (JHAH) Careers', url: 'https://www.jhah.com/en/careers/' },
      { name: 'Alshaya Group Careers', url: 'https://careers.alshaya.com/' },
      { name: 'Al-Othaim Markets Careers', url: 'https://careers.othaimmarkets.com/' },
      { name: 'Nahdi Medical Company Careers', url: 'https://careers.nahdi.sa/' },
      { name: 'Bupa Arabia Careers', url: 'https://careers.bupa.com.sa/' },
      { name: 'Saudi Ground Services (SGS) Careers', url: 'https://careers.sgs.org.sa/' },
    ],
    ar: {
      title: 'دليل التقديم في كبرى شركات الموارد البشرية والتجزئة والصحة والشحن بالسعودية 2026',
      desc: 'روابط وطرق التقديم الرسمية في أبرز الشركات والهيئات المطلوبة: شركة تمكين ومهارة ومهن للموارد البشرية، مركز جونز هوبكنز أرامكو الطبي، الشايع، العثيم، النهدي، إكسترا، بوبا، هيئة الزكاة، الخدمات الأرضية SGS، وأرامكس وناقل.',
      intro: 'يضم السوق السعودي مئات الشركات الكبرى التي توظف آلاف الموظفين سنويًا في التجزئة والرعاية الصحية واللوجستيات وحلول الموارد البشرية والهيئات الحكومية. يجمع هذا الدليل المرجعي قنوات التقديم الرسمية لأكثر 12 جهة وشركة بحثًا في السعودية لتصل إليها مباشرةً دون وسطاء.',
      sections: [
        {
          h: '1) شركات حلول الموارد البشرية والتوظيف (تمكين، مهارة، مهن، إمداد، الدولية)',
          p: ['تُعد شركات الموارد البشرية المرخصة في السعودية بوابة رئيسية للتوظيف التشغيلي والإداري والميداني بعقود رسمية:'],
          ul: [
            'شركة تمكين للموارد البشرية (Tamkeen HR): توفر وظائف في قطاعات التشغيل والخدمات والضيافة والرعاية الصحية والقطاعات الإدارية عبر موقعها الرسمي وتطبيقها.',
            'شركة مهارة للموارد البشرية (Maharah) وشركة مهن (الجزيرة للخدمات المساندة) وإمداد والدولية للموارد البشرية: توظف كوادر سعودية ومقيمة للعمل لدى كبرى الشركات والجهات في المملكة.',
            'تنبيه: قدّم عبر المواقع الرسمية لهذه الشركات فقط وتأكد من عدم دفع أي مبالغ مالية مقابل التوظيف.',
          ],
        },
        {
          h: '2) القطاع الصحي والتأمين (مركز جونز هوبكنز أرامكو الطبي وبوبا العربية)',
          ul: [
            'مركز جونز هوبكنز أرامكو الطبي (JHAH): من أعلى الجهات بحثًا في المنطقة الشرقية؛ ينشر شواغر التمريض والأطباء والصيادلة والفنيين والوظائف الإدارية وتقنية المعلومات على بوابة التوظيف الرسمية (jhah.com/careers).',
            'بوبا العربية للتأمين التعاوني (Bupa Arabia): توظف في المبيعات وخدمة العملاء وتقنية المعلومات والتمريض والطب وإدارة المطالبات مع برامج قوية لحديثي التخرج.',
          ],
        },
        {
          h: '3) شركات التجزئة والصيدليات والأغذية (الشايع، العثيم، النهدي، إكسترا، نادك)',
          ul: [
            'مجموعة الشايع (Alshaya): تدير عشرات العلامات التجارية العالمية في الخليج وتوفر وظائف مبيعات وإدارة معارض وباريستا (ستاربكس وغيرها) بدوام كامل وجزئي.',
            'أسواق عبدالله العثيم وإكسترا (eXtra): فرص واسعة للرجال والنساء بحملة الثانوية والدبلوم والبكالوريوس في المبيعات والكاشير وإدارة الفروع وسلاسل الإمداد.',
            'شركة النهدي الطبية: توظف الصيادلة ومساعدي الصيادلة وخدمة العملاء والوظائف الإدارية واللوجستية في جميع مناطق المملكة.',
            'شركة نادك (NADEC): شواغر هندسية وفنية ومبيعات وسائقي توزيع وإنتاج غذائي.',
          ],
        },
        {
          h: '4) الهيئات الحكومية والطيران والشحن (هيئة الزكاة، الغذاء والدواء، SGS، أرامكس وناقل)',
          ul: [
            'هيئة الزكاة والضريبة والجمارك (ZATCA) وهيئة الغذاء والدواء (SFDA): بوابات توظيف إلكترونية مباشرة وبرامج تطوير خريجين برواتب ومزايا تنافسية.',
            'الشركة السعودية للخدمات الأرضية (SGS) والمطارات: وظائف خدمة ركاب وساحة وعمليات مطار للرجال والنساء.',
            'شركات الشحن والتوصيل (أرامكس، ناقل، سمسا، هنقرستيشن): وظائف مناديب توصيل طرود وسائقين ومشرفي مستودعات وخدمة عملاء.',
          ],
        },
      ],
    },
    en: {
      title: 'How to Apply to Top Saudi HR, Retail, Healthcare & Logistics Employers (2026 Directory)',
      desc: 'Official career channels for Tamkeen HR, Maharah, Johns Hopkins Aramco Healthcare (JHAH), Alshaya, Al-Othaim, Nahdi, eXtra, Bupa Arabia, ZATCA, SGS, and Aramex.',
      intro: 'Beyond oil and banking, Saudi Arabia’s retail, healthcare, logistics, manpower, and regulatory sectors hire thousands of professionals every year. Use this verified directory to apply directly through official portals.',
      sections: [
        {
          h: '1. Licensed HR & Manpower Companies (Tamkeen HR, Maharah, Mihan, Emdad)',
          p: ['Licensed Saudi manpower companies are a main route into operational, administrative, and field work under formal contracts:'],
          ul: [
            'Tamkeen Human Resources: hires for operations, services, hospitality, healthcare, and administrative functions through its official site and app.',
            'Maharah Human Resources, Mihan (Al Jazeera Support Services), Emdad, and International Human Resources: supply Saudi and resident staff to large companies and public entities across the Kingdom.',
            'Warning: apply only through these companies’ official websites, and make sure you are never asked to pay money in exchange for a job.',
          ],
        },
        {
          h: '2. Healthcare & Insurance Leaders (JHAH & Bupa Arabia)',
          ul: [
            'Johns Hopkins Aramco Healthcare (JHAH): among the most sought-after employers in the Eastern Province, advertising nursing, physician, pharmacy, technician, administrative, and IT vacancies on its official careers portal (jhah.com/careers).',
            'Bupa Arabia: recruits in sales, customer service, IT, nursing, medical roles, and claims administration, with strong graduate programmes.',
          ],
        },
        {
          h: '3. Retail, Pharmacy & Food Companies (Alshaya, Al-Othaim, Nahdi, eXtra, NADEC)',
          ul: [
            'Alshaya Group: runs dozens of global brands across the Gulf and hires for sales, store management, and barista roles (Starbucks among them) on both full-time and part-time contracts.',
            'Al-Othaim Markets and eXtra: wide openings for men and women with high-school, diploma, or degree qualifications in sales, cashier work, branch management, and supply chains.',
            'Nahdi Medical Company: hires pharmacists, pharmacy assistants, customer service, administrative, and logistics staff in every region of the Kingdom.',
            'NADEC: engineering, technical, sales, distribution-driving, and food-production vacancies.',
          ],
        },
        {
          h: '4. Government Authorities, Aviation & Shipping (ZATCA, SFDA, SGS, Aramex, Naqel)',
          ul: [
            'The Zakat, Tax and Customs Authority (ZATCA) and the Saudi Food and Drug Authority (SFDA): direct online recruitment portals and graduate development programmes with competitive pay and benefits.',
            'Saudi Ground Services (SGS) and the airports: passenger service, apron, and airport operations roles for men and women.',
            'Shipping and delivery companies (Aramex, Naqel, SMSA, HungerStation): parcel courier, driver, warehouse supervisor, and customer service jobs.',
          ],
        },
      ],
    },
  },
  {
    slug: 'top-job-sites-future-careers-2030-public-vs-private',
    cat: 'admin',
    country: 'saudi',
    sources: [
      MASAR,
      TAQAT,
      HRSD_PLATFORMS,
      { name: 'Saudi Vision 2030 Official Portal', url: 'https://www.vision2030.gov.sa/' },
      { name: 'LinkedIn Jobs', url: 'https://www.linkedin.com/jobs/' },
    ],
    ar: {
      title: 'أفضل مواقع التوظيف والمهن المستقبلية 2030: مقارنة القطاع العام والخاص ووظائف المقيمين',
      desc: 'دليل متكامل لأفضل مواقع البحث عن عمل في الخليج ومصر (لينكدإن، إنديد، تنقيب، بيت، جدارة، طاقات)، المهن المستقبلية الأكثر طلبًا حتى 2030، الفرق بين القطاع العام والخاص والحوكمة، وفرص المقيمين والوظائف الموسمية.',
      intro: 'النجاح في الحصول على وظيفة لا يعتمد على السيرة الذاتية فقط، بل على اختيار «منصة التوظيف الصحيحة» وفهم «المهن الأكثر طلبًا» في السوق اليوم وغدًا. يجمع هذا الدليل أفضل مواقع التوظيف، خريطة مهن المستقبل 2030، والفرق بين العمل الحكومي والخاص.',
      sections: [
        {
          h: '1) أفضل مواقع ومنصات التوظيف الموثوقة في السعودية والخليج ومصر',
          ul: [
            'منصة «جدارات» (المنصة الوطنية الموحدة للتوظيف — مسار سابقًا): البوابة الرسمية للوظائف الحكومية والقطاع الخاص في السعودية.',
            'منصة «طاقات» (هدف) و«أبشر للتوظيف»: طاقات للتدريب ودعم التوظيف بالقطاع الخاص، وأبشر للتوظيف للقطاعات العسكرية والأمنية بوزارة الداخلية.',
            'لينكدإن (LinkedIn): الأقوى للوظائف الإدارية والتقنية والهندسية والمالية والقيادية في السعودية والإمارات وقطر، ويفضل تحديث الملف بالإنجليزية مع كلمات مفتاحية دقيقة.',
            'إنديد (Indeed) وبيت.كوم (Bayt) وتنقيب (Tanqeeb) ووظف (WUZZUF في مصر): محركات بحث واسعة تغطي وظائف الشركات المتوسطة والصغيرة، والمحاسبة، والمبيعات، والمهن الفنية.',
            'مواقع التوظيف المباشرة للشركات (مثل قسم الوظائف المحدّث يوميًا لدينا): التقديم مباشرة على بوابة الشركة يضمن وصول سيرتك لقسم الموارد البشرية دون وسطاء.',
          ],
        },
        {
          h: '2) المهن المستقبلية 2030 والمهن الأكثر طلبًا حاليًا في الخليج',
          p: ['مع مشاريع رؤية 2030 والتحول الرقمي في الخليج، تتصدر مجموعتان من المهن سوق العمل:'],
          ul: [
            'مهن المستقبل عالية النمو: الذكاء الاصطناعي وتحليل البيانات (Data Analyst)، الأمن السيبراني، الحوسبة السحابية، الطاقة المتجددة والاستدامة، التكنولوجيا المالية (FinTech)، وإدارة سلاسل الإمداد واللوجستيات.',
            'المهن الأساسية ذات الطلب الدائم يوميًا: التمريض والطب والصيدلة، المحاسبة والمراجعة (IFRS / SOCPA)، الهندسة المدنية والميكانيكية والكهربائية والمعمارية والمساحة، القانون والشؤون القانونية، التسويق الرقمي وتصميم الجرافيك، الموارد البشرية، الحراسات الأمنية، السائقين واللوجستيات، ووظائف الحج والمطارات الموسمية.',
          ],
        },
        {
          h: '3) القطاع العام مقابل القطاع الخاص والحوكمة والشراكة (PPP)',
          p: ['يتساءل كثير من الخريجين عن الفرق بين الوظيفة الحكومية (القطاع العام) والقطاع الخاص:'],
          ul: [
            'القطاع العام (الوظائف الحكومية والمدنية): يتميز بالاستقرار الوظيفي العالي، وساعات عمل منتظمة، وأنظمة تقاعد وحوكمة وإجراءات قياسية (ومعايير محاسبة دولية للقطاع العام IPSAS)، لكنه يخضع لمسابقات وظيفية ومفاضلات محددة.',
            'القطاع الخاص والشركات شبه الحكومية: يوفر سقف رواتب أعلى، وترقيات أسرع مرتبطة بالأداء، وفرصًا أكبر في المشاريع الكبرى (نيوم، البحر الأحمر، القدية، البنوك، التقنية).',
            'الشراكة بين القطاع العام والخاص (PPP): نموذج متنامٍ في الخليج يجمع بين استقرار المشاريع الحكومية وكفاءة تشغيل القطاع الخاص في البنية التحتية والصحة والطاقة والنقل.',
          ],
        },
        {
          h: '4) نصائح عملية لوظائف المقيمين والبحث عن «وظائف قريبة مني»',
          ul: [
            'للمقيمين في السعودية والخليج: ابحث عن الإعلانات التي تقبل «نقل كفالة» أو «متاح لجميع الجنسيات»، وتأكد من توثيق عقدك في منصة «قوى» ومراجعة شروط نقل الخدمات النظامية.',
            'استخدم فلاتر المدينة (الرياض، جدة، الدمام، دبي، أبوظبي، الدوحة، الكويت، القاهرة) والعمل عن بُعد في موقعنا للوصول المباشر لأحدث الشواغر الحقيقية المنشورة هذا الأسبوع.',
          ],
        },
      ],
    },
    en: {
      title: 'Top Job Sites & Future Careers 2030 in the Gulf: Public vs Private Sector Guide',
      desc: 'Best job portals in Saudi Arabia, UAE & Egypt (Jadarat, Taqat, LinkedIn, Indeed, Bayt, WUZZUF), top 2030 future careers, public vs private sector comparison, and expat hiring tips.',
      intro: 'Finding the right job faster starts with using the right platforms and targeting high-demand roles. Here is a complete roadmap to Gulf job portals, 2030 future careers, and public vs private sector trade-offs.',
      sections: [
        {
          h: '1. Best Trusted Job Portals in the GCC & Egypt',
          ul: [
            'Jadarat, the national unified employment platform (formerly Masar): the official gateway for government and private-sector vacancies in Saudi Arabia.',
            'Taqat (Hadaf) and Absher for Employment: Taqat for training and private-sector hiring support, Absher for Employment for military and security roles at the Ministry of Interior.',
            'LinkedIn: the strongest channel for administrative, technical, engineering, finance, and leadership roles in Saudi Arabia, the UAE, and Qatar. Keep the profile in English with precise keywords.',
            'Indeed, Bayt, Tanqeeb, and WUZZUF in Egypt: broad search engines covering small and medium companies, accounting, sales, and technical trades.',
            'Direct company career pages, including the daily-updated jobs section on our own site: applying on the employer portal puts your CV in front of their HR team with no middleman.',
          ],
        },
        {
          h: '2. High-Demand & Future Careers Toward 2030',
          p: ['With the Vision 2030 programmes and the digital shift across the Gulf, two groups of roles lead the market:'],
          ul: [
            'High-growth future tracks: artificial intelligence and data analysis, cybersecurity, cloud computing, renewable energy and sustainability, financial technology, and supply chain and logistics management.',
            'Evergreen roles with daily demand: nursing, medicine and pharmacy; accounting and audit (IFRS / SOCPA); civil, mechanical, electrical, architectural and surveying engineering; law and legal affairs; digital marketing and graphic design; human resources; security guards; drivers and logistics; and the seasonal Hajj and airport jobs.',
          ],
        },
        {
          h: '3. Public Sector vs Private Sector & PPP Growth',
          p: ['Graduates ask constantly about the difference between a government post and the private sector:'],
          ul: [
            'The public sector (government and civil service roles) offers high job stability, regular hours, and defined pension, governance and procedure, including international public-sector accounting standards (IPSAS), but entry runs through specific competitions and shortlists.',
            'The private sector and semi-government companies offer a higher salary ceiling, faster performance-linked promotion, and more room on the large projects (NEOM, the Red Sea, Qiddiya, the banks, technology).',
            'Public-private partnership (PPP): a growing model in the Gulf that combines the stability of government projects with the operating efficiency of the private sector in infrastructure, health, energy and transport.',
          ],
        },
        {
          h: "4. Practical Advice for Residents, and How to Search for Jobs Near You",
          p: ["Two questions decide most of the search for an expatriate reader: which ads will actually consider you, and how do you find the ones close enough to reach."],
          ul: [
            "In Saudi Arabia and the wider Gulf, look for ads that accept a transfer of sponsorship, or that say they are open to all nationalities, and make sure your contract is documented on Qiwa before you agree to move.",
            "Use the city filters (Riyadh, Jeddah, Dammam, Dubai, Abu Dhabi, Doha, Kuwait, Cairo) and the remote section on our site to reach the vacancies published this week, rather than applying to listings that closed months ago.",
          ],
        },
      ],
    },
  },
  {
    slug: 'emirates-transport-careers',
    cat: 'other',
    country: 'uae',
    sources: [ET_CAREERS, ET_CAREERS_AR, ET_DRIVER, ET_ABOUT, UAE_FRAUD],
    ar: {
      title: 'وظائف مواصلات الإمارات: القناة الرسمية للتقديم والتحقق من العرض',
      desc: 'دليل التقديم على وظائف مواصلات الإمارات (Emirates Transport): صفحة الوظائف الرسمية، نموذج سائقي الحافلات المدرسية، وحدات الشركة وأرقامها، وخطوات التحقق الرسمية من أي عرض عمل.',
      intro: '«وظائف مواصلات الإمارات» من عبارات البحث المتكررة في الإمارات، والشركة تستقبل الطلبات عبر موقعها الرسمي فقط. هذا الدليل يشرح القناة المعتمدة، وما تنشره الشركة عن نفسها، والخطوات الرسمية للتحقق من أي عرض عمل يصلك باسمها.',
      sections: [
        { h: 'القناة الرسمية للتقديم', p: ['صفحة الوظائف على موقع الشركة (et.ae/en/careers، وبالعربية et.ae/ar/careers) تعرض نموذج «قدّم الآن»: تدخل بياناتك وترفع سيرتك الذاتية، وتقول الصفحة إن الفريق سيتواصل معك. الصفحة لا تنشر قائمة بوظائف مفتوحة بأسمائها؛ عند مراجعتها بتاريخ 9 ديسمبر 2026 كان المعروض هو النموذج فقط.', 'معنى ذلك أن التقديم يبدأ بتسجيل بياناتك، لا باختيار إعلان محدد. اكتب في سيرتك المسمى الذي تريده بوضوح (سائق حافلة، فني صيانة، عمل إداري) لأن من يقرأ الطلب يحتاج أن يعرف أين يضعك.'] },
        { h: 'نموذج تسجيل سائقي الحافلات المدرسية', p: ['للراغبين في العمل سائق حافلة مدرسية صفحة تسجيل منفصلة على موقع الشركة (School Bus Driver Opportunity Registration Form) بنفس الأسلوب: بيانات وسيرة ذاتية. من يبحث عن وظائف سائق حافلة مدرسية في الإمارات يبدأ من هذه الصفحة، لا من إعلانات وسطاء.'] },
        { h: 'حجم الشركة وما تنشره عن نفسها', p: ['بحسب صفحة «About» على موقعها، تأسست مواصلات الإمارات عام 1981 وتعمل تحت جهاز الإمارات للاستثمار، ووحداتها الرئيسية: النقل المدرسي، والنقل والتأجير، وإدارة الأسطول، والصيانة. وتعرض الصفحة أرقامًا من عندها: أكثر من 30,000 موظف، وأسطول يفوق 35,000 مركبة منها أكثر من 12,000 حافلة، وأكثر من 17,000 سائق، وأكثر من 1,000 عميل.', 'هذه الأرقام تحدد طبيعة العمل أكثر مما تحدد الوظائف: العدد الأكبر مرتبط بالقيادة والتشغيل والصيانة، لا بالمكاتب. والصفحة نفسها لا تفصّل الوظائف ولا الشروط ولا الرواتب، فلا تبنِ عليها توقعًا بمسمى أو راتب.'] },
        { h: 'ما تجهزه قبل التقديم (نصائح عامة منا)', p: [], ul: ['سيرة ذاتية بصيغة PDF باسم ملف واضح، ورقم هاتف إماراتي إن وُجد، وبريد إلكتروني تفتحه فعلاً.', 'اذكر نوع رخصة القيادة التي تحملها وتاريخ صلاحيتها إن كنت تتقدم لوظيفة قيادة.', 'اكتب سنوات الخبرة ونوع المركبات أو المعدات التي عملت عليها.', 'احتفظ بنسخة من كل طلب قدمته وتاريخه؛ الشركة تقول إنها ستتواصل ولا تعطي رقم متابعة.'] },
        { h: 'التحقق الرسمي من أي عرض عمل', p: ['بوابة حكومة الإمارات (u.ae) تنشر خطوات التحقق: عرض العمل يجب أن يكون صادرًا عن وزارة الموارد البشرية والتوطين وموقّعًا من المدير المخوّل، ويمكن التحقق من صحته برقمه المرجعي عبر خدمة الوزارة. وتذكر البوابة أن صاحب العمل هو من يتحمل تكاليف الاستقدام وفق قانون العمل، وأن تأشيرة الزيارة لا تعطي حق العمل.', 'وللتحقق من وجود الشركة، تتيح البوابة البحث باسمها العربي والإنجليزي في السجل الاقتصادي الوطني. وللاستفسار عن العقود والاستقدام: 009716-802-7666 أو ask@mohre.gov.ae.'] },
        { h: 'تنبيه', p: ['أي عرض باسم مواصلات الإمارات يطلب منك مالًا مقابل التعيين أو «تثبيت» الطلب لا يمر عبر القناة الرسمية أعلاه. القناة المعتمدة هي موقع الشركة، والتحقق من أي عرض يكون عبر وزارة الموارد البشرية والتوطين.'] },
      ],
      faq: [
        ['هل توجد وظائف معلنة بأسمائها على موقع مواصلات الإمارات؟', 'صفحة الوظائف الرسمية تعرض نموذج تقديم عام بدلًا من قائمة إعلانات. عند مراجعتنا بتاريخ 9 ديسمبر 2026 لم تكن هناك قائمة وظائف منشورة ولا صفحة بحث عن وظائف على الموقع.'],
        ['هل التقديم مجاني؟', 'الصفحة الرسمية لا تطلب أي رسوم مقابل التقديم، وبوابة حكومة الإمارات توضح أن تكاليف الاستقدام على صاحب العمل.'],
        ['ما اسم الشركة بالعربية؟', '«مواصلات الإمارات»، كما تظهر في النسخة العربية من موقعها على et.ae/ar.'],
        ['هل هناك رقم توظيف مباشر؟', 'صفحة الوظائف لا تنشر رقمًا خاصًا بالتوظيف. الاستفسارات الرسمية عن العقود والاستقدام تُوجَّه إلى وزارة الموارد البشرية والتوطين على 009716-802-7666.'],
      ],
    },
    en: {
      title: 'Emirates Transport careers: the official application channel',
      desc: 'A guide to Emirates Transport jobs: the official careers page, the school bus driver registration form, the company units and its own published figures, and the official checks for any job offer.',
      intro: 'Emirates Transport hiring runs through the company official site only. This guide covers the approved channel, what the company publishes about itself, and the official steps for checking any job offer that uses its name.',
      sections: [
        { h: 'The official application channel', p: ['The careers page on the company site (et.ae/en/careers, Arabic at et.ae/ar/careers) shows an Apply Now form: you enter your details and upload your resume, and the page says the team will get in touch. The page does not list open vacancies by name; when we reviewed it on 9 December 2026 the form was all it showed.', 'So the first step is registering your details, not picking a specific ad. State the job you want clearly in your CV (bus driver, maintenance technician, administrative role), because whoever reads the form needs to know where you fit.'] },
        { h: 'The school bus driver registration form', p: ['For school bus driving there is a separate registration page on the company site (School Bus Driver Opportunity Registration Form), the same pattern: details and a CV. Anyone searching for school bus driver jobs in the UAE starts there rather than with a middleman ad.'] },
        { h: 'Company size and what it publishes', p: ['According to the About page, Emirates Transport was established in 1981 and operates under the Emirates Investment Authority. Its main business units are school transport, transport and leasing, fleet management, and maintenance. The page gives its own figures: more than 30,000 employees, a fleet of over 35,000 vehicles including more than 12,000 buses, more than 17,000 drivers, and over 1,000 clients.', 'Those figures say more about the kind of work than about specific jobs: the largest numbers sit in driving, operations and maintenance, not in offices. The page does not detail roles, requirements or pay, so do not build an expectation of a title or salary on it.'] },
        { h: 'What to prepare before applying (our general tips)', p: [], ul: ['A PDF CV with a clear file name, a UAE phone number if you have one, and an email you actually open.', 'State the driving licence you hold and its expiry if you are applying for a driving role.', 'Give years of experience and the vehicles or equipment you have worked on.', 'Keep a copy of every application and its date; the company says it will be in touch but gives no reference number.'] },
        { h: 'The official checks on any job offer', p: ['The UAE Government portal (u.ae) sets out the checks: a job offer must be issued by the Ministry of Human Resources and Emiratisation and signed by the authorised manager, and its validity can be checked by reference number through the ministry enquiry service. The portal also says the employer is responsible for recruitment expenses under UAE Labour Law, and that a visit or tourist visa does not give the right to work.', 'To confirm a company exists, the portal points to the National Economic Register, searchable by Arabic and English name. For questions on contracts and recruitment: 009716-802-7666 or ask@mohre.gov.ae.'] },
        { h: 'Warning', p: ['Any offer in the Emirates Transport name that asks you for money for a placement, or to confirm your application, is not coming through the official channel above. The approved route is the company site, and verification of any offer goes through the Ministry of Human Resources and Emiratisation.'] },
      ],
      faq: [
        ['Does the Emirates Transport site list open vacancies?', 'The official careers page shows a general application form rather than a list of ads. When we reviewed it on 9 December 2026 there was no published vacancy list and no job search page on the site.'],
        ['Is applying free?', 'The official page asks for no fee to apply, and the UAE Government portal states that recruitment expenses are the employer responsibility.'],
        ['What is the company called in Arabic?', 'Mawaslat Al Emarat (مواصلات الإمارات), as used on the Arabic version of its site at et.ae/ar.'],
        ['Is there a direct recruitment phone number?', 'The careers page publishes no recruitment-specific number. Official questions on contracts and recruitment go to the Ministry of Human Resources and Emiratisation on 009716-802-7666.'],
      ],
    },
  },
  {
    slug: 'mourjan-jobs-uae',
    cat: 'other',
    country: 'uae',
    sources: [MOURJAN_ABOUT, MOURJAN_ABOUT_AR, MOURJAN_ALAIN, MOURJAN_ALAIN_EN, UAE_FRAUD],
    ar: {
      title: 'وظائف مرجان العين والإمارات: كيف تقرأ إعلانات مرجان وتتحقق منها',
      desc: 'دليل قسم الوظائف في موقع مرجان (mourjan.com): ما هو الموقع، كيف تقرأ إعلان وظيفة في العين، وكيف تتحقق من صاحب العمل عبر القنوات الرسمية قبل أن ترسل سيرتك.',
      intro: '«مرجان العين» و«مرجان الامارات» من أكثر عبارات البحث عن وظائف في الإمارات، والمقصود بها قسم الوظائف في موقع مرجان للإعلانات المبوبة (mourjan.com). هذا الدليل يشرح ما هو الموقع، وكيف تقرأ إعلاناته، وكيف تتحقق من صاحب العمل قبل أن ترسل سيرتك.',
      sections: [
        { h: 'ما هو موقع مرجان', p: ['يعرّف موقع mourjan.com نفسه بأنه منصة إعلانات مبوبة مملوكة ومدارة من شركة Mourjan Classifieds FZ-LLC، وأقسامه الرئيسية: العقارات والمركبات والإلكترونيات والوظائف والخدمات العامة. النشر الأساسي مجاني، والموقع يبيع خدمات إعلانية مدفوعة: إعلانات مميزة، وترويج للإعلانات، واشتراكات للشركات.', 'المهم للمتقدم: مرجان ليس جهة توظيف ولا يتحقق من صاحب العمل. هو لوحة إعلانات، والإعلان يكتبه معلن، فردًا كان أو شركة، ويبقى على المعلن مسؤولية ما يكتبه.'] },
        { h: 'قسم وظائف العين', p: ['للمدينة صفحة وظائف خاصة: mourjan.com/ae/al-ain/jobs/vacancies/ بالعربية، وبإضافة /en/ للإنجليزية. تبدأ الصفحة بإعلانات مميزة ثم بقية الإعلانات، ويظهر تحت بعضها «قبل 40 دقيقة» أو «قبل 3 ساعات».', 'الإعلانات قصيرة وعملية: المسمى، والمنطقة، والراتب أحيانًا، وطريقة التواصل كما كتبها المعلن (هاتف أو واتساب). عند مراجعتنا للصفحة بتاريخ 9 ديسمبر 2026 كانت إعلانات العين في الغالب لوظائف صغيرة: سائقون، وعمال نظافة، وطهاة، وبائعون، ومهن منزلية، وفنيون.'] },
        { h: 'كيف تقرأ الإعلان قبل أن تتصل', p: [], ul: ['ابحث عن اسم الشركة. إعلان لا يذكر اسم صاحب العمل ولا موقعه لا يمكنك التحقق منه.', 'الراتب المكتوب في العنوان ليس عرضًا رسميًا، هو ما يقوله المعلن.', 'انتبه لشرط «إقامة سارية» أو «تأشيرة خاصة»؛ كثير من إعلانات العين تشترطه.', 'احتفظ بلقطة شاشة للإعلان ورقم المعلن قبل أن تتصل.'] },
        { h: 'التحقق من صاحب العمل رسميًا', p: ['بوابة حكومة الإمارات (u.ae) تنشر خطوات التحقق: عرض العمل يجب أن يكون صادرًا عن وزارة الموارد البشرية والتوطين وموقّعًا من المدير المخوّل، ويمكن التحقق منه برقمه المرجعي عبر خدمة الوزارة. وتذكر البوابة أن صاحب العمل هو من يتحمل تكاليف الاستقدام، وأن تأشيرة الزيارة لا تعطي حق العمل.', 'وللتحقق من وجود الشركة، ابحث باسمها العربي والإنجليزي في السجل الاقتصادي الوطني. وللاستفسار عن العقود والاستقدام: 009716-802-7666 أو ask@mohre.gov.ae.'] },
        { h: 'علامات خطر في إعلان وظيفة', p: [], ul: ['طلب مبلغ مقابل «تأشيرة» أو «تثبيت الوظيفة» أو «تدريب».', 'طلب صورة جواز السفر أو بيانات بنكية قبل أي مقابلة رسمية.', 'إعلان بلا اسم شركة ولا عنوان، والتواصل عبر واتساب فقط.', 'وعد براتب عالٍ مقابل عمل لا يحتاج خبرة، مع استعجال في الرد.'] },
        { h: 'ماذا تفعل عمليًا (نصائح عامة منا)', p: [], ul: ['قدّم على إعلان مرجان، وفي الوقت نفسه قدّم على الموقع الرسمي للشركة إن كان لها موقع.', 'لا ترسل صورة جواز سفرك كاملة في أول رسالة؛ أرسل السيرة أولًا.', 'اسأل عن اسم الشركة وعنوانها قبل أي دفعة أو موعد.', 'تابع إعلانات الشركات على مواقعها مباشرة، فهي أوضح من الوسيط.'] },
      ],
      faq: [
        ['هل مرجان موقع توظيف رسمي؟', 'لا. هو منصة إعلانات مبوبة فيها قسم وظائف، والإعلانات من معلنين وليست بالضرورة من إدارات التوظيف في الشركات.'],
        ['هل أدفع مقابل وظيفة من مرجان؟', 'الموقع يبيع خدمات إعلانية مدفوعة للمعلنين، ولا يذكر أنه يبيع وظائف. وبوابة حكومة الإمارات توضح أن تكاليف الاستقدام على صاحب العمل، فأي طلب مال مقابل وظيفة علامة خطر.'],
        ['هل توجد وظائف مرجان في دبي وبقية الإمارات؟', 'الموقع ينظّم قسم الوظائف بحسب المدينة والإمارة؛ للعين صفحة عربية وإنجليزية، وكذلك لمدن أخرى.'],
        ['كيف أتحقق من الشركة قبل المقابلة؟', 'ابحث باسمها العربي والإنجليزي في السجل الاقتصادي الوطني، وتحقّق من عرض العمل برقمه المرجعي عبر وزارة الموارد البشرية والتوطين.'],
      ],
    },
    en: {
      title: 'Mourjan jobs in Al Ain and the UAE: how to read the ads and check them',
      desc: 'A guide to the jobs section on Mourjan.com: what the site is, how to read a job ad in Al Ain, and how to check the employer through official channels before you send a CV.',
      intro: 'Mourjan Al Ain and Mourjan UAE are among the most searched job terms in the Emirates, and they point to the jobs section of the Mourjan classifieds site (mourjan.com). This guide explains what the site is, how to read its ads, and how to check an employer before you send a CV.',
      sections: [
        { h: 'What Mourjan is', p: ['Mourjan.com describes itself as an online classifieds marketplace owned and managed by Mourjan Classifieds FZ-LLC. Its main categories are real estate, vehicles, electronics, jobs and general services. Basic ad posting is free, and the site sells paid advertising: featured listings, ad boosting and business subscriptions.', 'What matters for a job seeker: Mourjan is not a recruiter and does not verify employers. It is a noticeboard. The ad is written by whoever posts it, a person or a company, and the poster carries responsibility for what it says.'] },
        { h: 'The Al Ain jobs section', p: ['The city has its own jobs page: mourjan.com/ae/al-ain/jobs/vacancies/ in Arabic, with /en/ for English. Featured ads come first, then the rest, with markers such as 40 minutes ago or 3 hours ago under some of them.', 'The ads are short and practical: the role, the area, sometimes a salary, and contact as the poster wrote it, phone or WhatsApp. When we reviewed the page on 9 December 2026 the Al Ain ads were mostly small-scale work: drivers, cleaners, cooks, sales staff, domestic roles and technicians.'] },
        { h: 'How to read an ad before you call', p: [], ul: ['Look for the company name. An ad with no employer name and no location cannot be checked.', 'A salary in the headline is not an offer; it is what the poster says.', 'Watch for the condition of a valid residence visa or your own visa; many Al Ain ads require it.', 'Save a screenshot of the ad and the poster number before you call.'] },
        { h: 'Checking the employer officially', p: ['The UAE Government portal (u.ae) sets out the checks: a job offer must be issued by the Ministry of Human Resources and Emiratisation and signed by the authorised manager, and its validity can be checked by reference number through the ministry enquiry service. The portal says the employer is responsible for recruitment expenses, and that a visit or tourist visa does not give the right to work.', 'To confirm a company exists, search its Arabic and English name in the National Economic Register. For questions on contracts and recruitment: 009716-802-7666 or ask@mohre.gov.ae.'] },
        { h: 'Danger signs in a job ad', p: [], ul: ['A request for money for a visa, to confirm the job, or for training.', 'A request for your passport photo page or bank details before any formal interview.', 'An ad with no company name and no address, contactable on WhatsApp only.', 'A high salary for work that needs no experience, with pressure to answer fast.'] },
        { h: 'What to do in practice (our general tips)', p: [], ul: ['Apply to the Mourjan ad, and apply on the company official site at the same time if it has one.', 'Do not send a full passport copy in the first message; send the CV first.', 'Ask for the company name and address before any payment or appointment.', 'Follow company job postings on their own sites; they are clearer than a middleman.'] },
      ],
      faq: [
        ['Is Mourjan an official job site?', 'No. It is a classifieds marketplace with a jobs category, and the ads come from posters rather than necessarily from company recruitment teams.'],
        ['Should I pay for a job from Mourjan?', 'The site sells paid advertising to posters and does not present itself as selling jobs. The UAE Government portal states that recruitment expenses are the employer responsibility, so any request for money for a job is a danger sign.'],
        ['Are there Mourjan jobs in Dubai and the other emirates?', 'The site organises its jobs section by city and emirate; Al Ain has an Arabic and an English page, as do other cities.'],
        ['How do I check the company before an interview?', 'Search its Arabic and English name in the National Economic Register, and check the job offer by reference number through the Ministry of Human Resources and Emiratisation.'],
      ],
    },
  },
  {
    slug: 'accor-careers',
    reviewed: '2026-12-19',
    cat: 'other',
    country: 'uae',
    employer: 'accor',
    employerName: 'Accor',
    sources: [ACCOR_CAREERS],
    ar: {
      title: 'وظائف أكور: كيف تقدم على وظائف فنادق ومنتجعات أكور',
      desc: 'التقديم على وظائف أكور (Accor) يتم عبر بوابة التوظيف الرسمية للمجموعة: الخطوات بالترتيب، وما تحتاجه قبل التقديم، ولا رسوم على التقديم.',
      intro: 'للتقديم على وظائف أكور: افتح بوابة التوظيف الرسمية للمجموعة، وابحث بالمدينة أو المسمى، وقدّم على الشاغر الذي يناسبك مع سيرتك الذاتية. التقديم مجاني ويتم على موقع الشركة وحده.',
      sections: [
        { h: 'خطوات التقديم', p: ['الطريق واحد في كل مدن المجموعة:'], ul: ['افتح بوابة التوظيف الرسمية من المصادر أدناه.', 'ابحث بالمدينة (دبي، أبوظبي، الدوحة، رأس الخيمة) أو بالمسمى.', 'اقرأ شروط الشاغر كاملة قبل التقديم.', 'أرفق سيرتك الذاتية وأكمل البيانات.', 'احفظ رقم الطلب إن ظهر، وتابعه من البريد نفسه.'] },
        { h: 'ما تحتاجه قبل أن تبدأ', p: ['الوظائف الفندقية تُعلن مؤهلها وخبرتها في الإعلان نفسه، فاقرأه قبل أن تكتب سيرتك: بعض الأدوار تطلب خبرة سابقة في الفنادق، وبعضها يقبل حديثي التخرج.'] },
        { h: 'تنبيه', p: ['التقديم مجاني عبر موقع الشركة فقط، ولا تدفع لأي وسيط مقابل «ترشيح» أو «ضمان وظيفة».'] },
      ],
    },
    en: {
      title: 'Accor jobs: how to apply to Accor hotels and resorts',
      desc: 'Applications for Accor jobs go through the group\'s official careers portal: the steps in order, what to prepare, and no fees at any stage.',
      intro: 'To apply for a job at Accor: open the group\'s official careers portal, search by city or job title, and apply to the opening that fits you with your CV. Applying is free and only through the company site.',
      sections: [
        { h: 'How to apply', p: ['The route is the same across the group\'s cities:'], ul: ['Open the official careers portal from the sources below.', 'Search by city (Dubai, Abu Dhabi, Doha, Ras Al Khaimah) or by job title.', 'Read the full conditions of the opening.', 'Attach your CV and complete the form.', 'Keep the reference number if one is shown and track it from the same email.'] },
        { h: 'What to have ready', p: ['Hotel roles state their own qualifications and experience in the ad, so read it before writing your CV: some roles require previous hotel experience, others accept fresh graduates.'] },
        { h: 'Warning', p: ['Applying is free and only through the company site. Never pay an intermediary for a referral or a guaranteed job.'] },
      ],
    },
  },
  {
    slug: 'rotana-careers',
    reviewed: '2026-12-19',
    cat: 'other',
    country: 'uae',
    employer: 'rotana',
    employerName: 'Rotana Hotels',
    sources: [ROTANA_CAREERS],
    ar: {
      title: 'وظائف روتانا: كيف تقدم على وظائف فنادق روتانا',
      desc: 'التقديم على وظائف روتانا يتم عبر بوابة الشواغر الرسمية للمجموعة: الخطوات، وما تحتاجه قبل التقديم، ولا رسوم على التقديم.',
      intro: 'للتقديم على وظائف روتانا: افتح بوابة الشواغر الرسمية للمجموعة، واختر المدينة أو المسمى، وقدّم على الشاغر الذي يناسبك مع سيرتك الذاتية. التقديم مجاني ويتم على موقع الشركة وحده.',
      sections: [
        { h: 'خطوات التقديم', p: ['البوابة تعرض الشواغر مفتوحة بالمدينة:'], ul: ['افتح بوابة الشواغر الرسمية من المصادر أدناه.', 'اختر المدينة أو القسم الذي يهمك.', 'اقرأ الشاغر كاملًا: المؤهل والخبرة واللغة المطلوبة.', 'أرسل الطلب مع سيرتك الذاتية من النموذج نفسه.', 'احفظ رقم الطلب وتابع بريدك.'] },
        { h: 'ما تحتاجه قبل أن تبدأ', p: ['إعلانات روتانا تحدد في الغالب سنوات الخبرة واللغة المطلوبة، وبعض الأدوار تطلب شهادة أو رخصة. اقرأ الإعلان واكتب سيرتك على أساس ما يطلبه فعلًا.'] },
        { h: 'تنبيه', p: ['التقديم مجاني عبر موقع الشركة فقط. لا تدفع رسومًا لأي وسيط، ولا ترسل صورة جوازك قبل عرض رسمي.'] },
      ],
    },
    en: {
      title: 'Rotana jobs: how to apply to Rotana hotels',
      desc: 'Applications for Rotana jobs go through the group\'s official openings portal: the steps, what to prepare, and no fees at any stage.',
      intro: 'To apply for a job at Rotana: open the group\'s official openings portal, pick your city or job title, and apply to the opening that fits you with your CV. Applying is free and only through the company site.',
      sections: [
        { h: 'How to apply', p: ['The portal lists openings by city:'], ul: ['Open the official openings portal from the sources below.', 'Pick the city or department you are interested in.', 'Read the full opening: qualification, experience and language.', 'Submit the form with your CV attached.', 'Keep the reference number and watch your email.'] },
        { h: 'What to have ready', p: ['Rotana ads usually state the years of experience and the language required, and some roles ask for a certificate or licence. Read the ad and write your CV against what it actually asks for.'] },
        { h: 'Warning', p: ['Applying is free and only through the company site. Never pay an intermediary, and never send a passport copy before a formal offer.'] },
      ],
    },
  },
  {
    slug: 'aecom-careers',
    reviewed: '2026-12-19',
    cat: 'other',
    country: 'uae',
    employer: 'aecom',
    employerName: 'AECOM',
    sources: [AECOM_CAREERS],
    ar: {
      title: 'وظائف إيكوم: كيف تقدم على وظائف AECOM في الخليج',
      desc: 'التقديم على وظائف إيكوم (AECOM) يتم عبر بوابة التوظيف الرسمية للشركة: الخطوات، وما تحتاجه قبل التقديم، ولا رسوم على التقديم.',
      intro: 'للتقديم على وظائف إيكوم: افتح بوابة التوظيف الرسمية للشركة، وابحث بالمدينة أو التخصص، وقدّم على الشاغر الذي يناسبك مع سيرتك الذاتية. التقديم مجاني ويتم على موقع الشركة وحده.',
      sections: [
        { h: 'خطوات التقديم', p: ['الشواغر منشورة على بوابة الشركة نفسها:'], ul: ['افتح بوابة التوظيف الرسمية من المصادر أدناه.', 'ابحث بالمدينة (دبي، أبوظبي، الرياض) أو بالتخصص.', 'اقرأ الشاغر: سنوات الخبرة والمؤهل والموقع.', 'أرفق سيرتك الذاتية وقدّم من النموذج.', 'احفظ رقم الطلب لمتابعة الطلب.'] },
        { h: 'ما تحتاجه قبل أن تبدأ', p: ['إعلانات إيكوم تذكر عادة سنوات الخبرة والمؤهل والشهادات المهنية المطلوبة، وبعضها يحدد المشروع أو المدينة. اقرأ الإعلان قبل أن تكتب سيرتك.'] },
        { h: 'تنبيه', p: ['التقديم مجاني عبر موقع الشركة فقط، ولا تدفع لأي وسيط مقابل ترشيح.'] },
      ],
    },
    en: {
      title: 'AECOM jobs: how to apply to AECOM in the Gulf',
      desc: 'Applications for AECOM jobs go through the company\'s official careers portal: the steps, what to prepare, and no fees at any stage.',
      intro: 'To apply for a job at AECOM: open the company\'s official careers portal, search by city or discipline, and apply to the opening that fits you with your CV. Applying is free and only through the company site.',
      sections: [
        { h: 'How to apply', p: ['Openings are published on the company portal itself:'], ul: ['Open the official careers portal from the sources below.', 'Search by city (Dubai, Abu Dhabi, Riyadh) or by discipline.', 'Read the opening: years of experience, qualification, location.', 'Attach your CV and submit the form.', 'Keep the reference number to track the application.'] },
        { h: 'What to have ready', p: ['AECOM ads usually state the years of experience, the qualification and any professional certificates, and some name the project or city. Read the ad before you write your CV.'] },
        { h: 'Warning', p: ['Applying is free and only through the company site. Never pay an intermediary for a referral.'] },
      ],
    },
  },

];
