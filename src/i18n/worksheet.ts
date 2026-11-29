/**
 * The printable Balance Wheel worksheet (/worksheet/, /fa/worksheet/,
 * /ar/worksheet/), roadmap 10. Same method and wording as the online wheel
 * (wheel.ts) and Self-Coaching Blueprint pp. 49–59, 67, 93–98. The three
 * patterns and the two night questions come from wheel.ts.
 */
import type { Lang } from './locales';

type Worksheet = {
  title: string;
  description: string;
  kicker: string;
  heading: string;
  intro: string;
  print: string;
  online: [string, string];
  /** Link to the 40-day plan tool (roadmap 15). */
  planner: [string, string];
  steps: string[];
  table: { area: string; score: string };
  wheelCaption: string;
  page2: { heading: string; patternsIntro: string; myArea: string; why: string; nightsHeading: string; night: string; score: string; step: string };
  footer: string;
  /** {n}: this page's number. */
  pageOf: string;
};

export const WORKSHEET_COPY: Record<Lang, Worksheet> = {
  en: {
    title: 'Balance Wheel worksheet (printable)',
    description: 'A free two-page Balance Wheel worksheet from Self-Coaching Blueprint by Milad Ebrahimi: score eight areas of your life, draw your wheel, choose one area for 40 days, and track seven nights.',
    kicker: 'Free worksheet · Print or save as PDF',
    heading: 'Rate your life in *8 numbers.*',
    intro: 'Two pages from Self-Coaching Blueprint. Print them, or save them as a PDF and fill them in on your tablet.',
    print: 'Print or save as PDF',
    online: ['Prefer it online? ', 'Use the online Balance Wheel'],
    planner: ['Chosen your area? ', 'Make your 40-day plan'],
    steps: [
      'Score each of the eight areas from 1 to 10. There are no wrong answers; the only requirement is honesty with yourself.',
      'Mark each score on its spoke of the wheel and connect the points.',
      'Look for flat spots, then use the three patterns on page 2 to choose your area for the next 40 days.',
    ],
    table: { area: 'Area', score: 'Score (1–10)' },
    wheelCaption: 'Your wheel: 1 at the centre, 10 at the edge',
    page2: {
      heading: 'Choose your area',
      patternsIntro: 'Three patterns to determine the area of change for yourself:',
      myArea: 'My area for the next 40 days',
      why: 'Why this one?',
      nightsHeading: 'Seven nights · two questions before bed',
      night: 'Night',
      score: "Today's score (1–10)",
      step: 'One step for a better score tomorrow',
    },
    footer: 'miladebrahimi.me · Self-Coaching Blueprint, pp. 49–59',
    pageOf: 'Page {n} of 2',
  },
  fa: {
    title: 'ورک‌شیت چرخ تعادل (قابل چاپ)',
    description: 'ورک‌شیت رایگان دوصفحه‌ای چرخ تعادل از Self‑Coaching Blueprint نوشتهٔ میلاد ابراهیمی: به هشت حوزهٔ زندگی‌ات نمره بده، چرخت را بکش، یک حوزه را برای ۴۰ روز انتخاب کن و هفت شب پیگیری کن.',
    kicker: 'ورک‌شیت رایگان · چاپ یا ذخیره به‌صورت PDF',
    heading: 'به زندگی‌ات با *۸ عدد* نمره بده.',
    intro: 'دو صفحه از Self‑Coaching Blueprint. چاپشان کن، یا به‌صورت PDF ذخیره کن و روی تبلتت پرشان کن.',
    print: 'چاپ یا ذخیره به‌صورت PDF',
    online: ['آنلاین راحت‌تری؟ ', 'چرخ تعادل آنلاین'],
    planner: ['حوزه‌ات را انتخاب کردی؟ ', 'برنامهٔ ۴۰ روزه‌ات را بساز'],
    steps: [
      'به هر کدام از هشت حوزه از ۱ تا ۱۰ نمره بده. جواب غلط وجود ندارد؛ تنها شرطش صداقت با خودت است.',
      'هر نمره را روی پرهٔ خودش در چرخ علامت بزن و نقطه‌ها را به هم وصل کن.',
      'جاهای صاف و فرورفته را پیدا کن، بعد با سه الگوی صفحهٔ ۲ حوزه‌ات را برای ۴۰ روز آینده انتخاب کن.',
    ],
    table: { area: 'حوزه', score: 'نمره (۱ تا ۱۰)' },
    wheelCaption: 'چرخ تو: ۱ در مرکز، ۱۰ در لبه',
    page2: {
      heading: 'حوزه‌ات را انتخاب کن',
      patternsIntro: 'سه الگو برای اینکه حوزهٔ تغییر را خودت مشخص کنی:',
      myArea: 'حوزهٔ من برای ۴۰ روز آینده',
      why: 'چرا این حوزه؟',
      nightsHeading: 'هفت شب · دو پرسش پیش از خواب',
      night: 'شب',
      score: 'نمرهٔ امروز (۱ تا ۱۰)',
      step: 'یک قدم برای نمرهٔ بهتر فردا',
    },
    footer: 'miladebrahimi.me · Self‑Coaching Blueprint، صفحه‌های ۴۹ تا ۵۹',
    pageOf: 'صفحهٔ {n} از ۲',
  },
  ar: {
    title: 'ورقة عمل عجلة التوازن (للطباعة)',
    description: 'ورقة عمل مجانية من صفحتين لعجلة التوازن من كتاب Self‑Coaching Blueprint لميلاد إبراهيمي: قيّم ثمانية مجالات في حياتك، وارسم عجلتك، واختر مجالًا واحدًا لأربعين يومًا، وتابع سبع ليالٍ.',
    kicker: 'ورقة عمل مجانية · اطبعها أو احفظها PDF',
    heading: 'قيّم حياتك في *٨ أرقام.*',
    intro: 'صفحتان من Self‑Coaching Blueprint. اطبعهما، أو احفظهما PDF واملأهما على جهازك اللوحي.',
    print: 'اطبع أو احفظ PDF',
    online: ['تفضّلها أونلاين؟ ', 'عجلة التوازن أونلاين'],
    planner: ['اخترت مجالك؟ ', 'اصنع خطتك لأربعين يومًا'],
    steps: [
      'قيّم كل مجال من المجالات الثمانية من ١ إلى ١٠. لا توجد إجابات خاطئة، والشرط الوحيد هو الصدق مع نفسك.',
      'ضع كل درجة على الذراع الخاصة بها في العجلة، ثم صِل النقاط.',
      'ابحث عن المواضع المسطّحة، ثم استخدم الأنماط الثلاثة في الصفحة ٢ لتختار مجالك للأيام الأربعين القادمة.',
    ],
    table: { area: 'المجال', score: 'الدرجة (١–١٠)' },
    wheelCaption: 'عجلتك: ١ في المركز، و١٠ عند الحافة',
    page2: {
      heading: 'اختر مجالك',
      patternsIntro: 'ثلاثة أنماط لتحدد بنفسك مجال التغيير:',
      myArea: 'مجالي للأيام الأربعين القادمة',
      why: 'لماذا هذا المجال؟',
      nightsHeading: 'سبع ليالٍ · سؤالان قبل النوم',
      night: 'الليلة',
      score: 'درجة اليوم (١–١٠)',
      step: 'خطوة واحدة لدرجة أفضل غدًا',
    },
    footer: 'miladebrahimi.me · Self‑Coaching Blueprint، الصفحات ٤٩–٥٩',
    pageOf: 'الصفحة {n} من ٢',
  },
};
