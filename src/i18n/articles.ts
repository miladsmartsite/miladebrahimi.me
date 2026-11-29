/**
 * Interface text around an article (header, contents, sharing, author,
 * reading next, the worksheet band) in English, Persian and Arabic. The
 * articles themselves are translated as Markdown files in
 * src/content/articles-i18n/<lang>/<article id>.md.
 */
import type { Lang } from './locales';

type ArticleUI = {
  ideas: string;
  author: string;
  dateLocale: string;
  minRead: (minutes: number) => string;
  contents: string;
  tocLabel: string;
  share: string;
  shareOn: (title: string) => string;
  copy: string;
  copyAria: string;
  copied: string;
  copyFailed: string;
  watch: string;
  video: string;
  play: (title: string) => string;
  watchOnYouTube: string;
  englishVideo?: string;
  readNext: string;
  moreArticles: string;
  older: string;
  newer: string;
  allIdeas: string;
  browse: string;
  aboutAuthor: string;
  bio: string;
  moreAbout: string;
  worksheet: { kicker: string; heading: [string, string]; cta: string };
};

export const ARTICLE_UI: Record<Lang, ArticleUI> = {
  en: {
    ideas: 'Ideas',
    author: 'Milad Ebrahimi',
    dateLocale: 'en-GB',
    minRead: (m) => `${m} min read`,
    contents: 'Contents',
    tocLabel: 'Table of contents',
    share: 'Share',
    shareOn: (title) => `Share "${title}" on LinkedIn`,
    copy: 'Copy Link',
    copyAria: 'Copy link to this article',
    copied: 'Copied',
    copyFailed: 'Copy failed',
    watch: 'Watch the video',
    video: 'Video',
    play: (title) => `Play video: ${title}`,
    watchOnYouTube: 'Watch on YouTube',
    readNext: 'Read next',
    moreArticles: 'More articles',
    older: '← Older',
    newer: 'Newer →',
    allIdeas: 'All ideas →',
    browse: 'Browse by topic',
    aboutAuthor: 'About the author',
    bio: 'Productivity coach with 10+ years of coaching, author of Self-Coaching Blueprint and Time Engineering, and founder of ME Academy. Based in Muscat, Oman.',
    moreAbout: 'More about Milad →',
    worksheet: { kicker: 'Free worksheet', heading: ['Rate your life in ', '8 numbers.'], cta: 'Get the Balance Wheel worksheet' },
  },
  fa: {
    ideas: 'ایده‌ها',
    author: 'میلاد ابراهیمی',
    dateLocale: 'fa-IR-u-ca-gregory',
    minRead: (m) => `${m} دقیقه مطالعه`,
    contents: 'فهرست',
    tocLabel: 'فهرست مطالب',
    share: 'اشتراک',
    shareOn: (title) => `اشتراک «${title}» در لینکدین`,
    copy: 'کپی لینک',
    copyAria: 'کپی لینک این مقاله',
    copied: 'کپی شد',
    copyFailed: 'کپی نشد',
    watch: 'ویدیو را ببین',
    video: 'ویدیو',
    play: (title) => `پخش ویدیو: ${title}`,
    watchOnYouTube: 'تماشا در یوتیوب',
    englishVideo: 'ویدیو به زبان انگلیسی است.',
    readNext: 'بعدی را بخوان',
    moreArticles: 'مقاله‌های دیگر',
    older: '→ قدیمی‌تر',
    newer: 'تازه‌تر ←',
    allIdeas: 'همهٔ ایده‌ها ←',
    browse: 'مرور بر اساس موضوع',
    aboutAuthor: 'دربارهٔ نویسنده',
    bio: 'کوچ بهره‌وری با بیش از ۱۰ سال سابقهٔ کوچینگ، نویسندهٔ Self-Coaching Blueprint و Time Engineering، و بنیان‌گذار ME Academy. ساکن مسقط، عمان.',
    moreAbout: 'بیشتر دربارهٔ میلاد ←',
    worksheet: { kicker: 'ورک‌شیت رایگان', heading: ['به زندگی‌ات با ', '۸ عدد نمره بده.'], cta: 'دریافت ورک‌شیت چرخ تعادل' },
  },
  ar: {
    ideas: 'أفكار',
    author: 'ميلاد إبراهيمي',
    dateLocale: 'ar-OM-u-ca-gregory-nu-arab',
    minRead: (m) => `قراءة ${m} ${m >= 3 && m <= 10 ? 'دقائق' : 'دقيقة'}`,
    contents: 'المحتويات',
    tocLabel: 'جدول المحتويات',
    share: 'شارك',
    shareOn: (title) => `شارك «${title}» على لينكدإن`,
    copy: 'نسخ الرابط',
    copyAria: 'نسخ رابط هذه المقالة',
    copied: 'تم النسخ',
    copyFailed: 'تعذّر النسخ',
    watch: 'شاهد الفيديو',
    video: 'فيديو',
    play: (title) => `تشغيل الفيديو: ${title}`,
    watchOnYouTube: 'شاهده على يوتيوب',
    englishVideo: 'الفيديو باللغة الإنجليزية.',
    readNext: 'اقرأ بعد ذلك',
    moreArticles: 'مقالات أخرى',
    older: '→ الأقدم',
    newer: 'الأحدث ←',
    allIdeas: 'كل الأفكار ←',
    browse: 'تصفّح حسب الموضوع',
    aboutAuthor: 'عن الكاتب',
    bio: 'كوتش إنتاجية بخبرة تزيد على ١٠ سنوات في الكوتشينغ، ومؤلف Self-Coaching Blueprint وTime Engineering، ومؤسس ME Academy. مقيم في مسقط، عُمان.',
    moreAbout: 'المزيد عن ميلاد ←',
    worksheet: { kicker: 'ورقة عمل مجانية', heading: ['قيّم حياتك في ', '٨ أرقام.'], cta: 'احصل على ورقة عمل عجلة التوازن' },
  },
};
