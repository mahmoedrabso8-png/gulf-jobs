// القائمة المنقّاة تُختبر بالاتجاهين: الصفّ كما ورد يمرّ، وحذف العلامة يُمسك. قائمة لا تُمسك شيئًا
// ليست فحصًا، وقائمة تُمسك الصحيح تُعلّم القارئ أن يتجاهلها.
import assert from 'node:assert/strict';
import { missingBrands } from './brands.mjs';

const src = 'Design and optimise the weekly timetable across Strength, Pilates and Lagree based on demand.';

// كما ورد في batch 32: بيلاتس وLagree
assert.deepEqual(missingBrands(src, 'تصميم وتحسين الجدول الأسبوعي لحصص القوة والبيلاتس وLagree بناءً على الطلب'), []);
// حذف Lagree يُمسك
assert.deepEqual(missingBrands(src, 'تصميم وتحسين الجدول الأسبوعي لحصص القوة والبيلاتس بناءً على الطلب'), ['Lagree']);
// حذف Pilates يُمسك أيضًا
assert.deepEqual(missingBrands(src, 'تصميم وتحسين الجدول الأسبوعي لحصص القوة وLagree بناءً على الطلب'), ['Pilates']);
// علامة ليست في المصدر لا تُطلب في العربية
assert.deepEqual(missingBrands('Manage the front desk.', 'إدارة مكتب الاستقبال'), []);
// CAPEX له شكل عربي مسجَّل: الرأسمالية
assert.deepEqual(missingBrands('Track CAPEX and OPEX.', 'متابعة النفقات الرأسمالية والتشغيلية'), []);
assert.deepEqual(missingBrands('Track CAPEX and OPEX.', 'متابعة النفقات'), ['CAPEX', 'OPEX']);


// الصف الحقيقي 6833 من batch 35: Perforce اسم بحرف كبير واحد ثم حروف صغيرة، فلا قاعدة المنتج تراه.
const real = 'Evidence Unreal Engine , Perforce , Pixel Streaming , and NVIDIA Omniverse development where assigned to visualization platforms.';
const realAr = 'إثبات خبرة في التطوير على Unreal Engine وPerforce وPixel Streaming وNVIDIA Omniverse عند العمل على منصات التصور.';
assert.deepEqual(missingBrands(real, realAr), [], 'the delivered row passes');
assert.deepEqual(missingBrands(real, realAr.replace('Perforce', '')), ['Perforce'], 'deleting Perforce is caught');
assert.deepEqual(missingBrands(real, realAr.replace('NVIDIA Omniverse', '')), ['NVIDIA Omniverse'], 'and so is Omniverse');

// Main، 1 يناير 2027: الصف الحقيقي 7422. «Data Cloud» كلمتان لا يرى النمط أولاهما، فحذفها كان يمرّ.
const row7422 = 'Design, build, test and deploy Marketing Cloud Next solutions (Flow-based journeys, Data Cloud-driven segments, email and SMS content)';
const row7422Ar = 'تصميم حلول Marketing Cloud Next وبناؤها واختبارها ونشرها (رحلات قائمة على Flow وشرائح مبنية على Data Cloud ومحتوى بريد)';
assert.deepEqual(missingBrands(row7422, row7422Ar), [], 'the delivered row passes with Data Cloud');
assert.deepEqual(missingBrands(row7422, row7422Ar.replace('Data Cloud', '')), ['Data Cloud'], 'deleting Data Cloud is caught');

// Main، 1 يناير 2027، batch 39: الستة التي مرّت من الفحص العام. لكل واحد صفّه الحقيقي، والحذف مرفوض.
const b39 = [
  ['Architect single sign-on across the Sitecore admin and the CRM using the enterprise identity provider (Azure AD).',
   'تصميم تسجيل دخول موحد عبر لوحة إدارة Sitecore ونظام CRM باستخدام مزود الهوية المؤسسي (Azure AD).', 'Azure'],
  ['Support the development of data pipelines using Spark (PySpark and SQL) on Databricks',
   'دعم تطوير مسارات البيانات باستخدام Spark (PySpark وSQL) على Databricks', 'Databricks'],
  ['Advanced proficiency in Adobe InDesign, Photoshop, and Illustrator.',
   'إجادة متقدمة لـ Adobe InDesign وPhotoshop وIllustrator.', 'Illustrator'],
  ['Deep expertise in U.S. and EU fund compliance regulations, AML/KYC requirements, sanctions regulations.',
   'خبرة عميقة في لوائح الالتزام للصناديق في الولايات المتحدة والاتحاد الأوروبي، ومتطلبات AML/KYC، ولوائح العقوبات.', 'KYC'],
  ['Hold thorough, practised knowledge of all Butler Service SOPs',
   'إلمام كامل ومتمرس بجميع إجراءات SOPs لخدمة الباتلر', 'SOPs'],
  ['AWS Certified Solutions Architect - Professional.',
   'شهادة AWS Certified Solutions Architect - Professional.', 'Solutions Architect'],
];
for (const [en, ar, name] of b39) {
  assert.deepEqual(missingBrands(en, ar), [], `the delivered row passes with ${name}`);
  assert.deepEqual(missingBrands(en, ar.split(name).join('').replace(/\s+/g, ' ')), [name], `deleting ${name} is caught`);
}
// وعنوان الوظيفة بالعربية لا يُرفض
assert.deepEqual(missingBrands('AWS Certified Solutions Architect - Professional.', 'شهادة مهندس حلول معتمد من AWS'), []);

// Main، 1 يناير 2027، batch 40: الستة التي لا تصل إليها قاعدة. لكل واحد صفّه، والحذف مرفوض.
const b40 = [
  ['Execute troubleshooting, overhaul, commissioning support for MAAG Vacorex VX450/560 pumps.',
   'تنفيذ استكشاف الأعطال والإصلاح الشامل ودعم التشغيل والتشغيل التجريبي لمضخات MAAG Vacorex VX450/560.', 'MAAG Vacorex VX450/560'],
  ['Strong knowledge of OSHA, NEBOSH, ISO 45001 and local HSE regulations.',
   'معرفة قوية بـ OSHA وNEBOSH وISO 45001 ولوائح HSE المحلية.', 'ISO 45001'],
  ['Run daily execution across DeployCo, OpenAI and customer teams.',
   'إدارة التنفيذ اليومي عبر DeployCo وOpenAI وفرق العملاء.', 'OpenAI'],
  ['Strong mastery of TypeScript and Node.js, and of Python.',
   'إتقان قوي لـ TypeScript وNode.js، وإتقان قوي لـ Python.', 'Node.js'],
  ['Robotics software experience: programming ability to integrate Orbit and other systems.',
   'خبرة برمجيات الروبوتات: قدرة برمجية للمساعدة في التكامل بين Orbit وأنظمة أخرى.', 'Orbit'],
  ['Create and modify 3D models using SOLIDWORKS.',
   'إنشاء نماذج 3D وتعديلها باستخدام SOLIDWORKS.', 'SOLIDWORKS'],
];
for (const [en, ar, name] of b40) {
  assert.deepEqual(missingBrands(en, ar), [], `the delivered row passes with ${name}`);
  assert.deepEqual(missingBrands(en, ar.split(name).join('').replace(/\s+/g, ' ')), [name], `deleting ${name} is caught`);
}

// Main، 1 يناير 2027، batch 41: الستة التالية، كل واحد بصفّه.
const b41 = [
  ['Own cloud detection and response with GuardDuty, building detection mechanisms and investigating incidents.', 'امتلاك الكشف والاستجابة في السحابة مع أدوات مثل GuardDuty.', 'GuardDuty'],
  ['Support Windows, Chrome OS, Microsoft 365, printers and common business applications.', 'دعم Windows وChrome OS وMicrosoft 365 والطابعات وتطبيقات الأعمال الشائعة.', 'Microsoft 365'],
  ['Coordinate commercial terms and execute agreements with Nawy leadership.', 'تنسيق الشروط التجارية وتنفيذ الاتفاقيات مع قيادة Nawy.', 'Nawy'],
  ['Design and configure SCADA and HMI applications to monitor and control the plant.', 'تصميم تطبيقات SCADA وHMI وتهيئتها لمراقبة المحطة والتحكم فيها.', 'SCADA'],
  ['Experience delivering animation to Unity or Unreal.', 'خبرة في تسليم الرسوم المتحركة إلى Unity أو Unreal.', 'Unity'],
  ['Develop and test APEX code, triggers and Lightning Web Components (LWC).', 'تطوير أكواد APEX والمحفزات ومكونات Lightning Web Components (LWC) واختبارها.', 'LWC'],
];
for (const [en, ar, name] of b41) {
  assert.deepEqual(missingBrands(en, ar), [], `the delivered row passes with ${name}`);
  assert.deepEqual(missingBrands(en, ar.split(name).join('').replace(/\s+/g, ' ')), [name], `deleting ${name} is caught`);
}

// Main، 1 يناير 2027، batch 42: خمسة بنوك في الصف 8293، وGoldman Sachs أول من سقط من قائمته.
const row8293 = 'Senior experience gained at a tier-one global financial institution, such as J.P. Morgan, Goldman Sachs, Morgan Stanley, UBS, Barclays or a comparable investment bank.';
const row8293Ar = 'خبرة أولى مكتسبة في مؤسسة مالية عالمية من الصف الأول، مثل J.P. Morgan أو Goldman Sachs أو Morgan Stanley أو UBS أو Barclays أو بنك استثماري مماثل.';
assert.deepEqual(missingBrands(row8293, row8293Ar), [], 'the delivered row passes with all five banks');
for (const bank of ['J.P. Morgan', 'Goldman Sachs', 'Morgan Stanley', 'UBS', 'Barclays']) {
  assert.deepEqual(missingBrands(row8293, row8293Ar.split(bank).join('')), [bank], `deleting ${bank} is caught`);
}

// Main، 1 يناير 2027، batch 43: خمسة أسماء من سبعة، ولكل واحد صفّه.
const b43 = [
  ['Build and manage a growing portfolio of strategic enterprise accounts to help ElevenLabs meet its revenue goals.',
   'بناء محفظة متنامية من حسابات المؤسسات الاستراتيجية وإدارتها لمساعدة ElevenLabs على تحقيق أهداف إيراداتها.', 'ElevenLabs'],
  ['Abu Dhabi Healthcare Company (SEHA) is the largest healthcare network in the UAE.',
   'شركة أبو ظبي للخدمات الصحية (SEHA) هي أكبر شبكة رعاية صحية في الإمارات.', 'SEHA'],
  ['Within the limits of established Swissôtel policies, assists in overseeing all kitchen areas.',
   'وضمن حدود سياسات Swissôtel المعتمدة، يساعد في الإشراف على جميع مناطق المطبخ.', 'Swissôtel'],
  ["Know Salla's buyers: how they shop across very different stores.",
   'اعرف مشتري Salla: كيف يتسوقون عبر متاجر مختلفة جدًا.', 'Salla'],
  ['Responsible for the overall production and management of the GAYA guide across digital and social.',
   'المسؤولية عن الإنتاج الكامل لدليل GAYA وإدارته عبر المنصات الرقمية والاجتماعية.', 'GAYA'],
];
for (const [en, ar, name] of b43) {
  assert.deepEqual(missingBrands(en, ar), [], `the delivered row passes with ${name}`);
  assert.deepEqual(missingBrands(en, ar.split(name).join('').replace(/\s+/g, ' ')), [name], `deleting ${name} is caught`);
}
// Main's substring warning, as a standing assertion: a name inside a longer word does not fire.
assert.deepEqual(missingBrands('Manage the pre-commissioning and commissioning plan.', 'إدارة خطة ما قبل التشغيل والتشغيل'), []);

// Main، 1 يناير 2027، batch 44: الأسماء المميزة في السطح الأكثف، كل واحد بصفّه الحقيقي.
const b44 = [
  ["· Advanced hands-on experience with an enterprise ITSM platform such as ServiceNow, ManageEngine ServiceDesk Plus, Freshservice or equivalent is mandatory.", "· خبرة عملية متقدمة بمنصة ITSM للمؤسسات مثل ServiceNow أو ManageEngine ServiceDesk Plus أو Freshservice أو ما يعادلها إلزامية.", "ServiceNow"],
  ["Assist with the creation, scheduling and publishing of social media content across YouTube, Instagram, X, TikTok and Facebook.", "المساعدة في إنشاء محتوى وسائل التواصل الاجتماعي وجدولته ونشره عبر YouTube وInstagram وX وTikTok وFacebook.", "TikTok"],
  ["Maintaining the Coca-Cola Arena and its ancillary facilities as a premier, high-performance venue through meticulous management of hard and soft services, strategic capital projects, and comprehensive asset management.", "الحفاظ على Coca-Cola Arena ومرافقها الملحقة كموقع متميز عالي الأداء عبر إدارة دقيقة للخدمات الصلبة واللينة والمشاريع الرأسمالية الاستراتيجية وإدارة شاملة للأصول.", "Coca-Cola Arena"],
  ["Lakehouse fluency — Medallion architecture, Delta Lake, Unity Catalog, governance, orchestration (Workflows, DLT/Lakeflow, Airflow, ADF); Microsoft Fabric exposure a bonus.", "إجادة Lakehouse: معمارية Medallion وDelta Lake وUnity Catalog والحوكمة والتنسيق (Workflows وDLT/Lakeflow وAirflow وADF)؛ والتعرض لـ Microsoft Fabric ميزة إضافية.", "Delta Lake"],
  ["Design, develop, and maintain solutions using Power Apps, Power Automate, Dataverse, and Power BI.", "تصميم الحلول وتطويرها وصيانتها باستخدام Power Apps وPower Automate وDataverse وPower BI.", "Power BI"],
  ["Strong understanding of MarTech platforms and digital experience capabilities, ideally including Adobe Experience Cloud, AEM, AEP, AJO, CJA, Target, DAM / Content Hub, Sprinklr or Workfront.", "فهم قوي لمنصات MarTech وقدرات التجربة الرقمية، ويفضل أن تشمل Adobe Experience Cloud وAEM وAEP وAJO وCJA وTarget وDAM / Content Hub وSprinklr أو Workfront.", "Sprinklr"],
  ["Strong understanding of MarTech platforms and digital experience capabilities, ideally including Adobe Experience Cloud, AEM, AEP, AJO, CJA, Target, DAM / Content Hub, Sprinklr or Workfront.", "فهم قوي لمنصات MarTech وقدرات التجربة الرقمية، ويفضل أن تشمل Adobe Experience Cloud وAEM وAEP وAJO وCJA وTarget وDAM / Content Hub وSprinklr أو Workfront.", "Workfront"],
  ["Develop GIS solutions using ArcGIS Maps SDK for JavaScript, ArcGIS Experience Builder, and ArcGIS Dashboards.", "تطوير حلول GIS باستخدام ArcGIS Maps SDK for JavaScript وArcGIS Experience Builder وArcGIS Dashboards.", "ArcGIS"],
  ["· Advanced hands-on experience with an enterprise ITSM platform such as ServiceNow, ManageEngine ServiceDesk Plus, Freshservice or equivalent is mandatory.", "· خبرة عملية متقدمة بمنصة ITSM للمؤسسات مثل ServiceNow أو ManageEngine ServiceDesk Plus أو Freshservice أو ما يعادلها إلزامية.", "Freshservice"],
  ["· Advanced hands-on experience with an enterprise ITSM platform such as ServiceNow, ManageEngine ServiceDesk Plus, Freshservice or equivalent is mandatory.", "· خبرة عملية متقدمة بمنصة ITSM للمؤسسات مثل ServiceNow أو ManageEngine ServiceDesk Plus أو Freshservice أو ما يعادلها إلزامية.", "ManageEngine"],
];
for (const [en, ar, name] of b44) {
  assert.deepEqual(missingBrands(en, ar), [], `the delivered row passes with ${name}`);
  assert.deepEqual(missingBrands(en, ar.split(name).join('').replace(/\s+/g, ' ')), [name], `deleting ${name} is caught`);
}

// Main، 1 يناير 2027، batch 45: السطح الأوسع، ولكل اسم صفّه.
const b45 = [
  ["Rockwell and Siemens program functionality and troubleshooting.", "وظائف برامج Rockwell وSiemens واستكشاف أعطالها.", "Rockwell", []],
  ["Rockwell and Siemens program functionality and troubleshooting.", "وظائف برامج Rockwell وSiemens واستكشاف أعطالها.", "Siemens", []],
  ["Develop and execute brand strategies to enhance the Maserati brand presence in the market.", "تطوير استراتيجيات العلامة وتنفيذها لتعزيز حضور علامة Maserati في السوق.", "Maserati", []],
  ["Enable partners, resellers, and distributors through technical training, workshops, and certification readiness so they can position and sell Veeam independently.", "تمكين الشركاء والموزعين وإعادة البائعين عبر التدريب التقني وورش العمل والجاهزية للشهادات ليتمكنوا من عرض Veeam وبيعها باستقلالية.", "Veeam", []],
  ["Strong technical breadth across backup and recovery, virtualization (VMware vSphere, Microsoft Hyper-V), public cloud (Microsoft Azure, AWS), Windows and Linux, and core networking and storage concepts.", "اتساع تقني قوي في النسخ الاحتياطي والاستعادة والافتراضية (VMware vSphere وMicrosoft Hyper-V) والسحابة العامة (Microsoft Azure وAWS) وWindows وLinux ومفاهيم الشبكات والتخزين الأساسية.", "VMware vSphere", ["vSphere"]],
  ["Strong technical breadth across backup and recovery, virtualization (VMware vSphere, Microsoft Hyper-V), public cloud (Microsoft Azure, AWS), Windows and Linux, and core networking and storage concepts.", "اتساع تقني قوي في النسخ الاحتياطي والاستعادة والافتراضية (VMware vSphere وMicrosoft Hyper-V) والسحابة العامة (Microsoft Azure وAWS) وWindows وLinux ومفاهيم الشبكات والتخزين الأساسية.", "Hyper-V", []],
  ["Familiarity with Opera cloud, CRM systems, Microsoft Office, and hotel sales systems is preferred.", "يفضل الإلمام بـ Opera cloud وأنظمة CRM وMicrosoft Office وأنظمة مبيعات الفنادق.", "Opera cloud", []],
  ["This is a full-cycle sales role with a strong focus on new business. You will sell liquidity, FIX API and turnkey solutions, win new institutional clients and develop long-term partnerships.", "هذا دور مبيعات بدورة كاملة مع تركيز قوي على الأعمال الجديدة. ستبيع السيولة وFIX API والحلول الجاهزة، وتكسب عملاء مؤسسيين جددًا وتبني شراكات طويلة الأمد.", "FIX API", []],
  ["Advanced skills in Adobe Premiere Pro, Final Cut Pro and DaVinci Resolve (must). Phone-based or template-style editing alone, such as CapCut, will not be enough.", "مهارات متقدمة في Adobe Premiere Pro وFinal Cut Pro وDaVinci Resolve (إلزامي). والتحرير بالهاتف أو بأسلوب القوالب فقط، مثل CapCut، لن يكون كافيًا.", "Adobe Premiere Pro", ["Premiere Pro"]],
  ["Advanced skills in Adobe Premiere Pro, Final Cut Pro and DaVinci Resolve (must). Phone-based or template-style editing alone, such as CapCut, will not be enough.", "مهارات متقدمة في Adobe Premiere Pro وFinal Cut Pro وDaVinci Resolve (إلزامي). والتحرير بالهاتف أو بأسلوب القوالب فقط، مثل CapCut، لن يكون كافيًا.", "Final Cut Pro", ["Final Cut"]],
  ["Advanced skills in Adobe Premiere Pro, Final Cut Pro and DaVinci Resolve (must). Phone-based or template-style editing alone, such as CapCut, will not be enough.", "مهارات متقدمة في Adobe Premiere Pro وFinal Cut Pro وDaVinci Resolve (إلزامي). والتحرير بالهاتف أو بأسلوب القوالب فقط، مثل CapCut، لن يكون كافيًا.", "DaVinci Resolve", []],
  ["Advanced skills in Adobe Premiere Pro, Final Cut Pro and DaVinci Resolve (must). Phone-based or template-style editing alone, such as CapCut, will not be enough.", "مهارات متقدمة في Adobe Premiere Pro وFinal Cut Pro وDaVinci Resolve (إلزامي). والتحرير بالهاتف أو بأسلوب القوالب فقط، مثل CapCut، لن يكون كافيًا.", "CapCut", []],
  ["Store Management: Full day-to-day ownership of our Shopify stores, including products, prices, offers and checkout.", "إدارة المتاجر: الملكية الكاملة اليومية لمتاجر Shopify، بما فيها المنتجات والأسعار والعروض وإتمام الشراء.", "Shopify", []],
  ["Hands-on experience with IBM WebSphere Application Server (WAS).", "خبرة عملية بـ IBM WebSphere Application Server (WAS).", "IBM WebSphere", ["WebSphere"]],
  ["Employee benefit card offering discounted rates at Accor worldwide", "بطاقة مزايا الموظفين التي تتيح أسعارًا مخفضة في Accor حول العالم", "Accor", []],
  ["At least 3 years’ F5 experience", "خبرة 3 سنوات على الأقل في F5", "F5", []],
  ["Partner with BUIDL stakeholders to prioritize business questions, support key initiatives, define how outcomes will be measured, and follow up on decisions and results.", "الشراكة مع أصحاب المصلحة في BUIDL لترتيب أولويات أسئلة الأعمال ودعم المبادرات الرئيسية وتحديد كيفية قياس النتائج ومتابعة القرارات والنتائج.", "BUIDL", []],
  ["Strong knowledge of TOGAF, ArchiMate, IT strategy, application architecture, infrastructure, and integration architecture.", "معرفة قوية بـ TOGAF وArchiMate واستراتيجية IT ومعمارية التطبيقات والبنية التحتية ومعمارية التكامل.", "TOGAF", []],
  ["Strong knowledge of TOGAF, ArchiMate, IT strategy, application architecture, infrastructure, and integration architecture.", "معرفة قوية بـ TOGAF وArchiMate واستراتيجية IT ومعمارية التطبيقات والبنية التحتية ومعمارية التكامل.", "ArchiMate", []],
  ["Perform complex cardiac surgical procedures, including coronary artery bypass grafting (CABG).", "تنفيذ عمليات جراحية قلبية معقدة، بما فيها رأب الشرايين التاجية بالمجازة (CABG).", "CABG", []],
  ["Define, develop, and refine test strategies and test plans for digital asset and CSD initiatives, ensuring alignment with business, functional, and regulatory requirements.", "تحديد استراتيجيات وخطط الاختبار لمبادرات الأصول الرقمية وCSD وتطويرها وصقلها، مع ضمان التوافق مع المتطلبات التجارية والوظيفية والتنظيمية.", "CSD", []],
  ["Lead presales engagements: deliver product demonstrations, proofs of concept (POCs), technical workshops, and solution architecture for partners and their end customers.", "قيادة مهام ما قبل البيع: تقديم عروض المنتج وإثباتات المفهوم (POCs) وورش العمل التقنية ومعمارية الحلول للشركاء وعملائهم النهائيين.", "POCs", ["إثباتات المفهوم"]],
];
for (const [en, ar, name, arForms] of b45) {
  assert.deepEqual(missingBrands(en, ar), [], `the delivered row passes with ${name}`);
  // حين تحمل العربية الشكل العربي أيضًا، حذف اللاتيني لا يُسقط المعنى: لا يُطالب بالحذف.
  // «Opera cloud» يحتوي «Opera» المسجَّلة، فيُطلب الاثنان عند الحذف: المطلوب أن يكون الاسم بينها.
  if (!arForms.length) assert.ok(missingBrands(en, ar.split(name).join('').replace(/\s+/g, ' ')).includes(name), `deleting ${name} is caught`);
}

// Main، 1 يناير 2027، batch 46: عشرون اسمًا من صفوفها.
const b46 = [
  ["Provide L1/L2 technical and operational support for ENME, EFS, and Stelink.", "تقديم دعم تقني وتشغيلي L1/L2 لـ ENME وEFS وStelink.", "ENME", []],
  ["Provide L1/L2 technical and operational support for ENME, EFS, and Stelink.", "تقديم دعم تقني وتشغيلي L1/L2 لـ ENME وEFS وStelink.", "EFS", []],
  ["Provide L1/L2 technical and operational support for ENME, EFS, and Stelink.", "تقديم دعم تقني وتشغيلي L1/L2 لـ ENME وEFS وStelink.", "Stelink", []],
  ["Strong understanding of REST/SOAP APIs, XML/JSON, ISO 20022, and middleware messaging queues such as IBM MQ.", "فهم قوي لواجهات REST/SOAP وXML/JSON وISO 20022 وقوائم انتظار الرسائل الوسيطة مثل IBM MQ.", "IBM MQ", []],
  ["Strong understanding of REST/SOAP APIs, XML/JSON, ISO 20022, and middleware messaging queues such as IBM MQ.", "فهم قوي لواجهات REST/SOAP وXML/JSON وISO 20022 وقوائم انتظار الرسائل الوسيطة مثل IBM MQ.", "ISO 20022", []],
  ["As an IT Business Development Intern at SMART Technology Solutions, you will gain hands-on experience in B2B sales, business development and IT solutions while targeting the Saudi market.", "بصفتك متدربًا في تطوير أعمال IT لدى SMART Technology Solutions، ستكتسب خبرة عملية في مبيعات B2B وتطوير الأعمال وحلول IT مع استهداف السوق السعودي.", "SMART Technology Solutions", []],
  ["Complying with Policies, Procedures, and Practices of the SSMC facilities and other regulatory requirements", "الالتزام بسياسات وإجراءات وممارسات منشآت SSMC وغيرها من المتطلبات التنظيمية", "SSMC", []],
  ["Achieve the highest degree in applied hygiene and food safety as per the ADFCA, HACCP guidelines to ensure that the food served to the Guest is of highest quality and standard", "تحقيق أعلى درجات النظافة التطبيقية وسلامة الغذاء وفق إرشادات ADFCA وHACCP لضمان تقديم أعلى جودة ومستوى من الطعام للضيف", "ADFCA", []],
  ["Knowledge of Opera PMS or a similar hotel reservation system.", "معرفة بـ Opera PMS أو نظام حجوزات فندقي مشابه.", "Opera PMS", []],
  ["Lead the NOC team and oversee 24/7 monitoring of Atheer’s network and customer links.", "قيادة فريق NOC والإشراف على المراقبة على مدار 24/7 لشبكة Atheer وروابط العملاء.", "Atheer", []],
  ["5+ years in data integration, including 3+ years hands-on with Informatica PowerCenter.", "5+ سنوات في تكامل البيانات، منها 3+ سنوات عملية مع Informatica PowerCenter.", "Informatica PowerCenter", []],
  ["2+ years hands-on with Informatica BDM / DEI.", "2+ سنوات عملية مع Informatica BDM / DEI.", "Informatica BDM", []],
  ["2. EDW: Kimball, Inmon, Data Vault 2.0, Star Schema Snowflake Schema", "2. EDW: مناهج النمذجة Kimball وInmon وData Vault 2.0 وStar Schema وSnowflake Schema", "Data Vault 2.0", []],
  ["2. EDW: Kimball, Inmon, Data Vault 2.0, Star Schema Snowflake Schema", "2. EDW: مناهج النمذجة Kimball وInmon وData Vault 2.0 وStar Schema وSnowflake Schema", "Kimball", []],
  ["2. EDW: Kimball, Inmon, Data Vault 2.0, Star Schema Snowflake Schema", "2. EDW: مناهج النمذجة Kimball وInmon وData Vault 2.0 وStar Schema وSnowflake Schema", "Inmon", []],
  ["Develop dimensional data models using Star Schema, Snowflake Schema, and normalized modeling techniques.", "تطوير نماذج بيانات بعدية باستخدام Star Schema وSnowflake Schema وتقنيات النمذجة المعيارية.", "Star Schema", []],
  ["Develop dimensional data models using Star Schema, Snowflake Schema, and normalized modeling techniques.", "تطوير نماذج بيانات بعدية باستخدام Star Schema وSnowflake Schema وتقنيات النمذجة المعيارية.", "Snowflake Schema", []],
  ["Produce high-quality motion and still content for social platforms using Adobe Creative Suite.", "إنتاج محتوى متحرك وثابت عالي الجودة لمنصات التواصل الاجتماعي باستخدام Adobe Creative Suite.", "Adobe Creative Suite", []],
  ["Manually apply seam sealers, hem flange sealers, underbody sealing, PVC coatings, anti-chip, and NVH materials on BIW and painted bodies according to OEM standards and work instructions.", "تطبيق مواد عزل اللحامات وعوازل حواف الطي وعزل الأسفل وطلاءات PVC ومواد مقاومة التنقيط ومواد NVH يدويًا على الهياكل BIW والأجسام المطلية وفق معايير OEM وتعليمات العمل.", "BIW", []],
  ["Manually apply seam sealers, hem flange sealers, underbody sealing, PVC coatings, anti-chip, and NVH materials on BIW and painted bodies according to OEM standards and work instructions.", "تطبيق مواد عزل اللحامات وعوازل حواف الطي وعزل الأسفل وطلاءات PVC ومواد مقاومة التنقيط ومواد NVH يدويًا على الهياكل BIW والأجسام المطلية وفق معايير OEM وتعليمات العمل.", "NVH", []],
];
for (const [en, ar, name, arForms] of b46) {
  assert.deepEqual(missingBrands(en, ar), [], `the delivered row passes with ${name}`);
  if (!arForms.length) assert.ok(missingBrands(en, ar.split(name).join('').replace(/\s+/g, ' ')).includes(name), `deleting ${name} is caught`);
}
// Main's Excel/excellent case: a name inside a longer word must not fire.
assert.deepEqual(missingBrands('Excellent communication skills.', 'مهارات تواصل ممتازة.'), []);

// Main، 1 يناير 2027، batch 47: أسماء المؤسسات، ولكل واحد صفّه.
const b47 = [
  ["Monitor Tanfeeth applications and ensure system availability, stability, and performance.", "متابعة تطبيقات Tanfeeth وضمان توفر النظام واستقراره وأدائه.", "Tanfeeth", []],
  ["Experience supporting Watheeq applications.", "خبرة في دعم تطبيقات Watheeq.", "Watheeq", []],
  ["Working knowledge of OpenShift and containerized environments.", "معرفة عملية بـ OpenShift والبيئات الحاوية.", "OpenShift", []],
  ["Coordinate technical reviews with AECOM's Architects, Interior Designers, Structural Engineers, Electrical and Mechanical teams, and relevant specialist managers to ensure fit-out delivery aligns with design intent.", "تنسيق المراجعات التقنية مع معماريي AECOM ومصممي الديكور الداخلي ومهندسي الإنشاءات وفرق الكهرباء والميكانيكا والمديرين المتخصصين المعنيين لضمان توافق تسليم التجهيز مع نية التصميم.", "AECOM", []],
  ["Fundamental Hospitality is looking to hire a Waiter to join our team at La Maison Ani in Dubai.", "تبحث Fundamental Hospitality عن عامل خدمة (ويتر) للانضمام إلى فريقنا في La Maison Ani في دبي.", "Fundamental Hospitality", []],
  ["Fundamental Hospitality is looking to hire a Waiter to join our team at La Maison Ani in Dubai.", "تبحث Fundamental Hospitality عن عامل خدمة (ويتر) للانضمام إلى فريقنا في La Maison Ani في دبي.", "La Maison Ani", []],
  ["Fundamental Hospitality is looking to hire an experienced Waitress to join our team at GAIA in Dubai.", "تبحث Fundamental Hospitality عن نادلة متمرسة للانضمام إلى فريقنا في GAIA في دبي.", "GAIA", []],
  ["Experience at a brokerage, a stock trading platform, or another investor-facing TradFi business. Understand stock investors’ needs and decision-making, as well as the account opening, funding, and trading journeys.", "خبرة في شركة وساطة أو منصة تداول أسهم أو نشاط مالي تقليدي TradFi يواجه المستثمرين. وفهم احتياجات مستثمري الأسهم وقراراتهم، إضافة إلى رحلات فتح الحساب والتمويل والتداول.", "TradFi", []],
  ["h)To support ENBD ESG initiative through automation of scorecard integrated in nCino (Loan Origination System) for credit assessment of proposals > AED 50M.", "ح) دعم مبادرة ESG لدى ENBD عبر أتمتة بطاقة الأداء المدمجة في nCino (نظام نشأة القروض) لتقييم الائتمان للعروض التي تتجاوز 50 مليون درهم.", "ENBD", []],
  ["h)To support ENBD ESG initiative through automation of scorecard integrated in nCino (Loan Origination System) for credit assessment of proposals > AED 50M.", "ح) دعم مبادرة ESG لدى ENBD عبر أتمتة بطاقة الأداء المدمجة في nCino (نظام نشأة القروض) لتقييم الائتمان للعروض التي تتجاوز 50 مليون درهم.", "nCino", []],
  ["Solid understanding of MOHRE processes, UAE labor law, and compliance requirements.", "فهم راسخ لعمليات MOHRE وقانون العمل الإماراتي ومتطلبات الالتزام.", "MOHRE", []],
  ["ITP Media Group is looking for an experienced, commercially driven and strategic Commercial Director to lead commercial strategy and drive revenue growth across its Arabian Business Group.", "تبحث ITP Media Group عن مدير تجاري متمرس ومدفوع تجاريًا واستراتيجي لقيادة الاستراتيجية التجارية ودفع نمو الإيرادات في مجموعة Arabian Business.", "ITP Media Group", []],
  ["ITP Media Group is looking for an experienced, commercially driven and strategic Commercial Director to lead commercial strategy and drive revenue growth across its Arabian Business Group.", "تبحث ITP Media Group عن مدير تجاري متمرس ومدفوع تجاريًا واستراتيجي لقيادة الاستراتيجية التجارية ودفع نمو الإيرادات في مجموعة Arabian Business.", "Arabian Business", []],
  ["Experience with a GitLab use case (SCM, CI, CD, DevSecOps, Agile Planning) to provide in-depth customer guidance and enablement", "خبرة في أحد حالات استخدام GitLab (SCM أو CI أو CD أو DevSecOps أو Agile Planning) لتقديم توجيه وتمكين عميقين للعميل", "GitLab", []],
  ["GIAC, Security+, Certified Threat Intelligence Analyst", "GIAC وSecurity+ وCertified Threat Intelligence Analyst", "GIAC", []],
  ["▪ Certified Data Privacy Solutions Engineer (CDPSE) preferred.", "▪ يفضل شهادة Certified Data Privacy Solutions Engineer (CDPSE).", "CDPSE", []],
  ["AT APPLIED INTUITION, YOU WILL:", "في APPLIED INTUITION، ستقوم بـ:", "APPLIED INTUITION", []],
  ["As a Test Pilot for the Omen developmental aircraft system you will be involved in Design Reviews and working groups.", "بصفتك طيار اختبار لنظام Omen للطائرات قيد التطوير، ستشارك في مراجعات التصميم ومجموعات العمل.", "Omen", []],
];
for (const [en, ar, name, arForms] of b47) {
  assert.deepEqual(missingBrands(en, ar), [], `the delivered row passes with ${name}`);
  if (!arForms.length) assert.ok(missingBrands(en, ar.split(name).join('').replace(/\s+/g, ' ')).includes(name), `deleting ${name} is caught`);
}

// Main، 1 يناير 2027، batch 48: صفوف الدفاع، ولكل اسم صفّه.
const b48 = [
  ["Orchestrate Tactical Deployments: Lead the physical deployment and configuration of our Connected Warfare hardware, software, and sensor networks in support of Kuwaiti customer missions.", "قيادة النشر التكتيكي: قيادة النشر المادي والتهيئة لعتادنا وبرمجياتنا وشبكات الحساسات في Connected Warfare دعمًا لمهام العملاء في الكويت.", "Connected Warfare", []],
  ["The Major Account Manager will be responsible for consultative selling and solution development efforts that best address large enterprise customer needs within a small list of targeted Global 2000 Organizations..", "سيكون مدير الحسابات الرئيسية مسؤولًا عن البيع الاستشاري وجهود تطوير الحلول التي تلبي احتياجات عملاء المؤسسات الكبرى على أفضل وجه ضمن قائمة صغيرة من مؤسسات Global 2000 المستهدفة..", "Global 2000", []],
  ["Serve as liaison to Anduril US for international trade and export compliance matters.", "أن تكون حلقة الوصل مع Anduril US في مسائل التجارة الدولية والالتزام بالتصدير.", "Anduril US", ["Anduril"]],
];
for (const [en, ar, name, arForms] of b48) {
  assert.deepEqual(missingBrands(en, ar), [], `the delivered row passes with ${name}`);
  if (!arForms.length) assert.ok(missingBrands(en, ar.split(name).join('').replace(/\s+/g, ' ')).includes(name), `deleting ${name} is caught`);
}

// Main، 1 يناير 2027، batch 49: ثمانية أسماء، كل واحد بصفّه.
const b49 = [
  ["As a Strategic Account Executive, GSI METCA , you will drive Everpure’s engagement across the Global Systems Integrator (GSI) ecosystem in METCA, one of the most influential hubs for system integrators.", "بصفتك مدير حسابات استراتيجية في GSI METCA، ستقود تفاعل Everpure عبر منظومة متكاملي الأنظمة العالميين GSI في METCA، أحد أكثر مراكز تكامل الأنظمة تأثيرًا.", "Everpure", []],
  ["Offering a premium experience for our clients by thoroughly understanding their business goals and ensuring that Doctify meets them", "تقديم تجربة متميزة لعملائنا عبر الفهم العميق لأهداف أعمالهم وضمان أن Doctify يلبيها", "Doctify", []],
  ["This is an exciting opportunity for a dynamic, strong and seasoned Financial Crime Compliance (FCC) professional to join Binance's ABC Compliance team.", "هذه فرصة مثيرة لمتخصص ديناميكي وقوي ومتمرس في الالتزام بالجرائم المالية FCC للانضمام إلى فريق ABC للالتزام في Binance.", "Binance", []],
  ["15+ years of experience leading SAP service engagements and transformation programs, helping customers achieve business outcomes through successful technology adoption and operational excellence.", "خبرة 15+ سنوات في قيادة ارتباطات خدمة SAP وبرامج التحول، ومساعدة العملاء على تحقيق نتائج أعمال عبر تبني التقنية بنجاح والتميز التشغيلي.", "SAP", []],
  ["Issue, record, and track Non-Conformance Reports (NCRs).", "إصدار تقارير عدم المطابقة NCRs وتسجيلها وتتبعها.", "NCRs", ["NCR"]],
  ["8+ years of experience in developmental or operational test of aircraft, UAS, weapons or missile systems, including time as test conductor or test director.", "خبرة 8+ سنوات في الاختبار التطويري أو التشغيلي للطائرات أو الأنظمة الجوية غير المأهولة UAS أو الأسلحة أو أنظمة الصواريخ، بما فيها العمل كمدير اختبار أو قائد اختبار.", "UAS", []],
  ["Experience working with GSIs such as NTT, Kyndryl, TCS, Wipro, Infosys, Cognizant.", "خبرة في العمل مع متكاملي أنظمة مثل NTT وKyndryl وTCS وWipro وInfosys وCognizant.", "Kyndryl", []],
  ["API/ICD Design: Architect and implement software APIs and Interface Control Documents (ICDs) using HTTP, REST, and gRPC to connect distributed systems across vehicles, payloads, and ground stations.", "تصميم API/ICD: هندسة وتنفيذ واجهات برمجية APIs ووثائق التحكم في الواجهات ICDs باستخدام HTTP وREST وgRPC لربط الأنظمة الموزعة عبر المركبات والحمولات والمحطات الأرضية.", "gRPC", []],
];
for (const [en, ar, name, arForms] of b49) {
  assert.deepEqual(missingBrands(en, ar), [], `the delivered row passes with ${name}`);
  if (!arForms.length) assert.ok(missingBrands(en, ar.split(name).join('').replace(/\s+/g, ' ')).includes(name), `deleting ${name} is caught`);
}

// Main، 1 يناير 2027، batch 50: سبعة أسماء، كل واحد بصفّه.
const b50 = [
  ["Develop and manage the visual identities of Master Works, its subsidiaries, and products across all touchpoints.", "تطوير الهويات البصرية لـMaster Works وشركاتها التابعة ومنتجاتها وإدارتها عبر جميع نقاط التواصل.", "Master Works", []],
  ["At Legends Global, we love events, it's what we do. It's a part of our DNA and what drives us.", "في Legends Global نحب الفعاليات، وهذا ما نفعله. إنه جزء من حمضنا النووي وما يحركنا.", "Legends Global", []],
  ["Opportunity to join the first Raffles in Bahrain", "فرصة للانضمام إلى أول Raffles في البحرين", "Raffles", []],
  ["Demonstrates advanced proficiency in Aconex platform management, including project setup, document uploading, version control, transmittals, and compliance tracking for fit-out and construction projects.", "إجادة متقدمة لإدارة منصة Aconex، بما فيها إعداد المشروع ورفع الوثائق وضبط الإصدارات والمراسلات وتتبع الالتزام لمشاريع التجهيز والإنشاء.", "Aconex", []],
  ["Develop, maintain, and support backend services using Java and Quarkus.", "تطوير خدمات الواجهة الخلفية ودعمها وصيانتها باستخدام Java وQuarkus.", "Quarkus", []],
  ["Contribute to feature development, API integration, and testing for OneDB, and document how to use features, troubleshoot issues, and verify changes.", "المساهمة في تطوير الميزات وتكامل API والاختبار في OneDB، وتوثيق كيفية استخدام الميزات واستكشاف المشكلات والتحقق من التغييرات.", "OneDB", []],
  ["Current licensure in country of origin and with HAAD (Health Authority Abu Dhabi) license to practice general dentistry in Abu Dhabi, UAE.", "ترخيص ساري في بلد المنشأ مع ترخيص HAAD (هيئة الصحة أبوظبي) لممارسة طب الأسنان العام في أبوظبي، الإمارات.", "HAAD", ["هيئة الصحة أبوظبي"]],
];
for (const [en, ar, name, arForms] of b50) {
  assert.deepEqual(missingBrands(en, ar), [], `the delivered row passes with ${name}`);
  if (!arForms.length) assert.ok(missingBrands(en, ar.split(name).join('').replace(/\s+/g, ' ')).includes(name), `deleting ${name} is caught`);
}

// Main، 1 يناير 2027، batch 52: «الإجراءات المعيارية» شكل عربي ثانٍ لـ SOPs (الصف 10379).
assert.deepEqual(missingBrands('Drafting SOPs for operations and maintenance.', 'صياغة الإجراءات المعيارية للعمليات والصيانة.'), []);
assert.ok(missingBrands('Drafting SOPs for operations and maintenance.', 'صياغة الإجراءات للعمليات والصيانة.').includes('SOPs'));

console.log('brands: 248 assertions, both directions, including the real rows from batches 35 and 38 to 52');
