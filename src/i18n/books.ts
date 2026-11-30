/**
 * /books copy in English, Persian and Arabic. Book titles and subtitles stay
 * in English (as published); descriptions are translated here, keyed by the
 * book's id in src/content/books. English descriptions come from the
 * collection itself.
 */
import type { Lang } from './locales';

type Books = {
  title: string;
  description: string;
  kicker: string;
  heading: string;
  subtitle: string;
  pillar: string;
  book: string;
  languages: Record<string, string>;
  buy: string;
  more: string;
  tryWheel: string;
  persianNote: string;
  planner: { kicker: string; description?: string; cta: string };
  descriptions: Record<string, string>;
};

export const BOOKS_COPY: Record<Lang, Books> = {
  en: {
    title: 'Books',
    description:
      'Books by Milad Ebrahimi: Self-Coaching Blueprint, Time Engineering and The Balance Book. A decade of coaching on time, self-leadership and balance.',
    kicker: 'Books',
    heading: 'Three books, *one system.*',
    subtitle:
      'Time Engineering came first, then The Balance Book, then Self-Coaching Blueprint. Each one is a pillar of the same practice, and every daily Short comes from them.',
    pillar: 'Pillar',
    book: 'Book',
    languages: {},
    buy: 'Get the book',
    more: 'More about this book',
    tryWheel: 'Try the Balance Wheel from the book, free',
    persianNote: 'Published in Persian. Its ideas appear in English in the daily Shorts and the articles.',
    planner: { kicker: 'Companion · Print', cta: 'Get it on Amazon' },
    descriptions: {},
  },
  fa: {
    title: 'کتاب‌ها',
    description:
      'کتاب‌های میلاد ابراهیمی: Self‑Coaching Blueprint، Time Engineering و The Balance Book. یک دهه کوچینگ دربارهٔ زمان، رهبری خود و تعادل.',
    kicker: 'کتاب‌ها',
    heading: 'سه کتاب، یک *سیستم.*',
    subtitle:
      'اول Time Engineering آمد، بعد The Balance Book و بعد Self‑Coaching Blueprint. هر کدام یکی از ستون‌های یک روش‌اند و هر Short روزانه از دل آن‌ها می‌آید.',
    pillar: 'ستون',
    book: 'کتاب',
    languages: { English: 'انگلیسی', Persian: 'فارسی' },
    buy: 'تهیهٔ کتاب',
    more: 'بیشتر دربارهٔ این کتاب',
    tryWheel: 'چرخ تعادلِ کتاب را رایگان امتحان کن',
    persianNote: 'به زبان فارسی منتشر شده است. ایده‌هایش به انگلیسی در Shortهای روزانه و مقاله‌ها می‌آیند.',
    planner: {
      kicker: 'همراه کتاب · نسخهٔ چاپی',
      description: 'دفتر برنامه‌ریزی چاپی که از ابزارهای Self‑Coaching Blueprint ساخته شده: چرخ تعادلت، یک حوزهٔ انتخاب‌شده و ۴۰ روز برنامهٔ صبح و پرسش‌های شب.',
      cta: 'خرید از Amazon',
    },
    descriptions: {
      'self-coaching-blueprint':
        'راهنمایی بین‌المللی برای حرفه‌ای‌هایی که می‌خواهند با مدل‌های ساختاریافتهٔ خودکوچینگ و چارچوب‌های کاربردی و عملی، توانایی‌هایشان را شکوفا کنند. ابزارها و راهبردهایی برای رشد شخصی، افزایش بهره‌وری و موفقیت ماندگار در زندگی حرفه‌ای و شخصی.',
      'the-balance-book': 'دربارهٔ کمک به خواننده برای یافتن تعادل میان زندگی شخصی و حرفه‌ای، از راه خودآگاهی و هم‌راستا کردن زمان.',
      'time-engineering': 'راهنمایی کاربردی برای تسلط بر زمان و بهره‌وری، ویژهٔ حرفه‌ای‌ها و دانشجویان فارسی‌زبان.',
    },
  },
  ar: {
    title: 'الكتب',
    description:
      'كتب ميلاد إبراهيمي: Self‑Coaching Blueprint وTime Engineering وThe Balance Book. عقد من الكوتشينغ في الوقت وقيادة الذات والتوازن.',
    kicker: 'الكتب',
    heading: 'ثلاثة كتب، *نظام واحد.*',
    subtitle:
      'جاء Time Engineering أولًا، ثم The Balance Book، ثم Self‑Coaching Blueprint. كل كتاب ركيزة من ركائز الممارسة نفسها، ومنها يأتي كل Short يومي.',
    pillar: 'ركيزة',
    book: 'كتاب',
    languages: { English: 'الإنجليزية', Persian: 'الفارسية' },
    buy: 'احصل على الكتاب',
    more: 'المزيد عن هذا الكتاب',
    tryWheel: 'جرّب عجلة التوازن من الكتاب مجانًا',
    persianNote: 'صدر باللغة الفارسية. تظهر أفكاره بالإنجليزية في الـShorts اليومية والمقالات.',
    planner: {
      kicker: 'رفيق الكتاب · نسخة مطبوعة',
      description: 'مخطط مطبوع مبني على أدوات Self‑Coaching Blueprint: عجلة التوازن الخاصة بك، ومجال واحد مختار، وأربعون يومًا من خطط الصباح وأسئلة المساء.',
      cta: 'احصل عليه من Amazon',
    },
    descriptions: {
      'self-coaching-blueprint':
        'دليل دولي للمهنيين الذين يسعون إلى إطلاق إمكاناتهم من خلال نماذج منظَّمة للكوتشينغ الذاتي وأطر عملية قابلة للتطبيق. يقدّم أدوات واستراتيجيات لتعزيز النمو الشخصي ورفع الإنتاجية وتحقيق نجاح دائم في الحياة المهنية والشخصية.',
      'the-balance-book': 'يركّز على مساعدة القرّاء في إيجاد التوازن بين الحياة الشخصية والمهنية من خلال الوعي الذاتي ومواءمة الوقت.',
      'time-engineering': 'دليل عملي لإتقان الوقت والإنتاجية، موجَّه للمهنيين والطلاب الناطقين بالفارسية.',
    },
  },
};
