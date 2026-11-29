/**
 * Interface text around an article (header, contents, sharing, author,
 * reading next, the worksheet band) in English, Persian and Arabic. The
 * articles themselves are translated as Markdown files in
 * src/content/articles-i18n/<lang>/<article id>.md.
 */
import type { Lang } from './locales';
import { DATE_LOCALE } from './dates';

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
  /** Roadmap 12: the next step after an article, by topic slug. */
  tryIt: Record<string, { kicker: string; title: string; text: string; cta: string; href: string }>;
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
    tryIt: {
      'time-engineering': { kicker: 'Try it', title: 'Plan your next forty days', text: 'Turn one goal into a small daily action, with a calendar and a page for every morning and night.', cta: 'Make your 40-day plan', href: '/forty-days/' },
      'self-coaching': { kicker: 'Try it', title: 'Turn this into your forty days', text: 'One goal, one micro-action, forty days: a printable calendar and a morning-and-night page.', cta: 'Make your 40-day plan', href: '/forty-days/' },
      balance: { kicker: 'Try it', title: 'Rate your life in eight numbers', text: 'Score the eight areas of your life and see where your wheel is flat. Two minutes, private.', cta: 'Open the Balance Wheel', href: '/balance-wheel/' },
      business: { kicker: 'For teams', title: 'Bring this to your team', text: 'Practical workshops in Muscat, across the Gulf or online: a tool people can use the next morning.', cta: 'Workshops for teams', href: '/coaching/#workshops' },
    },
  },
  fa: {
    ideas: 'ایده‌ها',
    author: 'میلاد ابراهیمی',
    dateLocale: DATE_LOCALE.fa,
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
    bio: 'کوچ بهره‌وری با بیش از ۱۰ سال سابقهٔ کوچینگ، نویسندهٔ Self‑Coaching Blueprint و Time Engineering، و بنیان‌گذار ME Academy. ساکن مسقط، عمان.',
    moreAbout: 'بیشتر دربارهٔ میلاد ←',
    worksheet: { kicker: 'ورک‌شیت رایگان', heading: ['به زندگی‌ات با ', '۸ عدد نمره بده.'], cta: 'دریافت ورک‌شیت چرخ تعادل' },
    tryIt: {
      'time-engineering': { kicker: 'امتحانش کن', title: 'چهل روز آینده‌ات را برنامه‌ریزی کن', text: 'یک هدف را به یک کار کوچک روزانه تبدیل کن، با تقویم و برگه‌ای برای هر صبح و شب.', cta: 'برنامهٔ ۴۰ روزه‌ات را بساز', href: '/forty-days/' },
      'self-coaching': { kicker: 'امتحانش کن', title: 'این را به چهل روزِ خودت تبدیل کن', text: 'یک هدف، یک کار خُرد، چهل روز: تقویم قابل چاپ و برگهٔ صبح و شب.', cta: 'برنامهٔ ۴۰ روزه‌ات را بساز', href: '/forty-days/' },
      balance: { kicker: 'امتحانش کن', title: 'به زندگی‌ات با هشت عدد نمره بده', text: 'به هشت حوزهٔ زندگی‌ات نمره بده و ببین چرخت کجا صاف شده. دو دقیقه، کاملاً خصوصی.', cta: 'باز کردن چرخ تعادل', href: '/balance-wheel/' },
      business: { kicker: 'برای تیم‌ها', title: 'این را به تیمت ببر', text: 'کارگاه‌های کاربردی در مسقط، کشورهای حاشیهٔ خلیج فارس یا آنلاین: ابزاری که فردا صبح به کار می‌آید.', cta: 'کارگاه برای تیم‌ها', href: '/coaching/#workshops' },
    },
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
    bio: 'كوتش إنتاجية بخبرة تزيد على ١٠ سنوات في الكوتشينغ، ومؤلف Self‑Coaching Blueprint وTime Engineering، ومؤسس ME Academy. مقيم في مسقط، عُمان.',
    moreAbout: 'المزيد عن ميلاد ←',
    worksheet: { kicker: 'ورقة عمل مجانية', heading: ['قيّم حياتك في ', '٨ أرقام.'], cta: 'احصل على ورقة عمل عجلة التوازن' },
    tryIt: {
      'time-engineering': { kicker: 'جرّبها', title: 'خطّط لأيامك الأربعين القادمة', text: 'حوّل هدفًا واحدًا إلى فعل يومي صغير، مع تقويم وصفحة لكل صباح ومساء.', cta: 'اصنع خطتك لأربعين يومًا', href: '/forty-days/' },
      'self-coaching': { kicker: 'جرّبها', title: 'حوّل هذا إلى أيامك الأربعين', text: 'هدف واحد، وفعل صغير واحد، وأربعون يومًا: تقويم للطباعة وصفحة للصباح والمساء.', cta: 'اصنع خطتك لأربعين يومًا', href: '/forty-days/' },
      balance: { kicker: 'جرّبها', title: 'قيّم حياتك في ثمانية أرقام', text: 'قيّم مجالات حياتك الثمانية وانظر أين تتسطّح عجلتك. دقيقتان، وبخصوصية تامة.', cta: 'افتح عجلة التوازن', href: '/balance-wheel/' },
      business: { kicker: 'للفرق', title: 'انقل هذا إلى فريقك', text: 'ورش عمل عملية في مسقط وفي أنحاء الخليج أو أونلاين: أداة يستخدمها الناس صباح اليوم التالي.', cta: 'ورش عمل للفرق', href: '/coaching/#workshops' },
    },
  },
};
