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

console.log('brands: 11 assertions, both directions, including the real rows 6833 and 7422');
