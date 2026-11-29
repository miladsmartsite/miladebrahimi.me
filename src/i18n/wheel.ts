/**
 * /balance-wheel copy in English, Persian and Arabic. English keeps the
 * worksheet's wording (Self-Coaching Blueprint pp. 49–59, 67, 94); Persian
 * and Arabic say the same. Area names come from home.ts (wheelAreas).
 * `summary` is filled in by the page script: {min} {max} {avg} {lowest}
 * {spread}.
 */
import type { Lang } from './locales';

type Wheel = {
  title: string;
  description: string;
  kicker: string;
  heading: string;
  subtitle: string;
  step1: string;
  hints: Record<string, string>;
  reset: string;
  step2: string;
  initial: string;
  deviation: string;
  step3: string;
  pick: [string, string];
  intro: string;
  pattern: string;
  patterns: { name: string; question: string }[];
  then: string;
  twoQuestions: string;
  questions: [string, string];
  tracker: string;
  download: string;
  mecoach: string;
  youtube: string;
  footnote: [string, string, string];
  summary: { same: string; spread: string; separator: string };
  /** Roadmap 1 and 2: the image of your wheel and the share link. */
  /** Link to the 40-day plan tool (roadmap 15). */
  planner: string;
  card: { download: string; share: string; copied: string; title: string; average: string; footer: string; shareText: string };
};

export const WHEEL_COPY: Record<Lang, Wheel> = {
  en: {
    title: 'The Balance Wheel · rate your life online',
    description:
      'Rate eight areas of your life from 1 to 10 and see your Balance Wheel instantly. The quick version of the Balance Wheel Test from Self-Coaching Blueprint by Milad Ebrahimi. Free, private, nothing is sent anywhere.',
    kicker: 'The Balance Wheel · quick version',
    heading: 'Rate your life in *8 numbers.*',
    subtitle:
      'For each area of your life, choose a score from 1 to 10. There are no wrong answers and no negative scores. The only requirement is honesty with yourself. Your scores stay on this device; nothing is sent anywhere.',
    step1: 'Step 1 · Score each area',
    hints: { Business: 'job, career' },
    reset: 'Reset to 5',
    step2: 'Step 2 · Your wheel',
    initial: 'Move the sliders to draw your wheel.',
    deviation: "If there are significant deviations or flat spots, you'll better understand why your life may not be turning as smoothly as you'd like.",
    step3: 'Step 3 · Choose your area',
    pick: ["Don't fix everything. ", 'Pick one.'],
    intro: 'Three patterns to determine the area of change for yourself:',
    pattern: 'Pattern',
    patterns: [
      { name: 'Balance', question: 'Which field has the lowest score, and do you feel the most motivated to improve it?' },
      { name: 'Intention', question: 'In the next 40 days, which area would you like to dedicate your time and effort to?' },
      { name: 'Aggression', question: 'Among all the fields, which one is most crucial for you to improve right now?' },
    ],
    then: 'Then · Seven nights',
    twoQuestions: 'Two questions before bed.',
    questions: ['What score would I give myself today on a scale of 1 to 10?', 'How can I get a better score tomorrow?'],
    tracker: 'The printable worksheet has a 7-night tracker for this.',
    download: 'Download the printable worksheet',
    mecoach: 'Take the full test in ME.Coach',
    youtube: 'One idea a day on YouTube',
    planner: 'Make your 40-day plan',
    footnote: ['Quick version of the Balance Wheel Test. The full test (80 questions) is in ', 'Self-Coaching Blueprint', ', pp. 49–59.'],
    summary: {
      same: 'All eight areas at {min}/10. Average {avg}. Be honest: is every area really the same?',
      spread: 'Average {avg}/10. Lowest: {lowest} ({min}/10). Spread: {spread} points.',
      separator: ', ',
    },
    card: {
      download: 'Download my wheel (image)',
      share: 'Share my wheel',
      copied: 'Link copied',
      title: 'My Balance Wheel',
      average: 'Average',
      footer: 'Rate your life: miladebrahimi.me/balance-wheel',
      shareText: 'My Balance Wheel. Rate your life in 8 numbers:',
    },
  },
  fa: {
    title: 'چرخ تعادل · زندگی‌ات را آنلاین نمره بده',
    description:
      'به هشت حوزهٔ زندگی‌ات از ۱ تا ۱۰ نمره بده و چرخ تعادلت را همان لحظه ببین. نسخهٔ سریع تست چرخ تعادل از Self‑Coaching Blueprint نوشتهٔ میلاد ابراهیمی. رایگان و خصوصی؛ هیچ چیز جایی فرستاده نمی‌شود.',
    kicker: 'چرخ تعادل · نسخهٔ سریع',
    heading: 'به زندگی‌ات با *۸ عدد* نمره بده.',
    subtitle:
      'برای هر حوزهٔ زندگی‌ات نمره‌ای از ۱ تا ۱۰ انتخاب کن. جواب غلط و نمرهٔ منفی وجود ندارد. تنها شرطش صداقت با خودت است. نمره‌هایت روی همین دستگاه می‌ماند؛ هیچ چیز جایی فرستاده نمی‌شود.',
    step1: 'قدم ۱ · به هر حوزه نمره بده',
    hints: { Business: 'شغل، مسیر کاری' },
    reset: 'بازگشت به ۵',
    step2: 'قدم ۲ · چرخ تو',
    initial: 'اسلایدرها را حرکت بده تا چرخت کشیده شود.',
    deviation: 'اگر فرورفتگی یا جای صافِ چشمگیری در چرخت هست، بهتر می‌فهمی چرا زندگی‌ات آن‌طور که دوست داری روان نمی‌چرخد.',
    step3: 'قدم ۳ · حوزه‌ات را انتخاب کن',
    pick: ['همه چیز را درست نکن. ', 'یکی را انتخاب کن.'],
    intro: 'سه الگو برای اینکه حوزهٔ تغییر را خودت مشخص کنی:',
    pattern: 'الگوی',
    patterns: [
      { name: 'تعادل', question: 'کدام حوزه کمترین نمره را دارد، و آیا برای بهتر کردنش بیشترین انگیزه را داری؟' },
      { name: 'نیت', question: 'در ۴۰ روز آینده دوست داری زمان و تلاشت را صرف کدام حوزه کنی؟' },
      { name: 'تهاجم', question: 'میان همهٔ حوزه‌ها، بهتر کردن کدام یک همین حالا برایت حیاتی‌تر است؟' },
    ],
    then: 'بعد · هفت شب',
    twoQuestions: 'دو پرسش پیش از خواب.',
    questions: ['امروز از ۱ تا ۱۰ به خودم چه نمره‌ای می‌دهم؟', 'چطور فردا نمرهٔ بهتری بگیرم؟'],
    tracker: 'ورک‌شیت چاپی برای همین یک جدول پیگیری ۷ شبه دارد.',
    download: 'ورک‌شیت چاپی',
    mecoach: 'تست کامل در ME.Coach',
    youtube: 'هر روز یک ایده در یوتیوب',
    planner: 'برنامهٔ ۴۰ روزه‌ات را بساز',
    footnote: ['نسخهٔ سریع تست چرخ تعادل. تست کامل (۸۰ پرسش) در ', 'Self‑Coaching Blueprint', '، صفحه‌های ۴۹ تا ۵۹ آمده است.'],
    summary: {
      same: 'هر هشت حوزه روی {min} از ۱۰. میانگین {avg}. صادق باش: آیا همهٔ حوزه‌ها واقعاً یکسان‌اند؟',
      spread: 'میانگین {avg} از ۱۰. کمترین: {lowest} ({min} از ۱۰). فاصلهٔ بیشترین و کمترین: {spread} نمره.',
      separator: '، ',
    },
    card: {
      download: 'دانلود تصویر چرخ من',
      share: 'اشتراک چرخ من',
      copied: 'لینک کپی شد',
      title: 'چرخ تعادل من',
      average: 'میانگین',
      footer: 'چرخ خودت را بسنج: miladebrahimi.me/fa/balance-wheel',
      shareText: 'چرخ تعادل من. به زندگی‌ات با ۸ عدد نمره بده:',
    },
  },
  ar: {
    title: 'عجلة التوازن · قيّم حياتك أونلاين',
    description:
      'قيّم ثمانية مجالات في حياتك من ١ إلى ١٠ وشاهد عجلة التوازن فورًا. النسخة السريعة من اختبار عجلة التوازن من كتاب Self‑Coaching Blueprint لميلاد إبراهيمي. مجاني وخاص، ولا يُرسل أي شيء إلى أي مكان.',
    kicker: 'عجلة التوازن · النسخة السريعة',
    heading: 'قيّم حياتك في *٨ أرقام.*',
    subtitle:
      'اختر لكل مجال من مجالات حياتك درجة من ١ إلى ١٠. لا توجد إجابات خاطئة ولا درجات سالبة. الشرط الوحيد هو الصدق مع نفسك. تبقى درجاتك على هذا الجهاز، ولا يُرسل أي شيء إلى أي مكان.',
    step1: 'الخطوة ١ · قيّم كل مجال',
    hints: { Business: 'الوظيفة، المسار المهني' },
    reset: 'إعادة إلى ٥',
    step2: 'الخطوة ٢ · عجلتك',
    initial: 'حرّك المؤشرات لترسم عجلتك.',
    deviation: 'إذا كانت هناك انحرافات كبيرة أو مواضع مسطّحة، فستفهم بشكل أفضل لماذا لا تدور حياتك بالسلاسة التي تريدها.',
    step3: 'الخطوة ٣ · اختر مجالك',
    pick: ['لا تُصلح كل شيء. ', 'اختر واحدًا.'],
    intro: 'ثلاثة أنماط لتحدد بنفسك مجال التغيير:',
    pattern: 'النمط',
    patterns: [
      { name: 'التوازن', question: 'أي مجال حصل على أدنى درجة، وهل تشعر بأكبر دافع لتحسينه؟' },
      { name: 'النية', question: 'في الأيام الأربعين القادمة، لأي مجال تريد أن تكرّس وقتك وجهدك؟' },
      { name: 'الهجوم', question: 'من بين كل المجالات، أيها الأكثر أهمية لك لتحسينه الآن؟' },
    ],
    then: 'بعد ذلك · سبع ليالٍ',
    twoQuestions: 'سؤالان قبل النوم.',
    questions: ['ما الدرجة التي أعطيها لنفسي اليوم على مقياس من ١ إلى ١٠؟', 'كيف أحصل على درجة أفضل غدًا؟'],
    tracker: 'في ورقة العمل المطبوعة جدول متابعة لسبع ليالٍ لهذا الغرض.',
    download: 'ورقة العمل للطباعة',
    mecoach: 'خذ الاختبار الكامل في ME.Coach',
    youtube: 'فكرة واحدة كل يوم على يوتيوب',
    planner: 'اصنع خطتك لأربعين يومًا',
    footnote: ['النسخة السريعة من اختبار عجلة التوازن. الاختبار الكامل (٨٠ سؤالًا) موجود في ', 'Self‑Coaching Blueprint', '، الصفحات ٤٩–٥٩.'],
    summary: {
      same: 'جميع المجالات الثمانية عند {min} من ١٠. المتوسط {avg}. كن صادقًا: هل كل المجالات متساوية حقًا؟',
      spread: 'المتوسط {avg} من ١٠. الأدنى: {lowest} ({min} من ١٠). الفرق بين الأعلى والأدنى: {spread} نقاط.',
      separator: '، ',
    },
    card: {
      download: 'تنزيل صورة عجلتي',
      share: 'شارك عجلتي',
      copied: 'تم نسخ الرابط',
      title: 'عجلة التوازن الخاصة بي',
      average: 'المتوسط',
      footer: 'قيّم حياتك: miladebrahimi.me/ar/balance-wheel',
      shareText: 'عجلة التوازن الخاصة بي. قيّم حياتك في ٨ أرقام:',
    },
  },
};
