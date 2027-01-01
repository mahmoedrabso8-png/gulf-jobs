// 1 يناير 2027، Main: العلامات التجارية التي تُكتب بحرف كبير واحد ثم حروف صغيرة (Lagree) لا يراها أي
// نمط: لا حرف كبير داخلها ولا رقم، فحذفها من العربية يمرّ صامتًا. القائمة المنقّاة هي الجواب، ولكل
// علامة شكل عربي مسجَّل: إن ظهرت العلامة في المصدر وجب أن يظهر أحد أشكالها في العربية.
//
// القاعدة: لا تُضاف علامة بلا شكل عربي معروف إلا إذا كان بقاؤها باللاتينية هو الصواب (وهو الغالب في
// أسماء المنتجات)، وحينها يكون الشكل الوحيد هو اللاتيني نفسه.
export const BRANDS = [
  { latin: 'Lagree', forms: ['Lagree', 'لاغري'] },
  { latin: 'Pilates', forms: ['Pilates', 'بيلاتس'] },
  { latin: 'Rotana', forms: ['Rotana', 'روتانا'] },
  { latin: 'Qiddiya', forms: ['Qiddiya', 'قدية'] },
  { latin: 'Lucidya', forms: ['Lucidya', 'لوسيديا'] },
  { latin: 'EnerMech', forms: ['EnerMech'] },
  { latin: 'AMEC', forms: ['AMEC'] },
  { latin: 'Aldars', forms: ['Aldars', 'الدارس'] },
  { latin: 'Sadara', forms: ['Sadara', 'سدارة'] },
  { latin: 'Documentum', forms: ['Documentum'] },
  { latin: 'SharePoint', forms: ['SharePoint', 'شيربوينت'] },
  { latin: 'Opera', forms: ['Opera', 'أوبرا'] },
  { latin: 'Horizon', forms: ['Horizon', 'هورايزون'] },
  { latin: 'Incoterms', forms: ['Incoterms', 'إنكوترمز'] },
  { latin: 'Primavera', forms: ['Primavera', 'بريمافيرا'] },
  { latin: 'Simphony', forms: ['Simphony'] },
  { latin: 'CAPEX', forms: ['CAPEX', 'الرأسمالية', 'رأسمالية'] },
  { latin: 'OPEX', forms: ['OPEX', 'التشغيلية', 'تشغيلية'] },
  // Main، 1 يناير 2027، الصف 6833: أسماء تُكتب بحرف كبير واحد ثم حروف صغيرة، فلا يراها أي نمط ولا
  // يشملها إعفاء الأسماء المختصرة. القائمة وحدها تمسكها.
  { latin: 'Perforce', forms: ['Perforce'] },
  // Main، 1 يناير 2027، الصف 7422: «Data Cloud» كلمتان بحرف كبير أول وليس بينهما حرف كبير، فلا
  // يراها نمط المنتج. حذفها من العربية كان يمرّ. هذا الصف هو شاهدها.
  { latin: 'Data Cloud', forms: ['Data Cloud', 'داتا كلاود'] },
  // Main، 1 يناير 2027، batch 39: ستة حذوفات مرّت من الفحص العام. أسماء بحرف كبير واحد
  // (Azure, Databricks, Illustrator) لا قاعدة لها في الفحص أصلًا، والمختصرات (KYC, SOPs) تخرج
  // من إعفاء الأحرف الكبيرة. هذه أشكالها العربية المسجَّلة، والصفوف نفسها شواهدها.
  { latin: 'Azure', forms: ['Azure', 'أزور', 'آزور'] },
  { latin: 'Databricks', forms: ['Databricks'] },
  { latin: 'Illustrator', forms: ['Illustrator', 'إليستريتور'] },
  { latin: 'KYC', forms: ['KYC', 'اعرف عميلك', 'اعرف العميل'] },
  { latin: 'SOPs', forms: ['SOPs', 'إجراءات التشغيل القياسية', 'الإجراءات المعيارية'] },
  // «Solutions Architect» عنوان وظيفة لا علامة، فله أشكاله العربية: من كتب «مهندس حلول» لم يُسقط شيئًا.
  { latin: 'Solutions Architect', forms: ['Solutions Architect', 'مهندس حلول', 'مهندس الحلول', 'مهندسي الحلول'] },
  // Main، 1 يناير 2027، batch 40: ما لا تصل إليه أي قاعدة — اسم بحرف كبير واحد (Node.js، Orbit)،
  // واسم بأحرف كبيرة كلها يغطيه إعفاء المختصرات (SOLIDWORKS)، ومنتج برقم (ISO 45001، VX450/560).
  // القائمة هي البوابة، والصفوف نفسها شواهدها.
  { latin: 'MAAG Vacorex VX450/560', forms: ['MAAG Vacorex VX450/560', 'VX450/560'] },
  { latin: 'ISO 45001', forms: ['ISO 45001', 'أيزو 45001'] },
  { latin: 'OpenAI', forms: ['OpenAI', 'أوبن إيه آي'] },
  { latin: 'Node.js', forms: ['Node.js', 'NodeJS'] },
  { latin: 'Orbit', forms: ['Orbit'] },
  { latin: 'SOLIDWORKS', forms: ['SOLIDWORKS', 'SolidWorks', 'سوليدووركس'] },
  // Main، 1 يناير 2027، batch 41: أربعة مرّت من الفحص (Nawy، SCADA، Unity، LWC) واثنان أوقفهما
  // الفحص بالرقم أو بالحرف الكبير الداخلي (GuardDuty، Microsoft 365). الستة هنا، وصفوفها شواهدها.
  { latin: 'GuardDuty', forms: ['GuardDuty', 'جارد ديوتي'] },
  { latin: 'Microsoft 365', forms: ['Microsoft 365', 'مايكروسوفت 365'] },
  { latin: 'Nawy', forms: ['Nawy', 'ناوي'] },
  { latin: 'SCADA', forms: ['SCADA', 'سكادا'] },
  { latin: 'Unity', forms: ['Unity', 'يونتي'] },
  { latin: 'LWC', forms: ['LWC'] },
  // Main، 1 يناير 2027، batch 42: البنوك في الصف 8293. رموز بحث لمن يبحث عنها بالعربية.
  { latin: 'J.P. Morgan', forms: ['J.P. Morgan', 'جي بي مورجان', 'JPMorgan'] },
  { latin: 'Goldman Sachs', forms: ['Goldman Sachs', 'جولدمان ساكس', 'غولدمان ساكس'] },
  { latin: 'Morgan Stanley', forms: ['Morgan Stanley', 'مورجان ستانلي'] },
  { latin: 'UBS', forms: ['UBS', 'يو بي إس'] },
  { latin: 'Barclays', forms: ['Barclays', 'باركليز', 'باركليز'] },
  // Main، 1 يناير 2027، batch 43: خمسة من السبعة مرّت من الفحص (Salla، SEHA، Swissôtel، GAYA،
  // ElevenLabs) وواحد مرّ من القائمة أصلًا (SolidWorks في مدخل SOLIDWORKS)، وEnerMech أوقفه الحرف
  // الكبير الداخلي. الأشكال العربية مسجَّلة حيث وردت، والصفوف شواهدها.
  { latin: 'ElevenLabs', forms: ['ElevenLabs'] },
  { latin: 'SEHA', forms: ['SEHA', 'صحة'] },
  { latin: 'Swissôtel', forms: ['Swissôtel', 'سويسوتيل'] },
  { latin: 'Salla', forms: ['Salla', 'سلة'] },
  { latin: 'GAYA', forms: ['GAYA', 'جايا'] },
  // Main، 1 يناير 2027، batch 44: سطح العلامات الأكثف حتى الآن. أُضيفت الأسماء المميزة التي وردت
  // باللاتينية في العربية المسلَّمة، وصفوفها شواهدها. المختصرات (AEM، AEP، AJO، CJA، ADF) تُركت
  // لإعفاء المختصرات، وإضافتها تجعل القائمة تصرخ في كل سطر سليم.
  { latin: 'ServiceNow', forms: ['ServiceNow', 'سيرفس ناو'] },
  { latin: 'TikTok', forms: ['TikTok', 'تيك توك'] },
  { latin: 'Coca-Cola Arena', forms: ['Coca-Cola Arena', 'كوكا كولا أرينا'] },
  { latin: 'Delta Lake', forms: ['Delta Lake'] },
  { latin: 'Power BI', forms: ['Power BI', 'باور بي آي'] },
  { latin: 'Sprinklr', forms: ['Sprinklr'] },
  { latin: 'Workfront', forms: ['Workfront', 'وورك فرونت'] },
  { latin: 'ArcGIS', forms: ['ArcGIS', 'آرك جي آي إس'] },
  { latin: 'Freshservice', forms: ['Freshservice'] },
  { latin: 'ManageEngine', forms: ['ManageEngine'] },
  // Main، 1 يناير 2027، batch 45: أسماء المنتجات والشركات، والأشكال العربية حيث وردت في التسليم.
  { latin: "Rockwell", forms: ["Rockwell", "روكويل"] },
  { latin: "Siemens", forms: ["Siemens", "سيمنس"] },
  { latin: "Maserati", forms: ["Maserati", "مازيراتي"] },
  { latin: "Veeam", forms: ["Veeam", "فيم"] },
  { latin: "VMware vSphere", forms: ["VMware vSphere", "vSphere"] },
  { latin: "Hyper-V", forms: ["Hyper-V", "هايبر في"] },
  { latin: "Opera cloud", forms: ["Opera cloud", "Opera Cloud"] },
  { latin: "FIX API", forms: ["FIX API"] },
  { latin: "Adobe Premiere Pro", forms: ["Adobe Premiere Pro", "Premiere Pro"] },
  { latin: "Final Cut Pro", forms: ["Final Cut Pro", "Final Cut"] },
  { latin: "DaVinci Resolve", forms: ["DaVinci Resolve"] },
  { latin: "CapCut", forms: ["CapCut", "كاب كات"] },
  { latin: "Shopify", forms: ["Shopify", "شوبيفاي"] },
  { latin: "IBM WebSphere", forms: ["IBM WebSphere", "WebSphere"] },
  { latin: "Accor", forms: ["Accor", "أكور"] },
  { latin: "F5", forms: ["F5"] },
  { latin: "BUIDL", forms: ["BUIDL"] },
  { latin: "TOGAF", forms: ["TOGAF", "توجاف"] },
  { latin: "ArchiMate", forms: ["ArchiMate"] },
  { latin: "CABG", forms: ["CABG", "مجازة الشريان التاجي"] },
  { latin: "CSD", forms: ["CSD"] },
  { latin: "POCs", forms: ["POCs", "إثباتات المفهوم"] },
  // Main، 1 يناير 2027، batch 46: أسماء الأنظمة والمناهج، والأشكال العربية حيث تُكتب بالعربية.
  { latin: "ENME", forms: ["ENME"] },
  { latin: "EFS", forms: ["EFS"] },
  { latin: "Stelink", forms: ["Stelink"] },
  { latin: "IBM MQ", forms: ["IBM MQ"] },
  { latin: "ISO 20022", forms: ["ISO 20022", "أيزو 20022"] },
  { latin: "SMART Technology Solutions", forms: ["SMART Technology Solutions"] },
  { latin: "SSMC", forms: ["SSMC"] },
  { latin: "ADFCA", forms: ["ADFCA", "هيئة أبوظبي للزراعة والسلامة الغذائية"] },
  { latin: "Opera PMS", forms: ["Opera PMS"] },
  { latin: "Atheer", forms: ["Atheer", "أثير"] },
  { latin: "Informatica PowerCenter", forms: ["Informatica PowerCenter"] },
  { latin: "Informatica BDM", forms: ["Informatica BDM", "Informatica DEI"] },
  { latin: "Data Vault 2.0", forms: ["Data Vault 2.0", "خزنة البيانات 2.0"] },
  { latin: "Kimball", forms: ["Kimball"] },
  { latin: "Inmon", forms: ["Inmon"] },
  { latin: "Star Schema", forms: ["Star Schema", "مخطط النجمة"] },
  { latin: "Snowflake Schema", forms: ["Snowflake Schema", "مخطط ندفة الثلج"] },
  { latin: "Adobe Creative Suite", forms: ["Adobe Creative Suite"] },
  { latin: "BIW", forms: ["BIW"] },
  { latin: "NVH", forms: ["NVH"] },
  // Main، 1 يناير 2027، batch 47: أسماء المؤسسات والمنتجات. المختصرات العامة (WFM، PMC، SEO، SEM،
  // CNC، GNSS، CAD، CAE، PLM، SysML، CI، CD، SCM، DLA، GECS، PMDS، SCE) تُركت لإعفاء المختصرات.
  { latin: "Tanfeeth", forms: ["Tanfeeth", "تنفيذ"] },
  { latin: "Watheeq", forms: ["Watheeq", "وثيق"] },
  { latin: "OpenShift", forms: ["OpenShift"] },
  { latin: "AECOM", forms: ["AECOM", "إيكوم"] },
  { latin: "Fundamental Hospitality", forms: ["Fundamental Hospitality"] },
  { latin: "La Maison Ani", forms: ["La Maison Ani"] },
  { latin: "GAIA", forms: ["GAIA", "جايا"] },
  { latin: "TradFi", forms: ["TradFi"] },
  { latin: "ENBD", forms: ["ENBD", "بنك الإمارات دبي الوطني"] },
  { latin: "nCino", forms: ["nCino"] },
  { latin: "MOHRE", forms: ["MOHRE", "وزارة الموارد البشرية والتوطين"] },
  { latin: "ITP Media Group", forms: ["ITP Media Group"] },
  { latin: "Arabian Business", forms: ["Arabian Business", "أرابيان بيزنس"] },
  { latin: "GitLab", forms: ["GitLab"] },
  { latin: "GIAC", forms: ["GIAC"] },
  { latin: "CDPSE", forms: ["CDPSE"] },
  { latin: "APPLIED INTUITION", forms: ["APPLIED INTUITION"] },
  { latin: "Omen", forms: ["Omen"] },
  // Main، 1 يناير 2027، batch 48: أسماء صناعة الدفاع في 9491-9496.
  { latin: "Connected Warfare", forms: ["Connected Warfare"] },
  { latin: "Global 2000", forms: ["Global 2000"] },
  { latin: "Anduril US", forms: ["Anduril US", "Anduril"] },
  // Main، 1 يناير 2027، batch 49: أسماء المنتجات والمؤسسات، ولكل واحد صفّه.
  { latin: "Everpure", forms: ["Everpure"] },
  { latin: "Doctify", forms: ["Doctify"] },
  { latin: "Binance", forms: ["Binance", "بينانس"] },
  { latin: "SAP", forms: ["SAP"] },
  { latin: "NCRs", forms: ["NCRs", "NCR"] },
  { latin: "UAS", forms: ["UAS"] },
  { latin: "Kyndryl", forms: ["Kyndryl", "كيندرل"] },
  { latin: "gRPC", forms: ["gRPC"] },
  // Main، 1 يناير 2027، batch 50: أسماء متعددة الكلمات وأكواد، ولكل واحد صفّه.
  { latin: "Master Works", forms: ["Master Works"] },
  { latin: "Legends Global", forms: ["Legends Global"] },
  { latin: "Raffles", forms: ["Raffles", "رافلز"] },
  { latin: "Aconex", forms: ["Aconex"] },
  { latin: "Quarkus", forms: ["Quarkus"] },
  { latin: "OneDB", forms: ["OneDB"] },
  { latin: "HAAD", forms: ["HAAD", "هيئة الصحة أبوظبي"] },
  { latin: 'Unreal Engine', forms: ['Unreal Engine'] },
  { latin: 'Pixel Streaming', forms: ['Pixel Streaming'] },
  { latin: 'NVIDIA Omniverse', forms: ['NVIDIA Omniverse'] },
];

// يعيد قائمة بالعلامات التي وردت في المصدر ولم يظهر أي شكل من أشكالها في العربية.
export function missingBrands(src, ar) {
  const s = String(src || '');
  const a = String(ar || '');
  const out = [];
  for (const b of BRANDS) {
    const inSource = new RegExp(`(^|[^A-Za-z])${b.latin}([^A-Za-z]|$)`).test(s);
    if (!inSource) continue;
    if (!b.forms.some((f) => a.includes(f))) out.push(b.latin);
  }
  return out;
}
