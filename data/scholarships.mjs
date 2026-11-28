// منح دراسية: كل بند من مصدر رسمي. لا مواعيد مخترعة. updated = تاريخ آخر مراجعة للمصدر الرسمي.
export const SCH_UPDATED = '2026-11-28';
export const scholarships = [
  {
    slug: 'turkiye-burslari',
    name: 'منحة تركيا (Türkiye Scholarships)',
    nameEn: 'Türkiye Scholarships',
    country: 'تركيا',
    levels: ['بكالوريوس', 'ماجستير', 'دكتوراه'],
    fully: true,
    funding: 'ممولة بالكامل من الحكومة التركية: ترشيح لجامعة وقسم، راتب شهري (بكالوريوس 6,500 ليرة، ماجستير 9,500 ليرة، دكتوراه 13,000 ليرة حسب الصفحة الرسمية)، رسوم الدراسة، سنة لغة تركية، سكن، تأمين صحي، وتذكرة طيران عند البداية وعند التخرج.',
    eligibility: [
      'إعلان 2026 الرسمي موجّه للطلاب الدوليين من جميع الدول، ويشمل الدبلوم والبكالوريوس والماجستير والدكتوراه.',
      'المنحة تنافسية وتعتمد على التفوق الأكاديمي.',
      'لا تمنح المنحة في مجال العلوم الصحية على مستوى الدراسات العليا.',
      'التقديم مجاني عبر نظام التقديم الإلكتروني الرسمي (TBBS). الشروط التفصيلية لكل مستوى في صفحة المعايير الرسمية.'
    ],
    deadline: { status: 'tbd', text: 'موعد دورة 2027 لم يُعلن بعد. التقويم الرسمي يحدد فترة التقديم العامة كل عام من 10 يناير إلى 20 فبراير. دورة 2026 كانت من 10 يناير إلى 20 فبراير 2026.' },
    apply: { name: 'نظام التقديم الرسمي: Türkiye Scholarships', url: 'https://turkiyeburslari.gov.tr/' },
    sources: [
      { name: 'Türkiye Scholarships: Full-Time Scholarships', url: 'https://www.turkiyeburslari.gov.tr/fulltimeprograms' },
      { name: 'Türkiye Scholarships: Application Calendar', url: 'https://www.turkiyeburslari.gov.tr/calendar' },
      { name: 'Türkiye Scholarships: 2026 Applications (إعلان 29 ديسمبر 2025)', url: 'https://www.turkiyeburslari.gov.tr/announcements/turkiye-scholarships-2026-applications-121' }
    ],
    egypt: 'الإعلان الرسمي يفتح التقديم لطلاب جميع الدول، وبالتالي المصريون مشمولون.'
  },
  {
    slug: 'chevening',
    name: 'منحة تشيفنينج البريطانية (Chevening)',
    nameEn: 'Chevening Scholarships',
    country: 'المملكة المتحدة',
    levels: ['ماجستير'],
    fully: true,
    funding: 'منحة ممولة بالكامل من الحكومة البريطانية لدراسة ماجستير لمدة سنة في جامعة بريطانية، حسب الموقع الرسمي.',
    eligibility: [
      'أن تكون مواطنًا من دولة مؤهلة. صفحة مصر موجودة على الموقع الرسمي.',
      'خبرة عمل لا تقل عن سنتين بعد البكالوريوس (ما يعادل 2,800 ساعة).',
      'شهادة جامعية تؤهل لماجستير بريطاني، وأن تكون أنهيت الدراسة الجامعية قبل الموعد النهائي بسنتين على الأقل.',
      'التقديم على ثلاثة برامج بريطانية مؤهلة، والحصول على قبول غير مشروط من واحد منها على الأقل قبل الموعد المحدد.',
      'الالتزام بالعودة إلى بلدك سنتين على الأقل بعد انتهاء المنحة.',
      'غير مؤهل: حامل الجنسية البريطانية، والمقيم في المملكة المتحدة وقت التقديم، وموظف أو قريب موظف في جهات محددة ذكرها الموقع.'
    ],
    deadline: { status: 'closed', text: 'دورة 2027-2028 أُغلقت. صفحة مصر الرسمية تقول إن التقديم مغلق. الجدول الرسمي للدورة الأخيرة: فتح التقديم في أغسطس 2026 وإغلاقه في أكتوبر 2026. موعد فتح الدورة التالية لم يُعلن بعد.' },
    apply: { name: 'صفحة مصر الرسمية على Chevening', url: 'https://www.chevening.org/scholarship/egypt/' },
    sources: [
      { name: 'Chevening: Scholarships', url: 'https://www.chevening.org/scholarships/' },
      { name: 'Chevening: Eligibility criteria', url: 'https://www.chevening.org/scholarships/eligibility/' },
      { name: 'Chevening: Application timeline', url: 'https://www.chevening.org/scholarships/application-timeline/' },
      { name: 'Chevening: Egypt', url: 'https://www.chevening.org/scholarship/egypt/' }
    ],
    egypt: 'مصر ضمن الدول المؤهلة (لها صفحة تقديم رسمية).'
  },
  {
    slug: 'stipendium-hungaricum',
    name: 'منحة المجر (Stipendium Hungaricum)',
    nameEn: 'Stipendium Hungaricum',
    country: 'المجر',
    levels: ['بكالوريوس', 'ماجستير', 'دكتوراه'],
    fully: false,
    funding: 'تغطي رسوم الدراسة بالكامل ويُدعم السكن، حسب الموقع الرسمي. تفاصيل المخصصات الأخرى في دعوة التقديم الرسمية.',
    eligibility: [
      'البرنامج قائم على اتفاقيات تعليمية بين المجر والدول المرسِلة، وأنواع المنح والتخصصات تحدد حسب الاتفاقية مع كل دولة.',
      'مصر مدرجة ضمن الدول المرسِلة في صفحة الاتصال الرسمية للبرنامج. راجع قائمة الدول لمعرفة المستويات المتاحة للمصريين.',
      'التقديم عبر نظام مؤسسة Tempus Public Foundation الإلكتروني.'
    ],
    deadline: { status: 'tbd', text: 'التقديم لعام 2027/2028 "سيفتح قريبًا" حسب إعلان الموقع بتاريخ 26 نوفمبر 2026، والموعد النهائي لم يُعلن بعد. دورة 2026/2027 كانت: آخر موعد لتقديم الطلب 15 يناير 2026 وإعلان النتائج 30 يونيو 2026.' },
    apply: { name: 'صفحة التقديم الرسمية', url: 'https://stipendiumhungaricum.hu/apply/' },
    sources: [
      { name: 'Stipendium Hungaricum: الصفحة الرئيسية', url: 'https://stipendiumhungaricum.hu/' },
      { name: 'Stipendium Hungaricum: Apply (الجدول الزمني)', url: 'https://stipendiumhungaricum.hu/apply/' },
      { name: 'Stipendium Hungaricum: إعلان 26 نوفمبر 2026', url: 'https://stipendiumhungaricum.hu/news/stipendium-hungaricum-scholarship-applications-opening-soon/' },
      { name: 'Stipendium Hungaricum: Sending Partners', url: 'https://stipendiumhungaricum.hu/partners/' },
      { name: 'Stipendium Hungaricum: Contacts', url: 'https://stipendiumhungaricum.hu/contacts/' }
    ],
    egypt: 'مصر مذكورة ضمن الدول المرسِلة في صفحة الاتصال الرسمية.'
  },
  {
    slug: 'swedish-institute-global-professionals',
    name: 'منحة المعهد السويدي للمهنيين العالميين',
    nameEn: 'SI Scholarship for Global Professionals',
    country: 'السويد',
    levels: ['ماجستير'],
    fully: true,
    funding: 'تغطي رسوم الدراسة كاملة (تدفعها السويد للجامعة مباشرة)، وراتبًا شهريًا 12,000 كرونة سويدية، ومنحة سفر 15,000 كرونة (دفعة واحدة).',
    eligibility: [
      'مصر ضمن الدول الـ34 المؤهلة (الجنسية المصرية شرط، ولا يشترط الإقامة في مصر).',
      'خبرة عمل لا تقل عن 3,000 ساعة قبل فبراير 2027 للمتقدمين من مصر، من ثلاث جهات عمل كحد أقصى.',
      'خبرة قيادية من العمل أو ريادة الأعمال أو العمل المدني.',
      'التقديم أولًا إلى برنامج ماجستير مؤهل عبر University Admissions، وأن تكون ملزمًا بدفع رسوم الدراسة في السويد.',
      'غير مؤهل: من أقام في السويد سنتين أو أكثر قبل بدء المنحة (أغسطس 2027)، مع استثناءات ذكرها الموقع.'
    ],
    deadline: { status: 'open', text: 'خطوتان: التقديم على برنامج الماجستير عبر University Admissions من 16 أكتوبر 2026 إلى 15 يناير 2027. ثم التقديم على المنحة من 8 إلى 24 فبراير 2027، وتغلق البوابة الساعة 14:59 بتوقيت وسط أوروبا (CET) في اليوم الأخير. الموقع يذكر أن المعلومات قد تتغير.' },
    apply: { name: 'صفحة المنحة الرسمية (المعهد السويدي)', url: 'https://www.si.se/en/apply/scholarships/swedish-institute-scholarships-for-global-professionals/' },
    sources: [
      { name: 'Swedish Institute: SI Scholarship for Global Professionals', url: 'https://www.si.se/en/apply/scholarships/swedish-institute-scholarships-for-global-professionals/' }
    ],
    egypt: 'مصر مذكورة بالاسم في قائمة الدول المؤهلة، مع شرط 3,000 ساعة عمل.'
  },
  {
    slug: 'global-korea-scholarship-undergraduate',
    name: 'المنحة الكورية الحكومية للبكالوريوس (GKS)',
    nameEn: 'Global Korea Scholarship (Undergraduate)',
    country: 'كوريا الجنوبية',
    levels: ['بكالوريوس'],
    fully: true,
    funding: 'تذكرة طيران ذهابًا وإيابًا، رسوم سنة اللغة الكورية، رسوم الدراسة، وبدل شهري، حسب صفحة البرنامج الرسمية. المدة: سنة لغة كورية ثم 4 إلى 6 سنوات للبكالوريوس.',
    eligibility: [
      'العمر أقل من 25 سنة (مواليد 1 مارس 2002 أو بعده) حسب دليل 2027.',
      'المعدل التراكمي: 80% أو أكثر، أو ضمن أفضل 20% من الدفعة، أو 2.64 من 4.0 أو ما يعادله.',
      'مصر مدرجة في جدول الدول بدليل التقديم 2027. مسار السفارة يتم عبر موقع Study in Korea.',
      'المستندات الأجنبية تحتاج أبوستيل أو تصديقًا قنصليًا، وترجمة معتمدة إن لم تكن بالإنجليزية أو الكورية.'
    ],
    deadline: { status: 'closed', text: 'دورة 2027 (مسار السفارة): من 15 سبتمبر 2026 الساعة 11:00 إلى 30 سبتمبر 2026 الساعة 18:00، وقد انتهت. موعد دورة 2028 لم يُعلن بعد. مسار الجامعات له مواعيد تحددها كل جامعة.' },
    apply: { name: 'Study in Korea (التقديم الرسمي)', url: 'https://www.studyinkorea.go.kr/' },
    sources: [
      { name: 'Study in Korea: دليل التقديم لبكالوريوس GKS 2027', url: 'https://www.studyinkorea.go.kr/cmm/fms/FileDown.do?atchFileId=FILE_000000000673717&fileSn=1' },
      { name: 'Study in Korea: معلومات برنامج GKS', url: 'https://www.studyinkorea.go.kr/en/plan/scholarship.do' }
    ],
    egypt: 'مصر مدرجة في جدول الدول بدليل 2027.'
  },
  {
    slug: 'mext-japan',
    name: 'منحة الحكومة اليابانية (MEXT)',
    nameEn: 'Japanese Government (MEXT) Scholarship',
    country: 'اليابان',
    levels: ['بكالوريوس', 'ماجستير', 'دكتوراه'],
    fully: false,
    funding: 'إعفاء من رسوم الدراسة وتذكرة طيران ذهابًا وإيابًا، حسب الموقع الرسمي. المخصصات الشهرية في دليل التقديم الرسمي.',
    eligibility: [
      'طلاب البكالوريوس: أقل من 25 سنة وأنهوا 12 سنة دراسة.',
      'طلاب الأبحاث (دراسات عليا): أقل من 35 سنة ومؤهلون للقبول في ماجستير أو دكتوراه ياباني.',
      'التقديم عبر السفارة أو القنصلية اليابانية في بلد جنسيتك، ولا تُرسل المستندات إلى الوزارة مباشرة.',
      'الجدول التفصيلي يختلف حسب الدولة، فاسأل السفارة اليابانية في القاهرة.'
    ],
    deadline: { status: 'tbd', text: 'التقديم عبر السفارة، والموعد تحدده السفارة اليابانية في كل دولة. الموقع الرسمي يذكر أن التجنيد يتم بين أبريل ومايو من العام السابق للوصول، وأن الفرز الأول بين مايو وأغسطس. موعد دورة 2028 لم يُعلن بعد.' },
    apply: { name: 'Study in Japan: منحة MEXT الرسمية', url: 'https://www.studyinjapan.go.jp/en/planning/scholarships/mext-scholarships/' },
    sources: [
      { name: 'Study in Japan: MEXT Scholarship', url: 'https://www.studyinjapan.go.jp/en/planning/scholarships/mext-scholarships/' },
      { name: 'Study in Japan: MEXT 2027 Embassy Recommendation (بكالوريوس)', url: 'https://www.studyinjapan.go.jp/en/smap-stopj-applications-undergraduate.html' },
      { name: 'MEXT: Application Guidelines 2027 (Undergraduate)', url: 'https://www.studyinjapan.go.jp/en/_mt/2026/04/2027_Guidelines_Undergraduate_E.pdf' }
    ],
    egypt: 'التقديم من بلد الجنسية عبر السفارة اليابانية، فاسأل سفارة اليابان في القاهرة عن الجدول.'
  },
  {
    slug: 'daad-master-scholarship',
    name: 'منحة DAAD الألمانية للماجستير (كل التخصصات)',
    nameEn: 'DAAD Study Scholarships for Master Studies',
    country: 'ألمانيا',
    levels: ['ماجستير'],
    fully: false,
    funding: 'دفعة شهرية 992 يورو وبدل دراسة سنوي 460 يورو، مع إمكانية طلب دعم إيجار وبدل لأفراد الأسرة بعد بدء المنحة، حسب صفحة البرنامج الرسمية.',
    eligibility: [
      'أن تنهي درجتك الأولى (بكالوريوس أو ما يعادله) قبل بدء فترة التمويل على الأكثر.',
      'آخر شهادة جامعية لا يزيد عمرها عن 6 سنوات وقت الموعد النهائي، كقاعدة عامة.',
      'لا يقبل الطلب إن كنت مقيمًا في ألمانيا أكثر من 15 شهرًا عند الموعد النهائي.',
      'إثبات لغة الدراسة (الألمانية أو الإنجليزية). المنحة تتطلب أيضًا تقديمًا مستقلًا للقبول في الجامعة الألمانية.',
      'الدولة التي تقيم فيها هي التي تحدد البرامج المتاحة لك في قاعدة بيانات DAAD، فاختر مصر وراجع النتائج.'
    ],
    deadline: { status: 'tbd', text: 'التقديم يفتح من 1 يونيو حتى الموعد المحدد للبرنامج. DAAD تحدّث المواعيد سنويًا في الربع الثاني، وغالبًا تقع في نفس الفترة من العام السابق. الصفحة تقول حاليًا: لا يمكن التقديم الآن. الموعد القادم لم يُعلن.' },
    apply: { name: 'قاعدة بيانات منح DAAD الرسمية', url: 'https://www.daad.de/en/study-and-research-in-germany/scholarships/' },
    sources: [
      { name: 'DAAD: Study Scholarships, Master Studies for All Academic Disciplines', url: 'https://www2.daad.de/deutschland/stipendium/datenbank/en/21148-scholarship-database/?detail=50026200' },
      { name: 'DAAD: Scholarship Database', url: 'https://www.daad.de/en/study-and-research-in-germany/scholarships/' }
    ],
    egypt: 'لم نتحقق من إتاحة هذا البرنامج للمصريين بالتحديد. استخدم فلتر الدولة في قاعدة بيانات DAAD.'
  },
  {
    slug: 'erasmus-mundus-joint-masters',
    name: 'منح إيراسموس موندوس للماجستير المشترك',
    nameEn: 'Erasmus Mundus Joint Masters',
    country: 'أوروبا (عدة دول)',
    levels: ['ماجستير'],
    fully: true,
    funding: 'بعض البرامج تمنح منحًا كاملة لأفضل المتقدمين من كل العالم، وتغطي تكاليف المشاركة وتساهم في السفر والتأشيرة وبدل المعيشة، حسب موقع Erasmus+ الرسمي.',
    eligibility: [
      'الطلاب من كل أنحاء العالم مرحب بهم حسب الموقع الرسمي.',
      'الماجستير مشترك بين 3 مؤسسات على الأقل من 3 دول مختلفة، ومدته من سنة إلى سنتين (60 أو 90 أو 120 ساعة معتمدة ECTS).',
      'تتقدم مباشرة إلى المؤسسة التي تدير البرنامج الذي اخترته، ولا يوجد طلب مركزي واحد.'
    ],
    deadline: { status: 'tbd', text: 'لا يوجد موعد واحد. كل برنامج ماجستير يحدد موعده الخاص، وتجده في كتالوج البرامج الرسمي.' },
    apply: { name: 'Erasmus+: صفحة الطلاب الرسمية', url: 'https://erasmus-plus.ec.europa.eu/opportunities/opportunities-for-individuals/students/erasmus-mundus-joint-masters' },
    sources: [
      { name: 'Erasmus+: Erasmus Mundus Joint Masters (students)', url: 'https://erasmus-plus.ec.europa.eu/opportunities/opportunities-for-individuals/students/erasmus-mundus-joint-masters' }
    ],
    egypt: 'الصفحة الرسمية تقول إن الطلاب من كل أنحاء العالم مرحب بهم.'
  }
];
