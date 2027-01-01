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

console.log('brands: 6 assertions, both directions');
