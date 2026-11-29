/**
 * The 40-day plan tool (/forty-days/, /fa/forty-days/, /ar/forty-days/),
 * roadmap 15 and 16: a goal, a micro-action, a symbol and a start date
 * become a printable forty-day calendar, plus a printable morning-and-night
 * page. Method and wording from Self-Coaching Blueprint pp. 78–98, the same
 * as the 40-day article. {n} is a number filled in by the page.
 */
import type { Lang } from './locales';

type Planner = {
  title: string;
  description: string;
  kicker: string;
  heading: string;
  intro: string;
  fields: { goal: string; goalHint: string; micro: string; microHint: string; days: string; start: string; symbol: string };
  print: string;
  saved: string;
  /** Link to the pain-and-pleasure tool (roadmap 14). */
  noGoal: [string, string];
  calendar: { title: string; goal: string; micro: string; legend: string; planned: string; empty: string };
  daily: {
    title: string;
    morning: string;
    experience: string;
    focus: string;
    three: string;
    night: string;
    score: string;
    better: string;
    thankful: string;
    ten: string;
    parts: [string, number][];
    total: string;
    /** Points out of a maximum: {n} is the maximum. */
    of: string;
  };
  footer: string;
  pageOf: string;
};

export const PLANNER_COPY: Record<Lang, Planner> = {
  en: {
    title: 'Your 40-day plan (printable)',
    description: 'Turn one goal into a forty-day plan: write your goal and a small daily action, pick a symbol and a start date, then print your calendar and a morning-and-night page. From Self-Coaching Blueprint by Milad Ebrahimi.',
    kicker: 'Free tool · Print or save as PDF',
    heading: 'One goal. One micro-action. *Forty days.*',
    intro: 'Write your goal and the small daily action that gets you there, choose a symbol and a start date, then print two pages: your forty-day calendar and a page for every morning and night.',
    fields: {
      goal: 'My goal (forty days or less)',
      goalHint: 'For example: lose 6 kg in 40 days',
      micro: 'My micro-action',
      microHint: 'For example: walk 30 minutes',
      days: 'Days a week',
      start: 'Start date',
      symbol: 'My symbol',
    },
    print: 'Print or save as PDF',
    saved: 'Your plan stays on this device.',
    noGoal: ['No goal yet? ', 'Decide what you want first'],
    calendar: {
      title: 'My forty days',
      goal: 'Goal',
      micro: 'Micro-action',
      legend: 'Mark your symbol on each day you do it.',
      planned: '{n} days with the action',
      empty: '______________________',
    },
    daily: {
      title: 'Every morning, every night',
      morning: 'Morning balance',
      experience: "What I'd like to experience today",
      focus: 'My focus today',
      three: 'If I could only do three tasks today',
      night: 'Night balance',
      score: 'What score would I give myself today, from 1 to 10?',
      better: 'How can I get a better score tomorrow? One small step:',
      thankful: "Today I'm thankful for",
      ten: 'The ten-point day',
      parts: [
        ['Morning balance', 1],
        ['Night balance', 1],
        ['Three important tasks', 3],
        ['Three improvement actions', 3],
        ['How I feel', 2],
      ],
      total: 'Today',
      of: '/ {n}',
    },
    footer: 'miladebrahimi.me · Self-Coaching Blueprint, pp. 78–98',
    pageOf: 'Page {n} of 2',
  },
  fa: {
    title: 'برنامهٔ ۴۰ روزهٔ من (قابل چاپ)',
    description: 'یک هدف را به برنامه‌ای چهل‌روزه تبدیل کن: هدف و یک کار کوچک روزانه را بنویس، نماد و تاریخ شروع را انتخاب کن، بعد تقویمت و برگهٔ صبح و شب را چاپ کن. از Self‑Coaching Blueprint نوشتهٔ میلاد ابراهیمی.',
    kicker: 'ابزار رایگان · چاپ یا ذخیره به‌صورت PDF',
    heading: 'یک هدف. یک کار خُرد. *چهل روز.*',
    intro: 'هدفت و کار کوچک روزانه‌ای را که تو را به آن می‌رساند بنویس، یک نماد و تاریخ شروع انتخاب کن، بعد دو صفحه چاپ کن: تقویم چهل‌روزه‌ات و برگه‌ای برای هر صبح و هر شب.',
    fields: {
      goal: 'هدف من (چهل روز یا کمتر)',
      goalHint: 'مثلاً: کم کردن ۶ کیلو در ۴۰ روز',
      micro: 'کار خُرد من',
      microHint: 'مثلاً: سی دقیقه پیاده‌روی',
      days: 'چند روز در هفته',
      start: 'تاریخ شروع',
      symbol: 'نماد من',
    },
    print: 'چاپ یا ذخیره به‌صورت PDF',
    saved: 'برنامه‌ات روی همین دستگاه می‌ماند.',
    noGoal: ['هنوز هدفی نداری؟ ', 'اول تصمیم بگیر چه می‌خواهی'],
    calendar: {
      title: 'چهل روز من',
      goal: 'هدف',
      micro: 'کار خُرد',
      legend: 'هر روز که انجامش دادی، نمادت را علامت بزن.',
      planned: '{n} روز با این کار',
      empty: '______________________',
    },
    daily: {
      title: 'هر صبح، هر شب',
      morning: 'تعادل صبح',
      experience: 'آنچه دوست دارم امروز تجربه کنم',
      focus: 'تمرکز امروزم',
      three: 'اگر امروز فقط می‌توانستم سه کار انجام بدهم',
      night: 'تعادل شب',
      score: 'امروز از ۱ تا ۱۰ به خودم چه نمره‌ای می‌دهم؟',
      better: 'چطور فردا نمرهٔ بهتری بگیرم؟ یک قدم کوچک:',
      thankful: 'امروز بابت این سپاسگزارم',
      ten: 'روزِ ده‌امتیازی',
      parts: [
        ['تعادل صبح', 1],
        ['تعادل شب', 1],
        ['سه کار مهم', 3],
        ['سه اقدام بهبود', 3],
        ['حال‌وهوای من', 2],
      ],
      total: 'امروز',
      of: 'از {n}',
    },
    footer: 'miladebrahimi.me · Self‑Coaching Blueprint، صفحه‌های ۷۸ تا ۹۸',
    pageOf: 'صفحهٔ {n} از ۲',
  },
  ar: {
    title: 'خطتي لأربعين يومًا (للطباعة)',
    description: 'حوّل هدفًا واحدًا إلى خطة لأربعين يومًا: اكتب هدفك وفعلًا صغيرًا يوميًا، واختر رمزًا وتاريخ بدء، ثم اطبع تقويمك وصفحة الصباح والمساء. من كتاب Self‑Coaching Blueprint لميلاد إبراهيمي.',
    kicker: 'أداة مجانية · اطبعها أو احفظها PDF',
    heading: 'هدف واحد. فعل صغير واحد. *أربعون يومًا.*',
    intro: 'اكتب هدفك والفعل اليومي الصغير الذي يوصلك إليه، واختر رمزًا وتاريخ بدء، ثم اطبع صفحتين: تقويم أيامك الأربعين، وصفحة لكل صباح وكل مساء.',
    fields: {
      goal: 'هدفي (أربعون يومًا أو أقل)',
      goalHint: 'مثلًا: إنقاص ٦ كغ في ٤٠ يومًا',
      micro: 'فعلي الصغير',
      microHint: 'مثلًا: المشي ٣٠ دقيقة',
      days: 'أيام في الأسبوع',
      start: 'تاريخ البدء',
      symbol: 'رمزي',
    },
    print: 'اطبع أو احفظ PDF',
    saved: 'تبقى خطتك على هذا الجهاز.',
    noGoal: ['ليس لديك هدف بعد؟ ', 'قرّر أولًا ماذا تريد'],
    calendar: {
      title: 'أيامي الأربعون',
      goal: 'الهدف',
      micro: 'الفعل الصغير',
      legend: 'ضع رمزك على كل يوم تنجزه فيه.',
      planned: 'أيام مع هذا الفعل: {n}',
      empty: '______________________',
    },
    daily: {
      title: 'كل صباح، كل مساء',
      morning: 'توازن الصباح',
      experience: 'ما أودّ أن أعيشه اليوم',
      focus: 'تركيزي اليوم',
      three: 'لو لم أستطع إنجاز سوى ثلاث مهام اليوم',
      night: 'توازن المساء',
      score: 'ما الدرجة التي أعطيها لنفسي اليوم، من ١ إلى ١٠؟',
      better: 'كيف أحصل على درجة أفضل غدًا؟ خطوة صغيرة واحدة:',
      thankful: 'أنا ممتن اليوم لـ',
      ten: 'يوم النقاط العشر',
      parts: [
        ['توازن الصباح', 1],
        ['توازن المساء', 1],
        ['ثلاث مهام مهمة', 3],
        ['ثلاثة أفعال تحسين', 3],
        ['شعوري', 2],
      ],
      total: 'اليوم',
      of: 'من {n}',
    },
    footer: 'miladebrahimi.me · Self‑Coaching Blueprint، الصفحات ٧٨–٩٨',
    pageOf: 'الصفحة {n} من ٢',
  },
};
