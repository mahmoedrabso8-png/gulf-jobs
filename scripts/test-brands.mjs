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

console.log('brands: 66 assertions, both directions, including the real rows from batches 35, 38, 39, 40, 41, 42 and 43');
