/**
 * Reference pages (roadmap 18–21, 24), approved by Milad on 30 Nov 2026 from
 * docs/drafts/content-pages.md: /faq/, /glossary/, /media/, one page per
 * pillar (/ideas/<pillar>/) and one per book (/books/<id>/). Every line comes
 * from the site, the 40-day article or the About page; nothing new is
 * claimed. Links are English paths (localized where the page is
 * translated); tool and video labels reuse VIDEO_PAGE.related.
 */
import type { Lang } from './locales';

type Link = { href: string; label: string };

type Faq = { title: string; description: string; kicker: string; heading: string; subtitle: string; items: { q: string; a: string; link?: Link }[] };

export const FAQ_COPY: Record<Lang, Faq> = {
  en: {
    title: 'Questions',
    description: 'Short answers about Milad Ebrahimi, the Balance Wheel, the 40-day cycle, ME.Coach, coaching, workshops and the languages of the site.',
    kicker: 'Questions',
    heading: 'Short answers to *common questions.*',
    subtitle: 'About me, the tools from my books, coaching and this site.',
    items: [
      {
        q: 'Who is Milad Ebrahimi?',
        a: 'A productivity coach with more than ten years of coaching, an author and international trainer, and the founder of ME Academy. He is based in Muscat, Oman, and shares one practical idea from his books every day on YouTube.',
        link: { href: '/about/', label: 'About me' },
      },
      {
        q: 'What is the Balance Wheel?',
        a: 'A self-assessment from Self-Coaching Blueprint (pp. 49–67). You score eight areas of your life from 1 to 10 (business, finance, lifestyle, health, relationships, social, mental and spiritual), connect the points, and look for the flat spots. It is free online and as a printable worksheet.',
        link: { href: '/balance-wheel/', label: 'Score your Balance Wheel' },
      },
      {
        q: 'Are my Balance Wheel scores private?',
        a: 'Yes. The online wheel keeps your scores on your own device; nothing is sent anywhere unless you choose to share a link or an image of your wheel.',
      },
      {
        q: 'What is the 40-day cycle?',
        a: 'The routine from Self-Coaching Blueprint: choose an area and a goal you can reach in forty days or less, break it into a small daily action, and run a short morning balance and two night questions every day (pp. 78–98).',
        link: { href: '/forty-days/', label: 'Make your 40-day plan' },
      },
      {
        q: 'What is ME.Coach?',
        a: 'The self-coaching app built on Self-Coaching Blueprint: the Balance Wheel test and the book’s other self-assessments, goals broken into small daily actions, and morning and night check-ins on the 40-day cycle. It starts with a 7-day free trial.',
        link: { href: '/coach/', label: 'Try ME.Coach' },
      },
      {
        q: 'How does 1:1 coaching work?',
        a: 'Monthly coaching built on the 40-day self-coaching cycle. Send a short note about where you are and the one area you want to change; we have a short call to see if it fits; then you start your first 40-day cycle. Places are limited, and every application gets a personal reply.',
        link: { href: '/coaching/#coaching', label: 'Apply for coaching' },
      },
      {
        q: 'Do you run workshops for companies?',
        a: 'Yes: practical sessions for teams in Muscat, across the Gulf, or online, on time engineering, goals that work, self-coaching for leaders and the Balance Wheel.',
        link: { href: '/coaching/#workshops', label: 'Enquire about a workshop' },
      },
      {
        q: 'In which languages is the content?',
        a: 'The site is in English, Persian and Arabic. The daily videos and Self-Coaching Blueprint are in English; Time Engineering and The Balance Book were published in Persian.',
      },
      {
        q: 'How can I contact Milad?',
        a: 'By email or on LinkedIn; the Contact page has both. Every message is read personally.',
        link: { href: '/contact/', label: 'Contact' },
      },
    ],
  },
  fa: {
    title: 'پرسش‌های پرتکرار',
    description: 'پاسخ‌های کوتاه دربارهٔ میلاد ابراهیمی، چرخ تعادل، چرخهٔ ۴۰ روزه، ME.Coach، کوچینگ، کارگاه‌ها و زبان‌های سایت.',
    kicker: 'پرسش‌ها',
    heading: 'پاسخ‌های کوتاه به *پرسش‌های پرتکرار.*',
    subtitle: 'دربارهٔ من، ابزارهای کتاب‌هایم، کوچینگ و همین سایت.',
    items: [
      {
        q: 'میلاد ابراهیمی کیست؟',
        a: 'کوچ بهره‌وری با بیش از ده سال سابقهٔ کوچینگ، نویسنده و مدرس بین‌المللی، و بنیان‌گذار ME Academy. ساکن مسقط، عمان است و هر روز یک ایدهٔ کاربردی از کتاب‌هایش را در یوتیوب به اشتراک می‌گذارد.',
        link: { href: '/about/', label: 'درباره من' },
      },
      {
        q: 'چرخ تعادل چیست؟',
        a: 'یک خودارزیابی از کتاب Self‑Coaching Blueprint (صفحهٔ ۴۹ تا ۶۷). به هشت حوزهٔ زندگی‌ات از ۱ تا ۱۰ نمره می‌دهی (کسب‌وکار، مالی، سبک زندگی، سلامت، روابط، اجتماعی، ذهنی و معنوی)، نقطه‌ها را به هم وصل می‌کنی و دنبال جاهای صاف می‌گردی. نسخهٔ آنلاین و ورک‌شیت چاپی‌اش رایگان است.',
        link: { href: '/balance-wheel/', label: 'به چرخ تعادلت نمره بده' },
      },
      {
        q: 'نمره‌های چرخ تعادلم خصوصی می‌ماند؟',
        a: 'بله. چرخ آنلاین نمره‌هایت را روی دستگاه خودت نگه می‌دارد؛ هیچ چیزی جایی فرستاده نمی‌شود، مگر اینکه خودت بخواهی لینک یا تصویر چرخت را به اشتراک بگذاری.',
      },
      {
        q: 'چرخهٔ ۴۰ روزه چیست؟',
        a: 'روال کتاب Self‑Coaching Blueprint: یک حوزه و هدفی را انتخاب می‌کنی که در چهل روز یا کمتر به آن برسی، آن را به یک کار خُرد روزانه می‌شکنی، و هر روز یک تعادل صبح کوتاه و دو پرسش شب انجام می‌دهی (صفحهٔ ۷۸ تا ۹۸).',
        link: { href: '/forty-days/', label: 'برنامهٔ ۴۰ روزه‌ات را بساز' },
      },
      {
        q: 'ME.Coach چیست؟',
        a: 'اپ خودکوچینگی که بر پایهٔ Self‑Coaching Blueprint ساخته شده: آزمون چرخ تعادل و دیگر خودارزیابی‌های کتاب، هدف‌هایی که به کارهای خُرد روزانه شکسته می‌شوند، و بررسی صبح و شب در چرخهٔ ۴۰ روزه. با ۷ روز آزمایش رایگان شروع می‌شود.',
        link: { href: '/coach/', label: 'ME.Coach را امتحان کن' },
      },
      {
        q: 'کوچینگ فردی چطور است؟',
        a: 'کوچینگ ماهانه بر پایهٔ چرخهٔ ۴۰ روزهٔ خودکوچینگ. یک یادداشت کوتاه بفرست که کجا ایستاده‌ای و کدام حوزه را می‌خواهی تغییر بدهی؛ یک تماس کوتاه داریم تا ببینیم مناسب است یا نه؛ بعد اولین چرخهٔ ۴۰ روزه‌ات را شروع می‌کنی. ظرفیت محدود است و به هر درخواست شخصاً جواب داده می‌شود.',
        link: { href: '/coaching/#coaching', label: 'درخواست کوچینگ' },
      },
      {
        q: 'برای شرکت‌ها کارگاه برگزار می‌کنی؟',
        a: 'بله: جلسه‌های کاربردی برای تیم‌ها، حضوری در مسقط و کشورهای خلیج فارس یا آنلاین، دربارهٔ مهندسی زمان، هدف‌هایی که جواب می‌دهند، خودکوچینگ برای رهبران و چرخ تعادل.',
        link: { href: '/coaching/#workshops', label: 'استعلام کارگاه' },
      },
      {
        q: 'محتوا به چه زبان‌هایی است؟',
        a: 'سایت به انگلیسی، فارسی و عربی است. ویدیوهای روزانه و Self‑Coaching Blueprint به انگلیسی‌اند؛ Time Engineering و The Balance Book به فارسی منتشر شده‌اند.',
      },
      {
        q: 'چطور با میلاد در تماس باشم؟',
        a: 'با ایمیل یا در LinkedIn؛ هر دو در صفحهٔ تماس هست. هر پیامی را خودم می‌خوانم.',
        link: { href: '/contact/', label: 'تماس' },
      },
    ],
  },
  ar: {
    title: 'أسئلة شائعة',
    description: 'إجابات قصيرة عن ميلاد إبراهيمي، وعجلة التوازن، ودورة الأربعين يومًا، وME.Coach، والكوتشينغ، وورش العمل، ولغات الموقع.',
    kicker: 'أسئلة',
    heading: 'إجابات قصيرة عن *الأسئلة الشائعة.*',
    subtitle: 'عنّي، وعن أدوات كتبي، والكوتشينغ، وهذا الموقع.',
    items: [
      {
        q: 'من هو ميلاد إبراهيمي؟',
        a: 'كوتش إنتاجية بخبرة تزيد على عشر سنوات في الكوتشينغ، ومؤلف ومدرّب دولي، ومؤسس ME Academy. يقيم في مسقط، عُمان، ويشارك كل يوم فكرة عملية من كتبه على يوتيوب.',
        link: { href: '/about/', label: 'عنّي' },
      },
      {
        q: 'ما هي عجلة التوازن؟',
        a: 'تقييم ذاتي من كتاب Self‑Coaching Blueprint (الصفحات ٤٩–٦٧). تعطي ثمانية مجالات من حياتك درجة من ١ إلى ١٠ (العمل، والمال، ونمط الحياة، والصحة، والعلاقات، والجانب الاجتماعي، والذهني، والروحي)، ثم تصل النقاط وتبحث عن المواضع المسطّحة. وهي مجانية على الإنترنت وكورقة عمل للطباعة.',
        link: { href: '/balance-wheel/', label: 'قيّم عجلة توازنك' },
      },
      {
        q: 'هل تبقى درجات عجلة التوازن خاصة؟',
        a: 'نعم. تحتفظ العجلة على الإنترنت بدرجاتك على جهازك أنت؛ ولا يُرسل أي شيء إلى أي مكان، إلا إذا اخترت أن تشارك رابط عجلتك أو صورتها.',
      },
      {
        q: 'ما هي دورة الأربعين يومًا؟',
        a: 'الروتين من كتاب Self‑Coaching Blueprint: تختار مجالًا وهدفًا يمكنك بلوغه في أربعين يومًا أو أقل، وتقسّمه إلى فعل صغير يومي، وتؤدي كل يوم توازنًا صباحيًا قصيرًا وسؤالين في المساء (الصفحات ٧٨–٩٨).',
        link: { href: '/forty-days/', label: 'اصنع خطتك لأربعين يومًا' },
      },
      {
        q: 'ما هو ME.Coach؟',
        a: 'تطبيق الكوتشينغ الذاتي المبني على Self‑Coaching Blueprint: اختبار عجلة التوازن وتقييمات الكتاب الذاتية الأخرى، وأهداف مقسّمة إلى أفعال يومية صغيرة، ومتابعة صباحية ومسائية على دورة الأربعين يومًا. ويبدأ بتجربة مجانية لمدة ٧ أيام.',
        link: { href: '/coach/', label: 'جرّب ME.Coach' },
      },
      {
        q: 'كيف يعمل الكوتشينغ الفردي؟',
        a: 'كوتشينغ شهري مبني على دورة الأربعين يومًا للكوتشينغ الذاتي. أرسل ملاحظة قصيرة عن موقعك الآن والمجال الذي تريد تغييره؛ نجري مكالمة قصيرة لنرى إن كان مناسبًا؛ ثم تبدأ دورتك الأولى لأربعين يومًا. الأماكن محدودة، وكل طلب يتلقى ردًّا شخصيًا.',
        link: { href: '/coaching/#coaching', label: 'قدّم طلب كوتشينغ' },
      },
      {
        q: 'هل تقدّم ورش عمل للشركات؟',
        a: 'نعم: جلسات عملية للفرق، حضوريًا في مسقط وفي دول الخليج، أو عبر الإنترنت، عن هندسة الوقت، والأهداف التي تنجح، والكوتشينغ الذاتي للقادة، وعجلة التوازن.',
        link: { href: '/coaching/#workshops', label: 'استفسر عن ورشة عمل' },
      },
      {
        q: 'بأي لغات المحتوى؟',
        a: 'الموقع بالإنجليزية والفارسية والعربية. الفيديوهات اليومية وكتاب Self‑Coaching Blueprint بالإنجليزية؛ أما Time Engineering وThe Balance Book فنُشرا بالفارسية.',
      },
      {
        q: 'كيف أتواصل مع ميلاد؟',
        a: 'بالبريد الإلكتروني أو على LinkedIn؛ وكلاهما في صفحة التواصل. أقرأ كل رسالة بنفسي.',
        link: { href: '/contact/', label: 'تواصل' },
      },
    ],
  },
};

type Glossary = {
  title: string;
  description: string;
  kicker: string;
  heading: string;
  subtitle: string;
  pages: (pages: string) => string;
  entries: { id: string; term: string; text: string; pages?: string; link?: Link }[];
};

const WATCH = { en: 'Watch the video', fa: 'ویدیو را ببین', ar: 'شاهد الفيديو' };
const BARRIERS_VIDEO = '/videos/why-you-cant-change-your-life-3-mental-barriers/';

export const GLOSSARY_COPY: Record<Lang, Glossary> = {
  en: {
    title: 'Glossary',
    description: 'The ideas from Self-Coaching Blueprint in one place: the Balance Wheel, the three patterns, micro-actions, the goal bowl, morning balance, the night questions and more.',
    kicker: 'Glossary',
    heading: 'The words of *the system.*',
    subtitle: 'Each idea from my books in one or two sentences, with the page it comes from and a tool to try it.',
    pages: (p) => `Self-Coaching Blueprint, ${p}`,
    entries: [
      { id: 'balance-wheel', term: 'Balance Wheel', text: 'A self-assessment of eight areas of life, each scored from 1 to 10; connect the points and the flat spots show where life isn’t turning smoothly.', pages: 'pp. 49–67', link: { href: '/balance-wheel/', label: 'Score your Balance Wheel' } },
      { id: 'eight-areas', term: 'The eight areas', text: 'Business, finance, lifestyle, health, relationships, social, mental and spiritual.', pages: 'p. 49' },
      { id: 'three-patterns', term: 'The three patterns', text: 'Three ways to choose where to focus after scoring the wheel: balance (the lowest score you’re motivated to raise), intention (where you want to spend your time and effort for forty days) and aggression (what’s most crucial right now).', pages: 'p. 67' },
      { id: 'three-barriers', term: 'The three barriers', text: 'What the mind puts up when you start something new: a superficial view, a negative view and inaction.', pages: 'p. 22', link: { href: BARRIERS_VIDEO, label: WATCH.en } },
      { id: 'role-models', term: 'Role models', text: 'The exercise for finding your core values: five people you admire, then three, ten qualities for each, and the three traits they share.', pages: 'pp. 39–42', link: { href: '/values/', label: 'Find your core values' } },
      { id: 'pain-and-pleasure', term: 'Pain and pleasure', text: 'Two columns: what you don’t want, and what you’d like to experience instead. Cross out the pain and aim at the alternative.', pages: 'p. 75', link: { href: '/goals/', label: 'Decide what you want' } },
      { id: 'goal-bowl', term: 'Goal bowl', text: 'When there are more than three goals, hold them as one bowl under a main goal.', pages: 'p. 77' },
      { id: 'forty-day-goal', term: 'Forty-day goal', text: 'A goal of forty days or less; each one you reach builds confidence for bigger goals.', pages: 'p. 78' },
      { id: 'micro-action', term: 'Micro-action', text: 'The small daily action that moves a goal forward, for example walking thirty minutes about five days a week.', pages: 'pp. 78–80', link: { href: '/forty-days/', label: 'Make your 40-day plan' } },
      { id: 'daily-balance-page', term: 'Daily balance page', text: 'The page where each micro-action has its own symbol, so it stays in front of you every day.', pages: 'p. 80' },
      { id: 'morning-balance', term: 'Morning balance', text: 'On waking: what you’d like to experience today, your focus, and the three tasks with the biggest impact.', pages: 'pp. 89–91' },
      { id: 'night-questions', term: 'Night questions', text: '“What score would I give myself today?” and “How can I get a better score tomorrow?”, asked before bed.', pages: 'p. 93' },
      { id: 'ten-point-day', term: 'Ten-point day', text: 'The book’s template for scoring a day: below 3, minimal effort; 3 to 6, commendable; 6 to 10, on the path to progress.', pages: 'pp. 97–98' },
      { id: 'time-engineering', term: 'Time engineering', text: 'Treating a week like a structure that can be designed, measured and improved, not something you simply survive.' },
    ],
  },
  fa: {
    title: 'واژه‌نامه',
    description: 'ایده‌های Self‑Coaching Blueprint در یک جا: چرخ تعادل، سه الگو، کار خُرد، کاسهٔ هدف، تعادل صبح، پرسش‌های شب و بیشتر.',
    kicker: 'واژه‌نامه',
    heading: 'واژه‌های *این سیستم.*',
    subtitle: 'هر ایده از کتاب‌هایم در یکی دو جمله، با صفحه‌ای که از آن آمده و ابزاری برای امتحانش.',
    pages: (p) => `Self‑Coaching Blueprint، ${p}`,
    entries: [
      { id: 'balance-wheel', term: 'چرخ تعادل', text: 'خودارزیابیِ هشت حوزهٔ زندگی که به هر کدام از ۱ تا ۱۰ نمره داده می‌شود؛ نقطه‌ها را وصل کن تا جاهای صاف نشان بدهند زندگی کجا روان نمی‌چرخد.', pages: 'صفحهٔ ۴۹ تا ۶۷', link: { href: '/balance-wheel/', label: 'به چرخ تعادلت نمره بده' } },
      { id: 'eight-areas', term: 'هشت حوزه', text: 'کسب‌وکار، مالی، سبک زندگی، سلامت، روابط، اجتماعی، ذهنی و معنوی.', pages: 'صفحهٔ ۴۹' },
      { id: 'three-patterns', term: 'سه الگو', text: 'سه راه برای انتخاب حوزهٔ تمرکز بعد از نمره دادن به چرخ: تعادل (کم‌ترین نمره‌ای که انگیزهٔ بالا بردنش را داری)، نیت (جایی که می‌خواهی چهل روز وقت و تلاشت را صرفش کنی) و تهاجم (آنچه همین حالا حیاتی‌تر است).', pages: 'صفحهٔ ۶۷' },
      { id: 'three-barriers', term: 'سه مانع', text: 'آنچه ذهن در شروع کار تازه جلوی راه می‌گذارد: نگاه سطحی، نگاه منفی و بی‌عملی.', pages: 'صفحهٔ ۲۲', link: { href: BARRIERS_VIDEO, label: WATCH.fa } },
      { id: 'role-models', term: 'الگوها', text: 'تمرین پیدا کردن ارزش‌های اصلی: پنج نفر که تحسینشان می‌کنی، بعد سه نفر، ده ویژگی برای هر کدام، و سه ویژگی مشترکشان.', pages: 'صفحهٔ ۳۹ تا ۴۲', link: { href: '/values/', label: 'ارزش‌های اصلی‌ات را پیدا کن' } },
      { id: 'pain-and-pleasure', term: 'رنج و لذت', text: 'دو ستون: آنچه نمی‌خواهی، و آنچه دوست داری به‌جایش تجربه کنی. رنج را خط بزن و جایگزینش را هدف بگیر.', pages: 'صفحهٔ ۷۵', link: { href: '/goals/', label: 'تصمیم بگیر چه می‌خواهی' } },
      { id: 'goal-bowl', term: 'کاسهٔ هدف', text: 'وقتی بیش از سه هدف داری، همه را مثل یک کاسه زیر یک هدف اصلی نگه دار.', pages: 'صفحهٔ ۷۷' },
      { id: 'forty-day-goal', term: 'هدف چهل‌روزه', text: 'هدفی برای چهل روز یا کمتر؛ هر کدام که به آن برسی، اعتمادبه‌نفست را برای هدف‌های بزرگ‌تر بیشتر می‌کند.', pages: 'صفحهٔ ۷۸' },
      { id: 'micro-action', term: 'کار خُرد', text: 'کار کوچک روزانه‌ای که هدف را جلو می‌برد، مثلاً سی دقیقه پیاده‌روی تقریباً پنج روز در هفته.', pages: 'صفحهٔ ۷۸ تا ۸۰', link: { href: '/forty-days/', label: 'برنامهٔ ۴۰ روزه‌ات را بساز' } },
      { id: 'daily-balance-page', term: 'صفحهٔ تعادل روزانه', text: 'صفحه‌ای که هر کار خُرد در آن نماد خودش را دارد تا هر روز جلوی چشمت بماند.', pages: 'صفحهٔ ۸۰' },
      { id: 'morning-balance', term: 'تعادل صبح', text: 'بعد از بیدار شدن: آنچه دوست داری امروز تجربه کنی، تمرکز امروزت، و سه کاری که بیشترین اثر را دارند.', pages: 'صفحهٔ ۸۹ تا ۹۱' },
      { id: 'night-questions', term: 'پرسش‌های شب', text: '«امروز به خودم چه نمره‌ای می‌دهم؟» و «چطور فردا نمرهٔ بهتری بگیرم؟»، پیش از خواب.', pages: 'صفحهٔ ۹۳' },
      { id: 'ten-point-day', term: 'روز ده‌نمره‌ای', text: 'الگوی کتاب برای نمره دادن به روز: زیر ۳، تلاش اندک؛ ۳ تا ۶، قابل‌تحسین؛ ۶ تا ۱۰، در مسیر پیشرفت.', pages: 'صفحهٔ ۹۷ تا ۹۸' },
      { id: 'time-engineering', term: 'مهندسی زمان', text: 'رفتار با یک هفته مثل سازه‌ای که می‌شود طراحی‌اش کرد، اندازه‌اش گرفت و بهترش کرد، نه چیزی که فقط باید از سر گذراند.' },
    ],
  },
  ar: {
    title: 'المصطلحات',
    description: 'أفكار Self‑Coaching Blueprint في مكان واحد: عجلة التوازن، والأنماط الثلاثة، والأفعال الصغيرة، ووعاء الأهداف، وتوازن الصباح، وأسئلة المساء، والمزيد.',
    kicker: 'المصطلحات',
    heading: 'كلمات *هذا النظام.*',
    subtitle: 'كل فكرة من كتبي في جملة أو جملتين، مع الصفحة التي جاءت منها وأداة لتجربتها.',
    pages: (p) => `Self‑Coaching Blueprint، ${p}`,
    entries: [
      { id: 'balance-wheel', term: 'عجلة التوازن', text: 'تقييم ذاتي لثمانية مجالات من الحياة، لكل منها درجة من ١ إلى ١٠؛ صِل النقاط فتُظهر المواضع المسطّحة أين لا تدور الحياة بسلاسة.', pages: 'الصفحات ٤٩–٦٧', link: { href: '/balance-wheel/', label: 'قيّم عجلة توازنك' } },
      { id: 'eight-areas', term: 'المجالات الثمانية', text: 'العمل، والمال، ونمط الحياة، والصحة، والعلاقات، والجانب الاجتماعي، والذهني، والروحي.', pages: 'الصفحة ٤٩' },
      { id: 'three-patterns', term: 'الأنماط الثلاثة', text: 'ثلاث طرق لاختيار مجال التركيز بعد تقييم العجلة: التوازن (أدنى درجة لديك دافع لرفعها)، والنية (حيث تريد أن تمنح وقتك وجهدك أربعين يومًا)، والهجوم (ما هو الأهم الآن).', pages: 'الصفحة ٦٧' },
      { id: 'three-barriers', term: 'الحواجز الثلاثة', text: 'ما يضعه العقل حين تبدأ شيئًا جديدًا: النظرة السطحية، والنظرة السلبية، والتقاعس.', pages: 'الصفحة ٢٢', link: { href: BARRIERS_VIDEO, label: WATCH.ar } },
      { id: 'role-models', term: 'القدوات', text: 'تمرين اكتشاف قيمك الأساسية: خمسة أشخاص تُعجب بهم، ثم ثلاثة، وعشر صفات لكل واحد، والصفات الثلاث المشتركة بينهم.', pages: 'الصفحات ٣٩–٤٢', link: { href: '/values/', label: 'اكتشف قيمك الأساسية' } },
      { id: 'pain-and-pleasure', term: 'الألم والمتعة', text: 'عمودان: ما لا تريده، وما تودّ أن تعيشه بدلًا منه. اشطب الألم واجعل البديل هدفك.', pages: 'الصفحة ٧٥', link: { href: '/goals/', label: 'قرّر ماذا تريد' } },
      { id: 'goal-bowl', term: 'وعاء الأهداف', text: 'حين تكون لديك أكثر من ثلاثة أهداف، اجمعها في وعاء واحد تحت هدف رئيسي.', pages: 'الصفحة ٧٧' },
      { id: 'forty-day-goal', term: 'هدف الأربعين يومًا', text: 'هدف مدته أربعون يومًا أو أقل؛ وكل هدف تبلغه يبني ثقتك للأهداف الأكبر.', pages: 'الصفحة ٧٨' },
      { id: 'micro-action', term: 'الفعل الصغير', text: 'الفعل اليومي الصغير الذي يدفع الهدف إلى الأمام، مثل المشي ثلاثين دقيقة نحو خمسة أيام في الأسبوع.', pages: 'الصفحات ٧٨–٨٠', link: { href: '/forty-days/', label: 'اصنع خطتك لأربعين يومًا' } },
      { id: 'daily-balance-page', term: 'صفحة التوازن اليومية', text: 'الصفحة التي يحمل فيها كل فعل صغير رمزه الخاص، فيبقى أمام عينيك كل يوم.', pages: 'الصفحة ٨٠' },
      { id: 'morning-balance', term: 'توازن الصباح', text: 'عند الاستيقاظ: ما تودّ أن تعيشه اليوم، وتركيزك، والمهام الثلاث ذات الأثر الأكبر.', pages: 'الصفحات ٨٩–٩١' },
      { id: 'night-questions', term: 'أسئلة المساء', text: '«ما الدرجة التي أعطيها لنفسي اليوم؟» و«كيف أحصل على درجة أفضل غدًا؟»، قبل النوم.', pages: 'الصفحة ٩٣' },
      { id: 'ten-point-day', term: 'يوم العشر درجات', text: 'قالب الكتاب لتقييم اليوم: أقل من ٣، جهد ضئيل؛ من ٣ إلى ٦، جدير بالثناء؛ من ٦ إلى ١٠، على طريق التقدّم.', pages: 'الصفحات ٩٧–٩٨' },
      { id: 'time-engineering', term: 'هندسة الوقت', text: 'التعامل مع الأسبوع كبناء يمكن تصميمه وقياسه وتحسينه، لا كشيء تكتفي بالنجاة منه.' },
    ],
  },
};

type Media = {
  title: string;
  description: string;
  kicker: string;
  heading: string;
  subtitle: string;
  shortLabel: string;
  short: string;
  longLabel: string;
  long: string[];
  factsLabel: string;
  topicsLabel: string;
  topics: string[];
  photoLabel: string;
  photoAlt: string;
  photoText: string;
  download: string;
  contactLabel: string;
  contactText: string;
  contactCta: string;
};

export const MEDIA_COPY: Record<Lang, Media> = {
  en: {
    title: 'Media kit',
    description: 'Bios, photo and speaking topics of Milad Ebrahimi, productivity coach, author and founder of ME Academy, for interviews, podcasts and events.',
    kicker: 'Media kit',
    heading: 'For interviews, podcasts *and events.*',
    subtitle: 'A short and a long bio, a photo and the topics I speak on. Use them as they are.',
    shortLabel: 'Short bio',
    short: 'Milad Ebrahimi is a productivity coach, author and international trainer, and the founder of ME Academy. For more than ten years he has coached people on time, goals and balance. His books include Self-Coaching Blueprint. He lives in Muscat, Oman.',
    longLabel: 'Long bio',
    long: [
      'Milad Ebrahimi is a productivity coach, author and international trainer, and the founder of ME Academy (Milad Ebrahimi Academy). For more than ten years he has coached people on the same few questions: where does my time go, what do I actually want, and why does my life feel out of balance? The answers became three books: Time Engineering, The Balance Book and Self-Coaching Blueprint.',
      'A civil engineer by background, he treats a week like a structure that can be designed, measured and improved; years in marketing and operations roles taught him that most problems are system problems. He shares one practical idea from his books every day on YouTube and is building ME.Coach, an app that turns the book’s tools into a daily habit. He lives and works in Muscat, Oman.',
    ],
    factsLabel: 'In brief',
    topicsLabel: 'Topics',
    topics: ['Time engineering', 'Goals that work', 'Self-coaching for leaders', 'The Balance Wheel'],
    photoLabel: 'Photo',
    photoAlt: 'Milad Ebrahimi',
    photoText: 'Free to use with interviews and event listings about Milad.',
    download: 'Download the photo',
    contactLabel: 'Requests',
    contactText: 'For interviews, podcasts and speaking, write to me directly. Every message is read personally.',
    contactCta: 'Contact',
  },
  fa: {
    title: 'کیت رسانه‌ای',
    description: 'بیوگرافی، عکس و موضوع‌های سخنرانی میلاد ابراهیمی، کوچ بهره‌وری، نویسنده و بنیان‌گذار ME Academy، برای مصاحبه، پادکست و رویداد.',
    kicker: 'کیت رسانه‌ای',
    heading: 'برای مصاحبه، پادکست *و رویداد.*',
    subtitle: 'یک بیوگرافی کوتاه و یک بلند، یک عکس و موضوع‌هایی که درباره‌شان صحبت می‌کنم. همین‌طور که هست استفاده کنید.',
    shortLabel: 'بیوگرافی کوتاه',
    short: 'میلاد ابراهیمی کوچ بهره‌وری، نویسنده و مدرس بین‌المللی و بنیان‌گذار ME Academy است. بیش از ده سال است که آدم‌ها را در زمینهٔ زمان، هدف‌ها و تعادل کوچ می‌کند. Self‑Coaching Blueprint از کتاب‌های اوست. در مسقط، عمان زندگی می‌کند.',
    longLabel: 'بیوگرافی بلند',
    long: [
      'میلاد ابراهیمی کوچ بهره‌وری، نویسنده و مدرس بین‌المللی و بنیان‌گذار ME Academy (آکادمی میلاد ابراهیمی) است. بیش از ده سال است که آدم‌ها را روی چند پرسش ثابت کوچ می‌کند: زمانم کجا می‌رود، واقعاً چه می‌خواهم، و چرا زندگی‌ام از تعادل خارج شده است؟ پاسخ‌ها سه کتاب شدند: Time Engineering، The Balance Book و Self‑Coaching Blueprint.',
      'پیش‌زمینه‌اش مهندسی عمران است و با یک هفته مثل سازه‌ای رفتار می‌کند که می‌شود طراحی‌اش کرد، اندازه‌اش گرفت و بهترش کرد؛ سال‌ها کار در نقش‌های بازاریابی و عملیات به او یاد داد که بیشتر مشکل‌ها، مشکلِ سیستم‌اند. هر روز یک ایدهٔ کاربردی از کتاب‌هایش را در یوتیوب به اشتراک می‌گذارد و ME.Coach را می‌سازد؛ اپی که ابزارهای کتاب را به یک عادت روزانه تبدیل می‌کند. در مسقط، عمان زندگی و کار می‌کند.',
    ],
    factsLabel: 'به‌طور خلاصه',
    topicsLabel: 'موضوع‌ها',
    topics: ['مهندسی زمان', 'هدف‌هایی که جواب می‌دهند', 'خودکوچینگ برای رهبران', 'چرخ تعادل'],
    photoLabel: 'عکس',
    photoAlt: 'میلاد ابراهیمی',
    photoText: 'برای مصاحبه‌ها و معرفی رویدادهای مربوط به میلاد آزادانه استفاده کنید.',
    download: 'دانلود عکس',
    contactLabel: 'درخواست‌ها',
    contactText: 'برای مصاحبه، پادکست و سخنرانی مستقیم برایم بنویسید. هر پیامی را خودم می‌خوانم.',
    contactCta: 'تماس',
  },
  ar: {
    title: 'الملف الإعلامي',
    description: 'سيرة وصورة وموضوعات حديث ميلاد إبراهيمي، كوتش الإنتاجية والمؤلف ومؤسس ME Academy، للمقابلات والبودكاست والفعاليات.',
    kicker: 'الملف الإعلامي',
    heading: 'للمقابلات والبودكاست *والفعاليات.*',
    subtitle: 'سيرة قصيرة وأخرى طويلة، وصورة، والموضوعات التي أتحدث عنها. استخدمها كما هي.',
    shortLabel: 'سيرة قصيرة',
    short: 'ميلاد إبراهيمي كوتش إنتاجية ومؤلف ومدرّب دولي، ومؤسس ME Academy. يعمل منذ أكثر من عشر سنوات في كوتشينغ الناس في الوقت والأهداف والتوازن. من كتبه Self‑Coaching Blueprint. يقيم في مسقط، عُمان.',
    longLabel: 'سيرة طويلة',
    long: [
      'ميلاد إبراهيمي كوتش إنتاجية ومؤلف ومدرّب دولي، ومؤسس ME Academy (أكاديمية ميلاد إبراهيمي). يعمل منذ أكثر من عشر سنوات في كوتشينغ الناس على الأسئلة القليلة نفسها: أين يذهب وقتي، وماذا أريد فعلًا، ولماذا تبدو حياتي غير متوازنة؟ وتحولت الإجابات إلى ثلاثة كتب: Time Engineering وThe Balance Book وSelf‑Coaching Blueprint.',
      'خلفيته في الهندسة المدنية، ويتعامل مع الأسبوع كبناء يمكن تصميمه وقياسه وتحسينه؛ وعلّمته سنوات في أدوار التسويق والعمليات أن معظم المشكلات مشكلات أنظمة. يشارك كل يوم فكرة عملية من كتبه على يوتيوب، ويبني ME.Coach، التطبيق الذي يحوّل أدوات الكتاب إلى عادة يومية. يعيش ويعمل في مسقط، عُمان.',
    ],
    factsLabel: 'باختصار',
    topicsLabel: 'الموضوعات',
    topics: ['هندسة الوقت', 'الأهداف التي تنجح', 'الكوتشينغ الذاتي للقادة', 'عجلة التوازن'],
    photoLabel: 'الصورة',
    photoAlt: 'ميلاد إبراهيمي',
    photoText: 'يمكن استخدامها بحرية في المقابلات وتعريفات الفعاليات المتعلقة بميلاد.',
    download: 'حمّل الصورة',
    contactLabel: 'الطلبات',
    contactText: 'للمقابلات والبودكاست والحديث في الفعاليات، اكتب لي مباشرة. أقرأ كل رسالة بنفسي.',
    contactCta: 'تواصل',
  },
};

type PillarKey = 'time-engineering' | 'self-coaching' | 'balance';
type PillarPages = {
  kicker: string;
  tools: string;
  articles: string;
  videos: string;
  book: string;
  noArticles: string;
  allIdeas: string;
  allVideos: string;
  items: Record<PillarKey, { description: string; intro: string[]; tools: string[] }>;
};

export const PILLAR_PAGES: Record<Lang, PillarPages> = {
  en: {
    kicker: 'Pillar',
    tools: 'Tools',
    articles: 'Articles',
    videos: 'Videos',
    book: 'The book',
    noArticles: 'The first articles on this pillar are being written.',
    allIdeas: 'All ideas',
    allVideos: 'All videos',
    items: {
      'time-engineering': {
        description: 'Time Engineering by Milad Ebrahimi: plan the day around a few important tasks, with the tools, articles and videos on this pillar.',
        intro: ['Plan the day around a few important tasks, not a long list.', 'Treat a week like a structure that can be designed, measured and improved.'],
        tools: ['/forty-days/'],
      },
      'self-coaching': {
        description: 'Self-Coaching by Milad Ebrahimi: lead yourself with the right questions, forty days at a time, with the tools, articles and videos on this pillar.',
        intro: ['Lead yourself with the right questions, forty days at a time.'],
        tools: ['/values/', '/goals/', '/forty-days/'],
      },
      balance: {
        description: 'Balance by Milad Ebrahimi: score the eight areas of life and choose the one that matters most now, with the tools and videos on this pillar.',
        intro: ['Score the eight areas of life and choose the one that matters most right now.', 'Balance is personal: you define what it means to you.'],
        tools: ['/balance-wheel/'],
      },
    },
  },
  fa: {
    kicker: 'ستون',
    tools: 'ابزارها',
    articles: 'مقاله‌ها',
    videos: 'ویدیوها',
    book: 'کتاب',
    noArticles: 'اولین مقاله‌های این ستون در حال نوشته شدن‌اند.',
    allIdeas: 'همهٔ ایده‌ها',
    allVideos: 'همهٔ ویدیوها',
    items: {
      'time-engineering': {
        description: 'مهندسی زمان از میلاد ابراهیمی: روزت را حول چند کار مهم بچین، با ابزارها، مقاله‌ها و ویدیوهای این ستون.',
        intro: ['روزت را حول چند کار مهم بچین، نه یک فهرست بلند.', 'با یک هفته مثل سازه‌ای رفتار کن که می‌شود طراحی‌اش کرد، اندازه‌اش گرفت و بهترش کرد.'],
        tools: ['/forty-days/'],
      },
      'self-coaching': {
        description: 'خودکوچینگ از میلاد ابراهیمی: با پرسش‌های درست خودت را رهبری کن، هر بار چهل روز، با ابزارها، مقاله‌ها و ویدیوهای این ستون.',
        intro: ['با پرسش‌های درست خودت را رهبری کن، هر بار چهل روز.'],
        tools: ['/values/', '/goals/', '/forty-days/'],
      },
      balance: {
        description: 'تعادل از میلاد ابراهیمی: به هشت حوزهٔ زندگی نمره بده و همانی را انتخاب کن که الان مهم‌تر است، با ابزارها و ویدیوهای این ستون.',
        intro: ['به هشت حوزهٔ زندگی نمره بده و همانی را انتخاب کن که همین حالا مهم‌تر است.', 'تعادل شخصی است: خودت تعریف می‌کنی برایت چه معنایی دارد.'],
        tools: ['/balance-wheel/'],
      },
    },
  },
  ar: {
    kicker: 'ركيزة',
    tools: 'الأدوات',
    articles: 'المقالات',
    videos: 'الفيديوهات',
    book: 'الكتاب',
    noArticles: 'تُكتب الآن أولى المقالات عن هذه الركيزة.',
    allIdeas: 'كل الأفكار',
    allVideos: 'كل الفيديوهات',
    items: {
      'time-engineering': {
        description: 'هندسة الوقت من ميلاد إبراهيمي: خطّط يومك حول بضع مهام مهمة، مع أدوات هذه الركيزة ومقالاتها وفيديوهاتها.',
        intro: ['خطّط يومك حول بضع مهام مهمة، لا حول قائمة طويلة.', 'تعامل مع الأسبوع كبناء يمكن تصميمه وقياسه وتحسينه.'],
        tools: ['/forty-days/'],
      },
      'self-coaching': {
        description: 'الكوتشينغ الذاتي من ميلاد إبراهيمي: قُد نفسك بالأسئلة الصحيحة، أربعين يومًا في كل مرة، مع أدوات هذه الركيزة ومقالاتها وفيديوهاتها.',
        intro: ['قُد نفسك بالأسئلة الصحيحة، أربعين يومًا في كل مرة.'],
        tools: ['/values/', '/goals/', '/forty-days/'],
      },
      balance: {
        description: 'التوازن من ميلاد إبراهيمي: قيّم ثمانية مجالات في حياتك واختر الأهم الآن، مع أدوات هذه الركيزة وفيديوهاتها.',
        intro: ['قيّم ثمانية مجالات في حياتك واختر الأهم الآن.', 'التوازن شخصي: أنت من يحدد ما يعنيه لك.'],
        tools: ['/balance-wheel/'],
      },
    },
  },
};

type BookPages = {
  back: string;
  inside: string;
  insideNote: string;
  tools: string;
  onSite: string;
  pillarLink: string;
  items: Record<string, { inside?: { text: string; pages: string }[]; tools: string[]; onSite: Link[] }>;
};

const ARTICLE_40 = '/ideas/how-to-change-your-life-in-40-days/';
const ARTICLE_PRODUCTIVITY = '/ideas/productivity-is-designing-better-work/';

export const BOOK_PAGES: Record<Lang, BookPages> = {
  en: {
    back: 'All books',
    inside: 'What’s inside',
    insideNote: 'From the 40-day article, with the book’s page numbers.',
    tools: 'Try the tools from this book',
    onSite: 'Its ideas on this site',
    pillarLink: 'More on this pillar',
    items: {
      'self-coaching-blueprint': {
        inside: [
          { text: 'Why change fails at the start: three barriers', pages: 'pp. 21–23' },
          { text: 'Values from the people you admire', pages: 'pp. 39–42' },
          { text: 'The Balance Wheel and the three patterns for choosing an area', pages: 'pp. 49–68' },
          { text: 'Pain and pleasure, and goals in one bowl', pages: 'pp. 75–77' },
          { text: 'Forty-day goals and micro-actions', pages: 'pp. 78–81' },
          { text: 'The morning balance: three important tasks', pages: 'pp. 89–91' },
          { text: 'The night questions and the ten-point day', pages: 'pp. 93–98' },
        ],
        tools: ['/balance-wheel/', '/values/', '/goals/', '/forty-days/'],
        onSite: [{ href: ARTICLE_40, label: 'How to Change Your Life in 40 Days: A Self-Coaching System' }],
      },
      'time-engineering': {
        tools: ['/forty-days/'],
        onSite: [
          { href: '/videos/busy-but-not-productive-pick-your-3-most-important-tasks/', label: 'Busy But Not Productive? Pick Your 3 Most Important Tasks' },
          { href: ARTICLE_PRODUCTIVITY, label: 'Productivity Is Not About Doing More — It’s About Designing Better Work' },
        ],
      },
      'the-balance-book': {
        tools: ['/balance-wheel/'],
        onSite: [{ href: '/videos/wheel-of-life-rate-your-life-in-8-numbers/', label: 'Wheel of Life: Rate Your Life in 8 Numbers' }],
      },
    },
  },
  fa: {
    back: 'همهٔ کتاب‌ها',
    inside: 'در این کتاب',
    insideNote: 'از مقالهٔ ۴۰ روزه، با شمارهٔ صفحه‌های کتاب.',
    tools: 'ابزارهای این کتاب را امتحان کن',
    onSite: 'ایده‌هایش در همین سایت',
    pillarLink: 'بیشتر در این ستون',
    items: {
      'self-coaching-blueprint': {
        inside: [
          { text: 'چرا تغییر در همان شروع شکست می‌خورد: سه مانع', pages: 'صفحهٔ ۲۱ تا ۲۳' },
          { text: 'ارزش‌ها از روی آدم‌هایی که تحسینشان می‌کنی', pages: 'صفحهٔ ۳۹ تا ۴۲' },
          { text: 'چرخ تعادل و سه الگو برای انتخاب یک حوزه', pages: 'صفحهٔ ۴۹ تا ۶۸' },
          { text: 'رنج و لذت، و هدف‌ها در یک کاسه', pages: 'صفحهٔ ۷۵ تا ۷۷' },
          { text: 'هدف‌های چهل‌روزه و کارهای خُرد', pages: 'صفحهٔ ۷۸ تا ۸۱' },
          { text: 'تعادل صبح: سه کار مهم', pages: 'صفحهٔ ۸۹ تا ۹۱' },
          { text: 'پرسش‌های شب و روز ده‌نمره‌ای', pages: 'صفحهٔ ۹۳ تا ۹۸' },
        ],
        tools: ['/balance-wheel/', '/values/', '/goals/', '/forty-days/'],
        onSite: [{ href: ARTICLE_40, label: 'چطور در ۴۰ روز زندگی‌ات را تغییر بدهی: یک سیستم خودکوچینگ' }],
      },
      'time-engineering': {
        tools: ['/forty-days/'],
        onSite: [
          { href: '/videos/busy-but-not-productive-pick-your-3-most-important-tasks/', label: 'سرت شلوغ است ولی بهره‌ور نیستی؟ سه کار مهم‌ترت را انتخاب کن' },
          { href: ARTICLE_PRODUCTIVITY, label: 'بهره‌وری یعنی بیشتر انجام دادن نیست؛ یعنی کار را بهتر طراحی کردن' },
        ],
      },
      'the-balance-book': {
        tools: ['/balance-wheel/'],
        onSite: [{ href: '/videos/wheel-of-life-rate-your-life-in-8-numbers/', label: 'چرخ زندگی: با ۸ عدد به زندگی‌ات نمره بده' }],
      },
    },
  },
  ar: {
    back: 'كل الكتب',
    inside: 'في هذا الكتاب',
    insideNote: 'من مقال الأربعين يومًا، مع أرقام صفحات الكتاب.',
    tools: 'جرّب أدوات هذا الكتاب',
    onSite: 'أفكاره على هذا الموقع',
    pillarLink: 'المزيد عن هذه الركيزة',
    items: {
      'self-coaching-blueprint': {
        inside: [
          { text: 'لماذا يفشل التغيير في بدايته: ثلاثة حواجز', pages: 'الصفحات ٢١–٢٣' },
          { text: 'القيم من الأشخاص الذين تُعجب بهم', pages: 'الصفحات ٣٩–٤٢' },
          { text: 'عجلة التوازن والأنماط الثلاثة لاختيار مجال', pages: 'الصفحات ٤٩–٦٨' },
          { text: 'الألم والمتعة، والأهداف في وعاء واحد', pages: 'الصفحات ٧٥–٧٧' },
          { text: 'أهداف الأربعين يومًا والأفعال الصغيرة', pages: 'الصفحات ٧٨–٨١' },
          { text: 'توازن الصباح: ثلاث مهام مهمة', pages: 'الصفحات ٨٩–٩١' },
          { text: 'أسئلة المساء ويوم العشر درجات', pages: 'الصفحات ٩٣–٩٨' },
        ],
        tools: ['/balance-wheel/', '/values/', '/goals/', '/forty-days/'],
        onSite: [{ href: ARTICLE_40, label: 'كيف تغيّر حياتك في ٤٠ يومًا: نظام للكوتشينغ الذاتي' }],
      },
      'time-engineering': {
        tools: ['/forty-days/'],
        onSite: [
          { href: '/videos/busy-but-not-productive-pick-your-3-most-important-tasks/', label: 'مشغول لكن غير منتج؟ اختر مهامك الثلاث الأهم' },
          { href: ARTICLE_PRODUCTIVITY, label: 'الإنتاجية ليست أن تفعل أكثر، بل أن تصمّم العمل بشكل أفضل' },
        ],
      },
      'the-balance-book': {
        tools: ['/balance-wheel/'],
        onSite: [{ href: '/videos/wheel-of-life-rate-your-life-in-8-numbers/', label: 'عجلة الحياة: قيّم حياتك بثمانية أرقام' }],
      },
    },
  },
};
