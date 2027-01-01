// Tests for the check every translation must pass (valid() in ar-titles.mjs).
// Run: node scripts/test-arabic-valid.mjs   (exits non-zero on the first failure)
import assert from 'node:assert/strict';
import { valid } from './ar-titles.mjs';

let n = 0;
const ok = (src, ar, kind = 'line') => { assert.equal(valid(src, ar, kind), ar.trim(), `should pass: ${src}`); n++; };
const no = (src, ar, kind = 'line') => { assert.equal(valid(src, ar, kind), null, `should fail: ${src} -> ${ar}`); n++; };

// 1. A number keeps its meaning, not its spelling (Main, 1 Jan 2027): "two" and 2 are the same.
ok('Management of two direct and eight indirect reports;', 'إدارة 2 من المرؤوسين المباشرين و8 من المرؤوسين غير المباشرين؛');
ok('Management of 2 direct and 8 indirect reports;', 'إدارة اثنين من المرؤوسين المباشرين وثمانية من المرؤوسين غير المباشرين؛');
ok('Keep 5 years of records.', 'حفظ سجلات لمدة خمس سنوات.');
ok('Keep five years of records.', 'حفظ سجلات لمدة 5 سنوات.');
ok('Carry out 3 inspections per shift.', 'تنفيذ 3 جولات في كل وردية.');
ok('Twenty-eight days of annual leave.', 'ثمانية وعشرون يومًا من الإجازة السنوية.');
ok('Twenty-eight days of annual leave.', '28 يومًا من الإجازة السنوية.');
ok('Handle 25 tickets a day.', 'معالجة 25 تذكرة يوميًا.');

// 2. The two failures the rule is actually for.
no('Carry out daily inspections.', 'تنفيذ 3 جولات يومية.');              // a number that is not in the source
no('Carry out 3 inspections per shift.', 'تنفيذ جولات يومية في كل وردية.'); // a source number missing
no('Keep 5 years of records.', 'حفظ سجلات لمدة 7 سنوات.');               // a different number
no('Keep 5 years of records and 5 of them audited.', 'حفظ سجلات لمدة 5 سنوات.'); // one of the two fives missing

// 3. The rest of the check still applies.
no('Attend daily maintenance requests.', 'Attend daily maintenance requests.');       // no Arabic
no('Work with the SAP system.', 'العمل على نظام Oracle SAP.');                          // a Latin word not in the source
no('Carry out inspections.', 'https://example.com تنفيذ الجولات');                     // a URL
no('Carry out inspections.', 'X');                                                    // too short to be a translation
ok('Work with the SAP system and HSE rules.', 'العمل على نظام SAP وقواعد HSE.');        // Latin words from the source survive

// 4. "one of the leading companies" is not the number one.
ok('One of the leading companies in the region.', 'من الشركات الرائدة في المنطقة.');
ok('One of the leading companies in the region.', 'واحدة من الشركات الرائدة في المنطقة.');

// 5. The length bound follows the source script: dense scripts expand more into Arabic.
const zh = '负责核心系统的稳定性和性能优化，协助处理线上问题，并推动研发流程改进和团队协作能力的提升。';
const arZh = 'المسؤولية عن استقرار النظام الأساسي وتحسين الأداء، والمساعدة في معالجة المشكلات أثناء التشغيل، ودفع تحسين عملية البحث والتطوير وقدرة الفريق على التعاون.';
ok(zh, arZh);
no('Check the system.', arZh); // the same Arabic against a short English source is padding, and the English bound still bites
const ru = 'Отвечать за стабильность и производительность основной системы, помогать в решении проблем и улучшать процессы разработки.';
ok(ru, arZh);

// 6. Titles may drop a reference number, and still may not invent one.
ok('Senior Accountant - Ref 4471', 'محاسب أول', 'title');
no('Senior Accountant', 'محاسب أول 4471', 'title');


// 7. Main, 1 Jan 2027: three rows that a digits-only check would refuse, sent on purpose.
ok("Build talabat's policy narrative for the region: what we stand for and what we contribute through riders, restaurants, local shops and communities, so governments hear one talabat adapted to each market", "بناء السرد السياسي لشركة talabat في المنطقة: ما نمثله وما نساهم به عبر السائقين والمطاعم والمتاجر المحلية والمجتمعات، لتسمع الحكومات رسالة talabat واحدة متكيفة مع كل سوق"); // row 474: one as a singular voice
ok("Hands-on change management experience on at least one ERP implementation, preferably SAP S/4HANA, SuccessFactors or Ariba", "خبرة عملية في إدارة التغيير في تنفيذ ERP واحد على الأقل، يُفضّل SAP S/4HANA أو SuccessFactors أو Ariba"); // row 555: one implementation
ok("Led change management on at least two large-scale ERP transformations, preferably SAP S/4HANA, SuccessFactors or Ariba", "قيادة إدارة التغيير في تحولين على الأقل من تحولات ERP واسعة النطاق، يُفضّل SAP S/4HANA أو SuccessFactors أو Ariba"); // row 600: the Arabic dual says two
ok('One of the leading companies in the region.', 'واحدة من الشركات الرائدة في المنطقة.'); // the same idiom on both sides
ok('At least one ERP implementation.', 'تنفيذ ERP واحد على الأقل.'); // a word starting with waw is still the number

ok("Proven track record in at least two of: BI/analytics delivery, logistics optimization, and product rollout execution.", "سجل مثبت في 2 على الأقل من: تسليم ذكاء الأعمال BI والتحليلات، وتحسين اللوجستيات، وتنفيذ إطلاق المنتجات."); // row 752: "two of:" is a count, not the idiom "one of the"

no('Carry out daily inspections of the LV Room, the ETS Room and the Chiller Room.', 'تنفيذ جولات.'); // a stub that is not a translation of the line

// 8. Two more rows from batch 5, both refused by the check rather than by the translation.
ok("A track record of building or materially improving a product compliance function, including its operating model, service levels and quality standards, not only running an established one.", "سجل في بناء وظيفة امتثال المنتجات أو تحسينها جوهرياً، بما في ذلك نموذج تشغيلها ومستويات خدمتها ومعايير جودتها، وليس فقط إدارة وظيفة قائمة."); // row 849: "an established one" is a pronoun, not the number one
ok("Strong technical knowledge of network security technologies, including HTTP, proxies, firewalls, SSL/IPsec, VPNs, Data Loss Prevention (DLP), and SaaS solutions.", "معرفة تقنية قوية بتقنيات أمن الشبكات، بما في ذلك HTTP والوكلاء وجدران الحماية وSSL/IPsec وشبكات VPN وحلول منع تسرب البيانات (DLP) وحلول SaaS."); // row 884: VPNs and VPN are the same term
no('Strong knowledge of SSL and firewalls.', 'معرفة قوية بـ SSL وشبكات VPN والجدران.'); // a term that is not in the source is still refused
no('We need one.', 'نحتاج إلى اثنين.'); // a real count in the source still has to appear

// 9. A short line whose acronyms are expanded in Arabic is not padding (row 1196).
ok("1. ICT / ELV Design Management", "1. إدارة تصميم أنظمة تقنية المعلومات والاتصالات ICT / الأنظمة الإلكترونية منخفضة الجهد ELV");
no('Manage the site.', 'إدارة الموقع الإلكتروني للشركة بكل أقسامه ووحداته وفروعه في المنطقة بأكملها.'); // the same length bound still refuses padding on a line with no acronyms

// 10. Batch 11: three shapes where a number is carried by something other than a numeral.
ok("Building learning-to-rank and recommendation models, gradient-boosted rankers, two-tower retrieval, sequence and transformer models, and choosing the simplest approach that delivers measurable value.", "بناء نماذج التعلم للترتيب ونماذج التوصية، ونماذج الترتيب المعززة بالتدرّج، والاسترجاع ثنائي البرج، ونماذج التسلسل والمحوّلات، واختيار أبسط نهج يحقق قيمة قابلة للقياس."); // row 2017: "two-tower" is the Arabic adjective ثنائي
ok("Job posting deadline: One month from the date of posting.", "آخر موعد للتقديم: شهر واحد من تاريخ نشر الإعلان."); // row 2075: "شهر واحد من" is a count, not the idiom "one of"
ok("Proven expertise in one or more MDM tools (e.g., Informatica MDM/IDMC, SAP MDG, Reltio).", "خبرة مثبتة في أداة أو أكثر من أدوات MDM (مثل Informatica MDM/IDMC وSAP MDG وReltio)."); // row 2175: "one or more" is an idiom Arabic writes without a numeral
ok("Minimum 2 years of experience as an F&B Storekeeper or Storekeeper in a four- or five-star hotel.", "خبرة لا تقل عن 2 سنوات كأمين مخزن أغذية ومشروبات أو أمين مخزن في فندق أربع أو خمس نجوم."); // row 2123: "four- or five-star" keeps both numbers in Arabic words

// 11. A magnitude behind an Arabic preposition is still the magnitude (row 2313).
ok("Generate high-quality leads for Senior Sellers to fuel a multi-million dollar pipeline", "توليد عملاء محتملين عالي الجودة لكبار البائعين لتغذية خط مبيعات بملايين الدولارات");
no('Generate leads for a billion-dollar pipeline.', 'توليد عملاء لخط مبيعات بملايين الدولارات.'); // a different magnitude still fails

// 12. Batch 13: an indefinite magnitude and a count written as an adjective (rows 2417, 2446).
ok("Own the architecture and core frameworks of an iOS app used by tens of millions of users.", "تولّي معمارية تطبيق iOS وأطره الأساسية، وهو تطبيق يستخدمه عشرات الملايين من المستخدمين.");
ok("Communications: Design and deliver a bilingual (English / Arabic) communications plan covering leadership messaging, program updates, success stories and go-live communications.", "الاتصالات: تصميم خطة اتصالات ثنائية اللغة (الإنجليزية / العربية) وتنفيذها، تشمل رسائل القيادة وتحديثات البرنامج وقصص النجاح واتصالات الإطلاق."); // bilingual is two languages on both sides
no('Own an app used by tens of millions.', 'تولّي تطبيق يستخدمه ملايين المستخدمين.'); // a magnitude that does not match still fails


// 13. Main's "one" policy (1 Jan 2027): the singular means one, the contrast does not.
// Two assertions that must disagree, or the rule is doing nothing.
ok('At least one year of experience.', 'سنة على الأقل من الخبرة.');            // the singular already means one
ok('One month from the date of posting.', 'شهر واحد من تاريخ النشر.');          // written out is fine too
no('One or more of the following areas.', 'أكثر من المجالات التالية.');          // the boundary between one and more is the meaning
ok('One or more of the following areas.', 'مجال واحد أو أكثر من المجالات التالية.');
ok('One of the following areas.', 'أحد المجالات التالية.');                      // "one of" is its own idiom
ok('Give the team one clear view of the roadmap.', 'إعطاء الفريق رؤية واضحة لخريطة الطريق.'); // a singular noun, no contrast
no('Minimum 1 report per week.', 'تقرير أسبوعيًا.');                              // a numeral written as a digit cannot vanish
ok('Minimum one report per week.', 'تقرير أسبوعيًا.');                            // the word one may drop before a singular


// 14. "from A to Z" is an idiom on both sides: the letters are not a product, and الألف is not 1000.
ok('Handle everything related to outside catering, from A to Z including pricing and closing deals.',
   'تولّي كل ما يتعلق بالتموين الخارجي من الألف إلى الياء، بما يشمل التسعير وإتمام الصفقات.');
no('Manage a budget of 1000 riyals.', 'إدارة ميزانية من الألف إلى الياء.');


// 15. Arabic punctuation sits inside the 0600-06FF block and used to glue itself to the word, so «واحدة،»
//     was not «واحدة» and a correct line failed the numerals rule. Two rows from batch 21.
ok('Fix the manual process first: one checklist, one owner, a clear status at every step.',
   'إصلاح العملية اليدوية أولًا: قائمة تحقق واحدة، ومالك واحد، وحالة واضحة في كل خطوة.');
ok('Decide which capabilities should be built once and reused globally.',
   'تحديد القدرات التي يجب بناؤها مرة واحدة وإعادة استخدامها عالميًا.');
no('Decide which capabilities should be built once and reused globally.', 'تحديد القدرات التي يجب بناؤها مرتين وإعادة استخدامها عالميًا.');


// 16. A number written twice in the source is one number ("ten (10)"), and Arabic's dual adjective counts.
ok('Min ten (10) years of clinical experience.', 'خبرة سريرية لا تقل عن 10 سنوات.');
ok('Dual track record leading both strategy and execution.', 'سجل مزدوج في قيادة الاستراتيجية والتنفيذ.');
// 17. A range collapsed to one number is a lost figure, and the dual exception must not cover it.
no('3-5 years of experience in a similar role.', 'خبرة من 3 سنوات في دور مشابه.');
no('Support 24-7 operations.', 'دعم العمليات على مدار الساعة.');
ok('3-5 years of experience in a similar role.', 'خبرة من 3 إلى 5 سنوات في دور مشابه.');
// 18. A hyphen between two Arabic words is not a minus sign and must not create or destroy a number.
ok('Department of Health – Abu Dhabi standards.', 'معايير دائرة الصحة - أبو ظبي.');


// 19. «من سنة إلى سنتين» says one and two without a digit; «مرتين» alone does not say one.
ok('Normally acquired through one to two years of experience.',
   'تُكتسب عادة عبر خبرة من سنة إلى سنتين.');
no('Normally acquired through one to two years of experience.',
   'تُكتسب عادة عبر خبرة مرتين.');


// 20. A number split by a space is not repaired, it is held: "1 0+" is not 10 and "3 5" may be a range.
no('1 0+ Experience in Front Office Department', 'خبرة 10+ في قسم الاستقبال.');
no('3 5 years of experience.', 'خبرة من 3 إلى 5 سنوات.');
ok('10+ Experience in Front Office Department', 'خبرة 10+ في قسم الاستقبال.');


// 21. «الاثنين» is Monday, not the number two.
ok('Attend the Dubai office 4 days a week (Monday - Thursday).', 'الحضور إلى مكتب دبي 4 أيام في الأسبوع (من الاثنين إلى الخميس).');


// 22. «في كل مرة» is "every time", not a count; "one who" is a pronoun, not a one.
ok('Deliver an amazing guest experience every time.', 'تقديم تجربة ضيوف رائعة في كل مرة.');
ok('Tell the difference between a creator with big numbers and one who brings quality players.',
   'التمييز بين صانع محتوى بأرقام كبيرة وآخر يجذب لاعبين ذوي جودة.');
ok('Build it once and reuse globally.', 'بناء القدرات مرة واحدة وإعادة استخدامها عالميًا.');
no('Build it and reuse globally.', 'بناء القدرات مرة واحدة وإعادة استخدامها عالميًا.');


// 23. "one-to-one" means individual, not two ones.
ok('Conduct both group sessions and private one-to-one classes.', 'تقديم حصص جماعية وحصص خاصة فردية.');
no('Conduct 3 group sessions and private one-to-one classes.', 'تقديم حصص جماعية وحصص خاصة فردية.');


// 24. "at least one" and "once they are live": a count Arabic states without a numeral, and a
// conjunction that is not a count at all. Re-added after a rebase dropped these three assertions -
// the rules were in ar-titles.mjs and the tests that prove them were not, which is the wrong way round.
ok('Shipped at least one mobile or web product you can walk us through.',
   'أطلقت منتجًا أو ميزة على الهاتف أو الويب على الأقل يمكنك شرحها لنا.');
ok('Monitoring for drift once they are live.', 'مراقبة الانحراف بعد تشغيلها.');
no('Build the feature and ship it once.', 'بناء الميزة وإطلاقها مرتين.');


// 25. "single" is a count when Arabic says «واحدة», and a compound when Arabic says «موحّد».
ok('Consolidating them into a single comprehensive database.',
   'ودمجها في قاعدة بيانات شاملة واحدة تُعرض وتُصان.');
ok('Manage single sign-on across tenants.', 'إدارة الدخول الموحّد عبر المستأجرين.');
no('Manage single sign-on across tenants.', 'إدارة الدخول الموحّد عبر 3 مستأجرين.');


// 26. «one-to-ones» جمع، وهي اجتماعات فردية لا عدد. و«ين» في «المباشرين» جمع مذكر سالم لا مثنّى.
ok('Manage direct reports, including one-to-ones and reviews.',
   'إدارة المرؤوسين المباشرين والاجتماعات الفردية والمراجعات.');
ok('Arrange one on ones with each report.', 'ترتيب اجتماعات فردية مع كل مرؤوس.');
no('Give one extra day of leave.', 'منح يومين إضافيين من الإجازة.');


// 27. «100K» و«100 ألف» قيمة واحدة (الصف 7406)، و«1M» و«مليون» كذلك. والرابط الذي جاء من
// المصدر ليس ترميزًا (الصف 7558)، والرابط الذي لم يأتِ منه يبقى مرفوضًا.
ok('Target enterprises with $100K+ ACV potential.', 'استهداف المؤسسات بقيمة عقد سنوي محتملة 100 ألف دولار أو أكثر.');
no('Target enterprises with $100K+ ACV potential.', 'استهداف المؤسسات بقيمة 100 دولار.');
ok('Video overview: https://youtu.be/M-lW1rN0JUE', 'نظرة عامة بالفيديو: https://youtu.be/M-lW1rN0JUE');
no('Video overview', 'نظرة عامة: https://youtu.be/M-lW1rN0JUE');


// 28. «Pillar Two» اسم لقواعد الضريبة الدنيا، لا عدد: «الركيزة الثانية» صحيحة بلا رقم (8284-8286).
ok('Pillar Two (DMTT, IIR and UTPR) compliance and reporting', 'الالتزام بالركيزة الثانية (DMTT وIIR وUTPR) والتقارير عنها');
no('Pillar Two compliance and reporting.', 'الالتزام بالركيزة 3 والتقارير عنها.');


// 29. «two» و«B2B» في المصدر عددان يحملان القيمة 2، والعربية تكتب 2 مرتين: متساويان (10187).
ok('Minimum two years’ experience in B2B event sales.', 'خبرة لا تقل عن 2 سنوات في مبيعات فعاليات B2B.');
no('Two years of experience.', 'خبرة 2 و2 سنوات.');


// 30. «more than one» عدد لا ضمير (10557): «أكثر من واحد» تطابقه، ورقم زائد يبقى مرفوضًا.
ok('Hands on knowledge of Maximo, IFS or Hexagon EAM, ideally more than one', 'معرفة عملية بـMaximo أو IFS أو Hexagon EAM، ويفضل أكثر من واحد');
no('More than one year of experience.', 'أكثر من 3 سنوات خبرة.');


// 31. «single point of contact» تُحيَّد، و«واحدة» توكيد للمفرد لا رقم زائد (10770).
ok('Provide candidates with a single point of contact for any questions.', 'تزويد المرشحين بجهة اتصال واحدة لأي أسئلة.');
no('Provide candidates with a point of contact.', 'تزويد المرشحين بجهة اتصال 3.');


// 32. حرف سيريلي داخل اسم لاتيني (Netcracker) لا يُقرأ كلمة جديدة: المتشابهات تُوحَّد قبل المقارنة (11372).
ok('Provide timely technical support for Net\u0441racker applications.', 'تقديم دعم تقني لتطبيقات Netcracker.');
no('Provide support for Netcracker applications.', 'تقديم الدعم لتطبيقات NetcrackerX.');


// 33. «double diamond» اسم إطار، و«الماسة المزدوجة» اسمه العربي، لا عدد (11508).
ok('Advance knowledge of frameworks such as double diamond and design thinking.', 'معرفة متقدمة بأطر مثل الماسة المزدوجة والتفكير التصميمي.');
no('Work double shifts.', 'العمل في 3 ورديات.');


// 34. «50M» أمام كلمة ليست وحدة قياس: 50 مليون. و«5Mbps» تبقى وحدة لا رقمًا (11886).
ok('A product with 50M monthly visits', 'منتج يحقق 50 مليون زيارة شهريًا');
ok('Network speed of 5Mbps', 'سرعة شبكة 5Mbps');

console.log(`arabic-valid: ${n} assertions passed`);
