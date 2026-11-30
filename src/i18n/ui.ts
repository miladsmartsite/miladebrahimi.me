/**
 * Interface text shared by every page (header, footer, common buttons) in
 * English, Persian and Arabic. Persian and Arabic are Milad's own languages;
 * the brand name, the "ME" monogram and book titles stay in English.
 */
import type { Lang } from './locales';

type UI = {
  nav: Record<'start' | 'videos' | 'ideas' | 'books' | 'products' | 'coaching' | 'about', string>;
  freeWorksheet: string;
  getWorksheet: string;
  menu: string;
  close: string;
  skip: string;
  homeLabel: string;
  langSwitch: string;
  mainNav: string;
  portraitAlt: string;
  /** Shown on an English page to visitors whose browser prefers this language (empty for English). */
  langHint: { text: string; link: string; close: string };
  englishOnly: string;
  footer: {
    blurb: string;
    explore: string;
    more: string;
    follow: string;
    wheel: string;
    newsletter: string;
    workResume: string;
    contact: string;
    privacy: string;
    search: string;
    faq: string;
    glossary: string;
    media: string;
    email: string;
    place: string;
    tagline: string;
  };
};

export const UI: Record<Lang, UI> = {
  en: {
    nav: { start: 'Start here', videos: 'Videos', ideas: 'Ideas', books: 'Books', products: 'Products', coaching: 'Coaching', about: 'About' },
    freeWorksheet: 'Free worksheet',
    getWorksheet: 'Get the free worksheet',
    menu: 'Menu',
    close: 'Close',
    skip: 'Skip to content',
    homeLabel: 'Milad Ebrahimi, home',
    langSwitch: 'Language',
    mainNav: 'Main',
    portraitAlt: 'Portrait of Milad Ebrahimi',
    langHint: { text: '', link: '', close: '' },
    englishOnly: 'in English',
    footer: {
      blurb: 'One practical idea a day from my books, on YouTube. Start with the free Balance Wheel worksheet.',
      explore: 'Explore',
      more: 'More',
      follow: 'Follow',
      wheel: 'Balance Wheel (online)',
      newsletter: 'Newsletter',
      workResume: 'Work & resume',
      contact: 'Contact',
      privacy: 'Privacy',
      search: 'Search',
      faq: 'Questions',
      glossary: 'Glossary',
      media: 'Media kit',
      email: 'Email',
      place: 'Muscat, Oman',
      tagline: 'Engineer your time · Coach yourself · Live in balance',
    },
  },
  fa: {
    nav: { start: 'از اینجا شروع کن', videos: 'ویدیوها', ideas: 'ایده‌ها', books: 'کتاب‌ها', products: 'محصولات', coaching: 'کوچینگ', about: 'درباره من' },
    freeWorksheet: 'ورک‌شیت رایگان',
    getWorksheet: 'دریافت ورک‌شیت رایگان',
    menu: 'منو',
    close: 'بستن',
    skip: 'رفتن به محتوا',
    homeLabel: 'میلاد ابراهیمی، صفحه اصلی',
    langSwitch: 'زبان',
    mainNav: 'منوی اصلی',
    portraitAlt: 'تصویر میلاد ابراهیمی',
    langHint: { text: 'این صفحه به فارسی هم هست.', link: 'خواندن به فارسی', close: 'بستن' },
    englishOnly: 'به انگلیسی',
    footer: {
      blurb: 'هر روز یک ایدهٔ کاربردی از کتاب‌هایم، در یوتیوب. با ورک‌شیت رایگان چرخ تعادل شروع کن.',
      explore: 'بخش‌ها',
      more: 'بیشتر',
      follow: 'دنبال کنید',
      wheel: 'چرخ تعادل (آنلاین)',
      newsletter: 'خبرنامه',
      workResume: 'سوابق و رزومه',
      contact: 'تماس',
      privacy: 'حریم خصوصی',
      search: 'جست‌وجو',
      faq: 'پرسش‌های پرتکرار',
      glossary: 'واژه‌نامه',
      media: 'کیت رسانه‌ای',
      email: 'ایمیل',
      place: 'مسقط، عمان',
      tagline: 'زمانت را مهندسی کن · خودت را کوچ کن · در تعادل زندگی کن',
    },
  },
  ar: {
    nav: { start: 'ابدأ من هنا', videos: 'الفيديوهات', ideas: 'أفكار', books: 'الكتب', products: 'المنتجات', coaching: 'الكوتشينغ', about: 'عنّي' },
    freeWorksheet: 'ورقة مجانية',
    getWorksheet: 'احصل على ورقة العمل المجانية',
    menu: 'القائمة',
    close: 'إغلاق',
    skip: 'انتقل إلى المحتوى',
    homeLabel: 'ميلاد إبراهيمي، الصفحة الرئيسية',
    langSwitch: 'اللغة',
    mainNav: 'القائمة الرئيسية',
    portraitAlt: 'صورة ميلاد إبراهيمي',
    langHint: { text: 'هذه الصفحة متاحة بالعربية أيضًا.', link: 'اقرأها بالعربية', close: 'إغلاق' },
    englishOnly: 'بالإنجليزية',
    footer: {
      blurb: 'فكرة عملية واحدة كل يوم من كتبي على يوتيوب. ابدأ بورقة عمل عجلة التوازن المجانية.',
      explore: 'الأقسام',
      more: 'المزيد',
      follow: 'تابعني',
      wheel: 'عجلة التوازن (أونلاين)',
      newsletter: 'النشرة البريدية',
      workResume: 'الخبرة والسيرة الذاتية',
      contact: 'تواصل',
      privacy: 'الخصوصية',
      search: 'البحث',
      faq: 'أسئلة شائعة',
      glossary: 'المصطلحات',
      media: 'الملف الإعلامي',
      email: 'البريد الإلكتروني',
      place: 'مسقط، عُمان',
      tagline: 'هندِس وقتك · درّب نفسك · عِش في توازن',
    },
  },
};
