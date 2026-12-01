/**
 * Copy for the short pages (/contact, /newsletter, /privacy) in English,
 * Persian and Arabic. The privacy note describes what the site actually
 * does; when an email service or analytics is switched on, the matching
 * paragraph in each language takes over automatically (Google Analytics
 * when a GA4 id is set in site.ts), but re-read all
 * three when the site's data practice changes.
 */
import type { Lang } from './locales';
import { CONTACT_TOPICS, NEWSLETTER } from '../lib/site';

type Contact = {
  title: string;
  description: string;
  kicker: string;
  heading: string;
  subtitle: string;
  reasons: string;
  topics: readonly string[];
  labels: { email: string; linkedin: string; youtube: string };
  buttons: { email: string; coaching: string; whatsapp: string };
  /** First WhatsApp message, in the page's language. */
  whatsappMessage: string;
};

export const CONTACT_COPY: Record<Lang, Contact> = {
  en: {
    title: 'Contact',
    description: 'Contact Milad Ebrahimi about coaching, workshops for teams, speaking, interviews or the books.',
    kicker: 'Contact',
    heading: 'Write to me. A short note is *enough.*',
    subtitle: "I read every message myself. Tell me who you are and what you have in mind, and I'll reply.",
    reasons: 'Good reasons to write',
    topics: CONTACT_TOPICS,
    labels: { email: 'Email', linkedin: 'LinkedIn', youtube: 'YouTube' },
    buttons: { email: 'Email Milad', coaching: 'Coaching and workshops', whatsapp: 'Message on WhatsApp' },
    whatsappMessage: 'Hi Milad, I found you on miladebrahimi.me.',
  },
  fa: {
    title: 'تماس',
    description: 'برای کوچینگ، کارگاه تیمی، سخنرانی، مصاحبه یا کتاب‌ها با میلاد ابراهیمی در تماس باش.',
    kicker: 'تماس',
    heading: 'برایم بنویس. یک یادداشت کوتاه *کافی است.*',
    subtitle: 'همهٔ پیام‌ها را خودم می‌خوانم. بگو کی هستی و چه در ذهن داری، جوابت را می‌دهم.',
    reasons: 'دلیل‌های خوب برای نوشتن',
    topics: ['کوچینگ شخصی', 'کارگاه برای تیم‌ها', 'سخنرانی و مصاحبه', 'کتاب‌ها', 'همکاری'],
    labels: { email: 'ایمیل', linkedin: 'لینکدین', youtube: 'یوتیوب' },
    buttons: { email: 'ایمیل به میلاد', coaching: 'کوچینگ و کارگاه‌ها', whatsapp: 'پیام در واتس‌اپ' },
    whatsappMessage: 'سلام میلاد، از سایت miladebrahimi.me با شما آشنا شدم.',
  },
  ar: {
    title: 'تواصل',
    description: 'تواصل مع ميلاد إبراهيمي بخصوص الكوتشينغ، أو ورش العمل للفرق، أو المحاضرات والمقابلات، أو الكتب.',
    kicker: 'تواصل',
    heading: 'اكتب لي. رسالة قصيرة *تكفي.*',
    subtitle: 'أقرأ كل رسالة بنفسي. أخبرني من أنت وما الذي تفكر فيه، وسأردّ عليك.',
    reasons: 'أسباب جيدة للتواصل',
    topics: ['الكوتشينغ الشخصي', 'ورش عمل للفرق', 'المحاضرات والمقابلات', 'الكتب', 'التعاون'],
    labels: { email: 'البريد الإلكتروني', linkedin: 'لينكدإن', youtube: 'يوتيوب' },
    buttons: { email: 'راسل ميلاد', coaching: 'الكوتشينغ وورش العمل', whatsapp: 'راسلني على واتساب' },
    whatsappMessage: 'مرحبًا ميلاد، تعرّفت عليك من موقع miladebrahimi.me.',
  },
};

type Newsletter = {
  title: string;
  name: string;
  promise: string;
  kicker: string;
  heading: string;
  cta: string;
  soon: string;
  worksheet: string;
  inside: { kicker: string; heading: string; items: { title: string; line: string }[] };
  noSpam: string;
  /** After signing up (before confirming) and after confirming: pages the email service redirects to. */
  thanks: { title: string; heading: string; text: string };
  confirmed: { title: string; heading: string; text: string; next: string };
};

export const NEWSLETTER_COPY: Record<Lang, Newsletter> = {
  en: {
    title: 'Newsletter',
    name: NEWSLETTER.name,
    promise: NEWSLETTER.promise,
    kicker: 'Newsletter',
    heading: 'One idea a week. *Five minutes* to read.',
    cta: 'Subscribe',
    soon: "The weekly email is starting soon. Get the free Balance Wheel worksheet now and you'll be first to hear when it does.",
    worksheet: 'Get the free worksheet',
    inside: {
      kicker: 'Every Sunday',
      heading: "What's *inside.*",
      items: [
        { title: 'One idea', line: 'A single tool or framework from the books, explained in a few minutes.' },
        { title: 'One exercise', line: 'Something to try that week: a question, a plan, a small habit.' },
        { title: 'The week’s video', line: 'The Saturday long video, for when you want to go deeper.' },
      ],
    },
    noSpam: 'No spam, no selling your address. Unsubscribe with one click from any email.',
    thanks: {
      title: 'Check your inbox',
      heading: 'One last step: *check your inbox.*',
      text: 'I’ve sent you a short email. Press the button in it to confirm your address, and the worksheet will follow. If it isn’t there in a few minutes, look in your spam or promotions folder.',
    },
    confirmed: {
      title: 'You’re in',
      heading: 'You’re in. *Welcome.*',
      text: 'Your address is confirmed. The worksheet is on its way to your inbox, and one practical idea from my books follows every Sunday.',
      next: 'Score your Balance Wheel now',
    },
  },
  fa: {
    title: 'خبرنامه',
    name: 'هفته‌ای یک ایده',
    promise: 'هر یکشنبه یک ایدهٔ کاربردی از کتاب‌هایم. پنج دقیقه خواندن. هر وقت خواستی لغو کن.',
    kicker: 'خبرنامه',
    heading: 'هفته‌ای یک ایده. *پنج دقیقه* خواندن.',
    cta: 'عضویت',
    soon: 'ایمیل هفتگی به‌زودی شروع می‌شود. همین حالا ورک‌شیت رایگان چرخ تعادل را بگیر تا اولین نفری باشی که از شروعش باخبر می‌شود.',
    worksheet: 'دریافت ورک‌شیت رایگان',
    inside: {
      kicker: 'هر یکشنبه',
      heading: 'داخلش *چیست؟*',
      items: [
        { title: 'یک ایده', line: 'یک ابزار یا چارچوب از کتاب‌ها، در چند دقیقه توضیح داده‌شده.' },
        { title: 'یک تمرین', line: 'چیزی برای امتحان در همان هفته: یک پرسش، یک برنامه، یک عادت کوچک.' },
        { title: 'ویدیوی هفته', line: 'ویدیوی بلند شنبه، برای وقتی که می‌خواهی عمیق‌تر شوی.' },
      ],
    },
    noSpam: 'بدون اسپم، بدون فروش آدرس ایمیلت. با یک کلیک از هر ایمیل لغو عضویت کن.',
    thanks: {
      title: 'صندوق ایمیلت را ببین',
      heading: 'یک قدم دیگر: *صندوق ایمیلت را ببین.*',
      text: 'یک ایمیل کوتاه برایت فرستادم. دکمهٔ داخلش را بزن تا آدرست تأیید شود؛ بعد ورک‌شیت می‌رسد. اگر تا چند دقیقهٔ دیگر نیامد، پوشهٔ اسپم یا تبلیغات را هم نگاه کن.',
    },
    confirmed: {
      title: 'عضو شدی',
      heading: 'عضو شدی. *خوش آمدی.*',
      text: 'آدرست تأیید شد. ورک‌شیت در راه صندوق ایمیلت است و هر یکشنبه یک ایدهٔ کاربردی از کتاب‌هایم می‌رسد.',
      next: 'همین حالا به چرخ تعادلت نمره بده',
    },
  },
  ar: {
    title: 'النشرة البريدية',
    name: 'فكرة كل أسبوع',
    promise: 'فكرة عملية واحدة من كتبي كل يوم أحد. خمس دقائق للقراءة. يمكنك إلغاء الاشتراك في أي وقت.',
    kicker: 'النشرة البريدية',
    heading: 'فكرة واحدة في الأسبوع. *خمس دقائق* للقراءة.',
    cta: 'اشترك',
    soon: 'النشرة الأسبوعية تبدأ قريبًا. احصل الآن على ورقة عمل عجلة التوازن المجانية وستكون أول من يعرف عند انطلاقها.',
    worksheet: 'احصل على ورقة العمل المجانية',
    inside: {
      kicker: 'كل يوم أحد',
      heading: 'ماذا *في داخلها؟*',
      items: [
        { title: 'فكرة واحدة', line: 'أداة أو إطار واحد من الكتب، مشروح في دقائق.' },
        { title: 'تمرين واحد', line: 'شيء تجرّبه خلال الأسبوع: سؤال، أو خطة، أو عادة صغيرة.' },
        { title: 'فيديو الأسبوع', line: 'الفيديو الطويل ليوم السبت، لمن يريد التعمق أكثر.' },
      ],
    },
    noSpam: 'لا رسائل مزعجة، ولا بيع لعنوانك. ألغِ الاشتراك بنقرة واحدة من أي رسالة.',
    thanks: {
      title: 'تفقّد بريدك',
      heading: 'خطوة أخيرة: *تفقّد بريدك.*',
      text: 'أرسلت لك رسالة قصيرة. اضغط الزر الذي فيها لتأكيد عنوانك، وستصلك ورقة العمل بعدها. إن لم تصل خلال دقائق، فانظر في مجلد الرسائل المزعجة أو العروض.',
    },
    confirmed: {
      title: 'أنت معنا',
      heading: 'أنت معنا. *أهلًا بك.*',
      text: 'تم تأكيد عنوانك. ورقة العمل في طريقها إلى بريدك، وتصلك كل يوم أحد فكرة عملية من كتبي.',
      next: 'قيّم عجلة توازنك الآن',
    },
  },
};

type Privacy = {
  title: string;
  description: string;
  kicker: string;
  heading: string;
  short: [string, string];
  email: { heading: string; on: string[]; off: string };
  stats: { heading: string; on: string[]; off: string };
  youtube: [string, string[]];
  hosting: [string, string];
  coach: { heading: string; before: string; after: string };
  removal: { heading: string; before: string; after: string };
};

export const PRIVACY_COPY: Record<Lang, Privacy> = {
  en: {
    title: 'Privacy',
    description: 'What miladebrahimi.me collects, why, and how to ask for your data to be removed.',
    kicker: 'Privacy',
    heading: 'What this site collects, *in plain words.*',
    short: ['The short version', 'This site has no accounts, sets no advertising cookies and does not sell or share your data.'],
    email: {
      heading: 'Email',
      on: [
        'If you sign up for the worksheet or the weekly email, your email address is stored by the email service that sends it.',
        'It is used only to send you what you asked for. Every email has an unsubscribe link, and you can ask me to delete your address at any time.',
      ],
      off: 'The site does not collect email addresses at the moment. If you write to me, I use your message only to reply.',
    },
    stats: {
      heading: 'Visitor statistics',
      on: [
        'The site counts visits with Google Analytics. It sets analytics cookies and sends Google the usual details of a visit: the pages you open, the buttons you use, your approximate location and your device type.',
        'I use this only to see which pages are read and which buttons are used. Google signals and ad personalization are switched off, and nothing is used for advertising. Google’s own privacy policy applies, and you can block these cookies in your browser.',
      ],
      off: 'The site does not run visitor analytics at the moment.',
    },
    youtube: [
      'YouTube',
      [
        "Video thumbnails on this site are loaded from YouTube's image servers, so YouTube receives a normal web request (including your IP address) when you view those pages.",
        "Videos inside articles load YouTube's player (from youtube-nocookie.com) only when you press play; other videos open on YouTube itself. Either way, YouTube's own privacy policy applies.",
      ],
    ],
    hosting: ['Fonts and hosting', 'Fonts are served from this site, not from a third-party font service. The site is hosted by Hostinger, which keeps standard server logs.'],
    coach: { heading: 'ME.Coach', before: 'ME.Coach at', after: 'is a separate app with its own account, data and terms.' },
    removal: { heading: 'Questions or removal', before: 'Write to', after: "and I'll answer, or remove what you ask me to remove." },
  },
  fa: {
    title: 'حریم خصوصی',
    description: 'miladebrahimi.me چه چیزهایی جمع می‌کند، چرا، و چطور می‌توانی حذف داده‌هایت را درخواست کنی.',
    kicker: 'حریم خصوصی',
    heading: 'این سایت چه چیزهایی جمع می‌کند، *به زبان ساده.*',
    short: ['به‌طور خلاصه', 'این سایت حساب کاربری ندارد، هیچ کوکی تبلیغاتی نمی‌گذارد و داده‌هایت را نمی‌فروشد و با کسی به اشتراک نمی‌گذارد.'],
    email: {
      heading: 'ایمیل',
      on: [
        'اگر برای ورک‌شیت یا ایمیل هفتگی ثبت‌نام کنی، آدرس ایمیلت نزد سرویس ایمیلی که آن را می‌فرستد ذخیره می‌شود.',
        'فقط برای فرستادن همان چیزی به کار می‌رود که خواسته‌ای. هر ایمیل لینک لغو عضویت دارد و هر وقت بخواهی می‌توانی از من بخواهی آدرست را پاک کنم.',
      ],
      off: 'این سایت فعلاً آدرس ایمیل جمع نمی‌کند. اگر برایم بنویسی، پیامت را فقط برای جواب دادن به کار می‌برم.',
    },
    stats: {
      heading: 'آمار بازدید',
      on: [
        'این سایت بازدیدها را با Google Analytics می‌شمارد. این سرویس کوکی‌های آماری می‌گذارد و جزئیات معمول یک بازدید را برای گوگل می‌فرستد: صفحه‌هایی که باز می‌کنی، دکمه‌هایی که می‌زنی، موقعیت تقریبی‌ات و نوع دستگاهت.',
        'من از این فقط برای دیدن اینکه کدام صفحه‌ها خوانده می‌شوند و از کدام دکمه‌ها استفاده می‌شود استفاده می‌کنم. Google signals و شخصی‌سازی تبلیغات خاموش‌اند و هیچ چیز برای تبلیغات به کار نمی‌رود. سیاست حریم خصوصی خود گوگل اعمال می‌شود و می‌توانی این کوکی‌ها را در مرورگرت مسدود کنی.',
      ],
      off: 'این سایت فعلاً آمار بازدیدکنندگان را جمع نمی‌کند.',
    },
    youtube: [
      'یوتیوب',
      [
        'تصویرهای کوچک ویدیوها در این سایت از سرورهای تصویر یوتیوب بارگذاری می‌شوند، پس وقتی این صفحه‌ها را می‌بینی، یوتیوب یک درخواست معمولی وب (شامل آدرس IP تو) دریافت می‌کند.',
        'ویدیوهای داخل مقاله‌ها پخش‌کنندهٔ یوتیوب را (از youtube-nocookie.com) فقط وقتی بارگذاری می‌کنند که دکمهٔ پخش را بزنی؛ بقیهٔ ویدیوها در خود یوتیوب باز می‌شوند. در هر دو حالت، سیاست حریم خصوصی خود یوتیوب اعمال می‌شود.',
      ],
    ],
    hosting: ['فونت‌ها و میزبانی', 'فونت‌ها از خود این سایت ارائه می‌شوند، نه از یک سرویس فونت بیرونی. میزبانی سایت با Hostinger است که لاگ‌های معمول سرور را نگه می‌دارد.'],
    coach: { heading: 'ME.Coach', before: 'ME.Coach در', after: 'اپی جداست، با حساب کاربری، داده‌ها و شرایط خودش.' },
    removal: { heading: 'پرسش یا حذف', before: 'به', after: 'بنویس تا جوابت را بدهم، یا هر چه خواستی پاک کنم.' },
  },
  ar: {
    title: 'الخصوصية',
    description: 'ما الذي يجمعه miladebrahimi.me، ولماذا، وكيف تطلب حذف بياناتك.',
    kicker: 'الخصوصية',
    heading: 'ما الذي يجمعه هذا الموقع، *بكلمات بسيطة.*',
    short: ['باختصار', 'لا يحتوي هذا الموقع على حسابات، ولا يضع ملفات تعريف ارتباط إعلانية، ولا يبيع بياناتك أو يشاركها.'],
    email: {
      heading: 'البريد الإلكتروني',
      on: [
        'إذا اشتركت للحصول على ورقة العمل أو الرسالة الأسبوعية، يُخزَّن عنوان بريدك لدى خدمة البريد التي ترسلها.',
        'ولا يُستخدم إلا لإرسال ما طلبته. في كل رسالة رابط لإلغاء الاشتراك، ويمكنك أن تطلب مني حذف عنوانك في أي وقت.',
      ],
      off: 'لا يجمع الموقع عناوين البريد الإلكتروني حاليًا. وإذا راسلتني، أستخدم رسالتك للرد عليك فقط.',
    },
    stats: {
      heading: 'إحصاءات الزوار',
      on: [
        'يحصي الموقع الزيارات باستخدام Google Analytics. وهو يضع ملفات تعريف ارتباط إحصائية ويرسل إلى Google التفاصيل المعتادة للزيارة: الصفحات التي تفتحها، والأزرار التي تستخدمها، وموقعك التقريبي، ونوع جهازك.',
        'أستخدم ذلك فقط لمعرفة الصفحات التي تُقرأ والأزرار التي تُستخدم. وقد أُوقفت Google signals وتخصيص الإعلانات، ولا يُستخدم شيء لأغراض إعلانية. وتنطبق سياسة الخصوصية الخاصة بـ Google، ويمكنك حظر ملفات تعريف الارتباط هذه من متصفحك.',
      ],
      off: 'لا يشغّل الموقع أي إحصاءات للزوار حاليًا.',
    },
    youtube: [
      'يوتيوب',
      [
        'تُحمَّل الصور المصغّرة للفيديوهات في هذا الموقع من خوادم صور يوتيوب، لذلك يتلقى يوتيوب طلب ويب عاديًا (يتضمن عنوان IP الخاص بك) عند عرض تلك الصفحات.',
        'أما الفيديوهات داخل المقالات فلا تحمّل مشغّل يوتيوب (من youtube-nocookie.com) إلا عند الضغط على زر التشغيل، وتُفتح الفيديوهات الأخرى على يوتيوب نفسه. وفي الحالتين تنطبق سياسة الخصوصية الخاصة بيوتيوب.',
      ],
    ],
    hosting: ['الخطوط والاستضافة', 'تُقدَّم الخطوط من هذا الموقع نفسه، لا من خدمة خطوط خارجية. والموقع مستضاف لدى Hostinger، التي تحتفظ بسجلات الخادم المعتادة.'],
    coach: { heading: 'ME.Coach', before: 'ME.Coach على', after: 'تطبيق منفصل له حساباته وبياناته وشروطه الخاصة.' },
    removal: { heading: 'أسئلة أو حذف', before: 'اكتب إلى', after: 'وسأجيبك، أو أحذف ما تطلب حذفه.' },
  },
};

type NotFound = { title: string; heading: [string, string]; text: string; home: string; ideas: string; worksheet: string };

export const NOT_FOUND_COPY: Record<Lang, NotFound> = {
  en: {
    title: 'Page not found',
    heading: ['This page has ', 'moved.'],
    text: 'The site was reorganised, so an old link may point nowhere. Everything is still here.',
    home: 'Home',
    ideas: 'Ideas',
    worksheet: 'Free worksheet',
  },
  fa: {
    title: 'صفحه پیدا نشد',
    heading: ['این صفحه ', 'جابه‌جا شده است.'],
    text: 'ساختار سایت تغییر کرده است، برای همین ممکن است یک لینک قدیمی به جایی نرسد. همه چیز هنوز اینجاست.',
    home: 'صفحهٔ اصلی',
    ideas: 'ایده‌ها',
    worksheet: 'ورک‌شیت رایگان',
  },
  ar: {
    title: 'الصفحة غير موجودة',
    heading: ['هذه الصفحة ', 'انتقلت.'],
    text: 'أُعيد تنظيم الموقع، لذلك قد لا يقود رابط قديم إلى أي مكان. كل شيء ما زال هنا.',
    home: 'الرئيسية',
    ideas: 'أفكار',
    worksheet: 'ورقة العمل المجانية',
  },
};

type Search = { title: string; description: string; kicker: string; heading: string; noscript: string };

/** /search/ (roadmap 34): Pagefind's own interface supplies the field and results text. */
export const SEARCH_COPY: Record<Lang, Search> = {
  en: {
    title: 'Search',
    description: 'Search the articles, tools and pages on miladebrahimi.me.',
    kicker: 'Search',
    heading: 'Find an idea, a tool or a *page.*',
    noscript: 'Search needs JavaScript. Everything is also linked from the menu and the Ideas page.',
  },
  fa: {
    title: 'جست‌وجو',
    description: 'جست‌وجو در مقاله‌ها، ابزارها و صفحه‌های miladebrahimi.me.',
    kicker: 'جست‌وجو',
    heading: 'یک ایده، یک ابزار یا یک *صفحه* پیدا کن.',
    noscript: 'جست‌وجو به JavaScript نیاز دارد. همه چیز از منو و صفحهٔ ایده‌ها هم در دسترس است.',
  },
  ar: {
    title: 'البحث',
    description: 'ابحث في المقالات والأدوات والصفحات على miladebrahimi.me.',
    kicker: 'البحث',
    heading: 'اعثر على فكرة أو أداة أو *صفحة.*',
    noscript: 'يحتاج البحث إلى JavaScript. وكل شيء متاح أيضًا من القائمة وصفحة الأفكار.',
  },
};
