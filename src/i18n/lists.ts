/**
 * Copy for the two list pages, /videos and /ideas, in English, Persian and
 * Arabic. The videos and articles themselves are English: on the Persian
 * and Arabic pages they render left to right under a short note.
 */
import type { Lang } from './locales';
import { TOPICS, YOUTUBE } from '../lib/site';

type Videos = {
  title: string;
  description: string;
  kicker: string;
  heading: string;
  subtitle: string;
  note?: string;
  subscribe: string;
  worksheet: string;
  long: { kicker: string; heading: string };
  shorts: { kicker: string; heading: string; emptyHeading: string; empty: string };
  channel: string;
  footnote: string;
};

export const VIDEOS_COPY: Record<Lang, Videos> = {
  en: {
    title: 'Videos',
    description:
      "One practical idea a day from Milad Ebrahimi's books, in under 30 seconds: time engineering, self-coaching, goals, focus and balance. Plus a longer video every Saturday.",
    kicker: YOUTUBE.series,
    heading: 'One idea a day to *lead yourself.*',
    subtitle:
      'Short, practical tools from my books: goals, balance, focus and the daily routine that makes change stick. A new Short every day, and a longer video every Saturday.',
    subscribe: 'Subscribe on YouTube',
    worksheet: 'Free Balance Wheel worksheet',
    long: { kicker: 'Long videos', heading: 'Saturday *deep dives.*' },
    shorts: {
      kicker: 'Shorts',
      heading: 'Shorts, by *pillar.*',
      emptyHeading: 'New Shorts every day.',
      empty: 'The newest videos appear here automatically. Until then, watch them on the channel.',
    },
    channel: 'Everything on the channel',
    footnote: 'Every video has its own page here, with its text. Videos are hosted on YouTube.',
  },
  fa: {
    title: 'ویدیوها',
    description:
      'هر روز یک ایدهٔ کاربردی از کتاب‌های میلاد ابراهیمی در کمتر از ۳۰ ثانیه: مهندسی زمان، خودکوچینگ، هدف‌ها، تمرکز و تعادل. به‌علاوهٔ یک ویدیوی بلندتر هر شنبه.',
    kicker: 'مهندسی زمان در ۳۰ ثانیه',
    heading: 'هر روز یک ایده برای *رهبری خودت.*',
    subtitle:
      'ابزارهای کوتاه و کاربردی از کتاب‌هایم: هدف‌ها، تعادل، تمرکز و روال روزانه‌ای که تغییر را ماندگار می‌کند. هر روز یک Short تازه، و هر شنبه یک ویدیوی بلندتر.',
    note: 'ویدیوها به زبان انگلیسی‌اند؛ متن هر کدام را در صفحهٔ خودش به فارسی می‌خوانی.',
    subscribe: 'سابسکرایب در یوتیوب',
    worksheet: 'ورک‌شیت رایگان چرخ تعادل',
    long: { kicker: 'ویدیوهای بلند', heading: 'شنبه‌ها، *عمیق‌تر.*' },
    shorts: {
      kicker: 'Shortها',
      heading: 'Shortها، بر اساس *ستون.*',
      emptyHeading: 'هر روز Shortهای تازه.',
      empty: 'تازه‌ترین ویدیوها خودبه‌خود اینجا می‌آیند. تا آن موقع، آن‌ها را در کانال ببین.',
    },
    channel: 'همه چیز در کانال',
    footnote: 'هر ویدیو اینجا صفحهٔ خودش را دارد، همراه با متنش. ویدیوها روی یوتیوب میزبانی می‌شوند.',
  },
  ar: {
    title: 'الفيديوهات',
    description:
      'فكرة عملية واحدة كل يوم من كتب ميلاد إبراهيمي في أقل من ٣٠ ثانية: هندسة الوقت، والكوتشينغ الذاتي، والأهداف، والتركيز، والتوازن. وفيديو أطول كل يوم سبت.',
    kicker: 'هندسة الوقت في ٣٠ ثانية',
    heading: 'فكرة كل يوم *لتقود نفسك.*',
    subtitle:
      'أدوات قصيرة وعملية من كتبي: الأهداف، والتوازن، والتركيز، والروتين اليومي الذي يجعل التغيير يدوم. Short جديد كل يوم، وفيديو أطول كل يوم سبت.',
    note: 'الفيديوهات باللغة الإنجليزية؛ وتقرأ نصّ كل منها بالعربية في صفحته.',
    subscribe: 'اشترك في يوتيوب',
    worksheet: 'ورقة عمل عجلة التوازن المجانية',
    long: { kicker: 'فيديوهات طويلة', heading: 'تعمّق أكثر *كل سبت.*' },
    shorts: {
      kicker: 'Shorts',
      heading: 'الـShorts حسب *الركيزة.*',
      emptyHeading: 'Shorts جديدة كل يوم.',
      empty: 'تظهر أحدث الفيديوهات هنا تلقائيًا. وحتى ذلك الحين، شاهدها على القناة.',
    },
    channel: 'كل شيء على القناة',
    footnote: 'لكل فيديو صفحته الخاصة هنا مع نصّه. الفيديوهات مستضافة على يوتيوب.',
  },
};

type Ideas = {
  title: string;
  description: string;
  kicker: string;
  heading: string;
  subtitle: string;
  note?: string;
  topicsLabel: string;
  home: string;
  /** Topic titles and lines in TOPICS order. */
  topics: { title: string; line: string }[];
  empty: (topic: string) => string;
  watch: string;
  bottom: string;
  cta: string;
  worksheet: string;
  rss: string;
};

export const IDEAS_COPY: Record<Lang, Ideas> = {
  en: {
    title: 'Ideas',
    description:
      'Articles by Milad Ebrahimi on time engineering, self-coaching, balance and business systems: the thinking behind the daily Shorts, written down.',
    kicker: 'Ideas',
    heading: 'The thinking behind the Shorts, *written down.*',
    subtitle: 'Longer pieces on planning your time, coaching yourself, keeping your life in balance, and making work work better.',
    topicsLabel: 'Topics',
    home: 'Home',
    topics: TOPICS.map((t) => ({ title: t.title, line: t.line })),
    empty: (topic) => `The first articles on ${topic.toLowerCase()} are being written. Meanwhile, the Shorts cover it one idea at a time: `,
    watch: 'watch the videos',
    bottom: 'New ideas, without checking back.',
    cta: 'Subscribe',
    worksheet: 'Get the free worksheet',
    rss: 'RSS feed',
  },
  fa: {
    title: 'ایده‌ها',
    description:
      'مقاله‌های میلاد ابراهیمی دربارهٔ مهندسی زمان، خودکوچینگ، تعادل و سیستم‌های کسب‌وکار: فکرِ پشت Shortهای روزانه، روی کاغذ.',
    kicker: 'ایده‌ها',
    heading: 'فکرِ پشت Shortها، *روی کاغذ.*',
    subtitle: 'نوشته‌های بلندتر دربارهٔ برنامه‌ریزی زمان، کوچ کردن خودت، نگه داشتن تعادل زندگی و بهتر کردن کار.',
    note: 'مقاله‌ها فعلاً به زبان انگلیسی‌اند.',
    topicsLabel: 'موضوع‌ها',
    home: 'صفحهٔ اصلی',
    topics: [
      { title: 'مهندسی زمان', line: 'زمانت را برنامه‌ریزی کن، اولویت بده و از آن محافظت کن.' },
      { title: 'خودکوچینگ', line: 'هدف‌ها، پرسش‌ها و چرخهٔ ۴۰ روزه.' },
      { title: 'تعادل', line: 'هشت حوزهٔ زندگی، و انتخاب یکی از آن‌ها.' },
      { title: 'کسب‌وکار', line: 'سیستم‌ها، عملیات، بازاریابی و هوش مصنوعی در کار.' },
    ],
    empty: (topic) => `اولین مقاله‌ها دربارهٔ ${topic} در حال نوشته شدن‌اند. تا آن موقع، Shortها هر بار یک ایده از آن را می‌گویند: `,
    watch: 'ویدیوها را ببین',
    bottom: 'ایده‌های تازه، بی‌آنکه مدام سر بزنی.',
    cta: 'عضویت',
    worksheet: 'دریافت ورک‌شیت رایگان',
    rss: 'خوراک RSS',
  },
  ar: {
    title: 'أفكار',
    description:
      'مقالات ميلاد إبراهيمي عن هندسة الوقت والكوتشينغ الذاتي والتوازن وأنظمة الأعمال: الأفكار وراء الـShorts اليومية، مكتوبة.',
    kicker: 'أفكار',
    heading: 'الأفكار وراء الـShorts، *مكتوبة.*',
    subtitle: 'مقالات أطول عن تخطيط وقتك، وتدريب نفسك، والحفاظ على توازن حياتك، وجعل العمل يسير بشكل أفضل.',
    note: 'المقالات حاليًا باللغة الإنجليزية.',
    topicsLabel: 'المواضيع',
    home: 'الرئيسية',
    topics: [
      { title: 'هندسة الوقت', line: 'خطّط لوقتك ورتّب أولوياتك واحمِه.' },
      { title: 'الكوتشينغ الذاتي', line: 'الأهداف والأسئلة ودورة الأربعين يومًا.' },
      { title: 'التوازن', line: 'مجالات الحياة الثمانية، واختيار واحد منها.' },
      { title: 'الأعمال', line: 'الأنظمة والعمليات والتسويق والذكاء الاصطناعي في العمل.' },
    ],
    empty: (topic) => `أولى المقالات عن ${topic} قيد الكتابة. وحتى ذلك الحين، تتناوله الـShorts فكرةً فكرة: `,
    watch: 'شاهد الفيديوهات',
    bottom: 'أفكار جديدة دون أن تضطر إلى العودة للتحقق.',
    cta: 'اشترك',
    worksheet: 'احصل على ورقة العمل المجانية',
    rss: 'خلاصة RSS',
  },
};
