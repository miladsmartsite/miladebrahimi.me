/**
 * Homepage copy in English, Persian and Arabic. English is the original;
 * Persian and Arabic say the same things in natural language, not word for
 * word. Facts are the same in every language (ME Studio bio-facts ✅ only).
 * Book titles, the "ME" brand and ME.Coach stay as they are.
 *
 * A headline with an accented word is split as [before, accent, after].
 * Section headings use the `*word*` marker (see Section.astro).
 */
import type { Lang } from './locales';

type Home = {
  title: string;
  description: string;
  kicker: string;
  h1: [string, string, string];
  sub: string;
  ctaWheel: string;
  ctaVideos: string;
  card: { kicker: string; meta: string; hook: string; text: string; link: string };
  proof: { value: string; label: string }[];
  wheelAreas: string[];
  pillars: { kicker: string; heading: string; explore: string; items: { title: string; line: string }[] };
  videos: { kicker: string; heading: string; empty: string; note?: string; long: string; subscribe: string; all: string };
  ideas: { kicker: string; heading: string; note?: string; all: string };
  band: { kicker: string; heading: string; text: string };
  books: { kicker: string; heading: string; text: string; more: string; languages: Record<string, string> };
  offers: { kicker: string; heading: string; items: { label: string; title: string; description: string; cta: string; href?: string }[] };
  about: { kicker: string; text: string; facts: string; more: string; moreHref: string };
  /** Roadmap 28: the newest Short under the hero. */
  today: { today: string; latest: string; watch: string; note?: string };
};

export const HOME_COPY: Record<Lang, Home> = {
  en: {
    title: 'Milad Ebrahimi · Engineer your time. Coach yourself. Live in balance.',
    description:
      'Milad Ebrahimi is a productivity coach and author. One practical idea a day from his books on time engineering, self-coaching and balance, plus a free Balance Wheel worksheet.',
    kicker: 'Time Engineering · Self-Coaching · Balance',
    h1: ['Engineer your time. Coach yourself. Live in ', 'balance.', ''],
    sub: "I'm Milad Ebrahimi, productivity coach and author. Every day I share one practical idea from my books that you can use the same day.",
    ctaWheel: 'Get the free Balance Wheel',
    ctaVideos: 'Watch one idea a day',
    card: {
      kicker: 'Free · Try it now',
      meta: 'Online · 2 minutes',
      hook: 'Rate your life in 8 numbers.',
      text: "Score eight areas of your life, see where it isn't turning smoothly, and pick one to work on for 40 days.",
      link: 'Rate your wheel online',
    },
    proof: [
      { value: '10+', label: 'Years of coaching' },
      { value: '3', label: 'Books written' },
      { value: 'ME', label: 'Academy founder' },
      { value: 'Daily', label: 'New idea on YouTube' },
    ],
    wheelAreas: ['Business', 'Finance', 'Lifestyle', 'Health', 'Relationships', 'Social', 'Mental', 'Spiritual'],
    pillars: {
      kicker: 'Three pillars',
      heading: 'One system for your time, your goals and your *life.*',
      explore: 'Explore',
      items: [
        { title: 'Time Engineering', line: 'Plan the day around a few important tasks, not a long list.' },
        { title: 'Self-Coaching', line: 'Lead yourself with the right questions, 40 days at a time.' },
        { title: 'Balance', line: 'Score eight areas of life and choose the one that matters now.' },
      ],
    },
    videos: {
      kicker: 'Time Engineering in 30 Seconds',
      heading: 'One idea a day, in *30 seconds.*',
      empty: "New Shorts go live every day on YouTube. Subscribe so you don't miss the next one.",
      long: "This week's long video",
      subscribe: 'Subscribe on YouTube',
      all: 'All videos',
    },
    ideas: { kicker: 'Ideas', heading: 'The thinking behind the Shorts, *written down.*', all: 'All ideas' },
    band: {
      kicker: 'One idea a week',
      heading: 'Start with the wheel. Then one idea a week.',
      text: "Get the free Balance Wheel worksheet now. When the weekly email starts, you'll get one practical idea from the books every Sunday.",
    },
    books: {
      kicker: 'Books',
      heading: 'Three books, one *system.*',
      text: 'Time Engineering, Self-Coaching Blueprint and The Balance Book: a decade of coaching, written down.',
      more: 'About the books',
      languages: { English: 'English', Persian: 'Persian' },
    },
    offers: {
      kicker: 'Work with Milad',
      heading: 'Three ways to go *further.*',
      items: [
        { label: 'App · 7-day free trial', title: 'ME.Coach', description: 'The Balance Wheel test, 40-day goals, morning and night check-ins. One minute a day.', cta: 'Try ME.Coach' },
        { label: '1:1 · Limited places', title: 'Personal coaching', description: 'Monthly coaching with Milad, built on the 40-day self-coaching cycle from the book.', cta: 'Apply for coaching' },
        { label: 'Teams · Muscat, the Gulf, online', title: 'Workshops', description: 'Time engineering and focus workshops for teams and companies, in person or online.', cta: 'Enquire about a workshop' },
      ],
    },
    today: { today: "Today's idea", latest: 'Latest idea', watch: 'Watch in 30 seconds' },
    about: {
      kicker: 'About',
      text: "Civil engineer by background, coach by calling. For more than ten years I've helped people plan their time, set goals that last and keep their lives in balance.",
      facts: 'Author of Self-Coaching Blueprint and Time Engineering. Founder of ME Academy. Based in Muscat, Oman.',
      more: 'More about me',
      moreHref: '/about/',
    },
  },

  fa: {
    title: 'میلاد ابراهیمی · زمانت را مهندسی کن. خودت را کوچ کن. در تعادل زندگی کن.',
    description:
      'میلاد ابراهیمی، کوچ بهره‌وری و نویسنده. هر روز یک ایدهٔ کاربردی از کتاب‌هایش دربارهٔ مهندسی زمان، خودکوچینگ و تعادل، به‌همراه ورک‌شیت رایگان چرخ تعادل.',
    kicker: 'مهندسی زمان · خودکوچینگ · تعادل',
    h1: ['زمانت را مهندسی کن. خودت را کوچ کن. در ', 'تعادل', ' زندگی کن.'],
    sub: 'من میلاد ابراهیمی هستم، کوچ بهره‌وری و نویسنده. هر روز یک ایدهٔ کاربردی از کتاب‌هایم را به اشتراک می‌گذارم که همان روز می‌توانی به کارش ببری.',
    ctaWheel: 'دریافت رایگان چرخ تعادل',
    ctaVideos: 'هر روز یک ایده ببین',
    card: {
      kicker: 'رایگان · همین حالا امتحان کن',
      meta: 'آنلاین · ۲ دقیقه',
      hook: 'به زندگی‌ات با ۸ عدد نمره بده.',
      text: 'به هشت حوزهٔ زندگی‌ات نمره بده، ببین کجا روان نمی‌چرخد و یکی را برای ۴۰ روز انتخاب کن.',
      link: 'چرخت را آنلاین بسنج',
    },
    proof: [
      { value: '۱۰+', label: 'سال کوچینگ' },
      { value: '۳', label: 'کتاب' },
      { value: 'ME', label: 'بنیان‌گذار آکادمی' },
      { value: 'هر روز', label: 'ایدهٔ تازه در یوتیوب' },
    ],
    wheelAreas: ['کسب‌وکار', 'مالی', 'سبک زندگی', 'سلامت', 'روابط', 'اجتماعی', 'ذهنی', 'معنوی'],
    pillars: {
      kicker: 'سه ستون',
      heading: 'یک سیستم برای زمانت، هدف‌هایت و *زندگی‌ات.*',
      explore: 'بیشتر بخوان',
      items: [
        { title: 'مهندسی زمان', line: 'روزت را حول چند کار مهم بچین، نه یک فهرست بلند.' },
        { title: 'خودکوچینگ', line: 'با پرسش‌های درست خودت را رهبری کن، هر بار ۴۰ روز.' },
        { title: 'تعادل', line: 'به هشت حوزهٔ زندگی نمره بده و همانی را انتخاب کن که الان مهم‌تر است.' },
      ],
    },
    videos: {
      kicker: 'مهندسی زمان در ۳۰ ثانیه',
      heading: 'هر روز یک ایده، در *۳۰ ثانیه.*',
      empty: 'هر روز یک Short تازه در یوتیوب منتشر می‌شود. سابسکرایب کن تا بعدی را از دست ندهی.',
      note: 'ویدیوها به زبان انگلیسی‌اند.',
      long: 'ویدیوی بلند این هفته',
      subscribe: 'سابسکرایب در یوتیوب',
      all: 'همهٔ ویدیوها',
    },
    ideas: { kicker: 'ایده‌ها', heading: 'فکرِ پشت ویدیوها، *روی کاغذ.*', note: 'مقاله‌ها فعلاً به زبان انگلیسی‌اند.', all: 'همهٔ ایده‌ها' },
    band: {
      kicker: 'هفته‌ای یک ایده',
      heading: 'با چرخ شروع کن. بعد هفته‌ای یک ایده.',
      text: 'ورک‌شیت رایگان چرخ تعادل را همین حالا بگیر. وقتی ایمیل هفتگی شروع شود، هر یکشنبه یک ایدهٔ کاربردی از کتاب‌ها برایت می‌آید.',
    },
    books: {
      kicker: 'کتاب‌ها',
      heading: 'سه کتاب، یک *سیستم.*',
      text: 'یک دهه کوچینگ در سه کتاب: مهندسی زمان، تعادل و Self‑Coaching Blueprint.',
      more: 'دربارهٔ کتاب‌ها',
      languages: { English: 'انگلیسی', Persian: 'فارسی' },
    },
    offers: {
      kicker: 'همکاری با میلاد',
      heading: 'سه راه برای *جلوتر رفتن.*',
      items: [
        { label: 'اپلیکیشن · ۷ روز آزمایش رایگان', title: 'ME.Coach', description: 'تست چرخ تعادل، هدف‌های ۴۰ روزه و مرور صبح و شب. روزی یک دقیقه.', cta: 'امتحان ME.Coach', href: '/coach/fa.html' },
        { label: 'یک‌به‌یک · ظرفیت محدود', title: 'کوچینگ شخصی', description: 'کوچینگ ماهانه با میلاد، بر پایهٔ چرخهٔ ۴۰ روزهٔ خودکوچینگ از کتاب.', cta: 'درخواست کوچینگ' },
        { label: 'تیم‌ها · مسقط، منطقهٔ خلیج فارس، آنلاین', title: 'کارگاه‌ها', description: 'کارگاه‌های مهندسی زمان و تمرکز برای تیم‌ها و شرکت‌ها، حضوری یا آنلاین.', cta: 'درخواست کارگاه' },
      ],
    },
    today: { today: 'ایدهٔ امروز', latest: 'تازه‌ترین ایده', watch: 'در ۳۰ ثانیه ببین', note: 'به انگلیسی' },
    about: {
      kicker: 'درباره من',
      text: 'مهندس عمران در پیشینه، کوچ از سر علاقه. بیش از ده سال است که به آدم‌ها کمک می‌کنم زمانشان را برنامه‌ریزی کنند، هدف‌هایی بگذارند که ماندگار باشد و زندگی‌شان را در تعادل نگه دارند.',
      facts: 'نویسندهٔ Self‑Coaching Blueprint و مهندسی زمان. بنیان‌گذار آکادمی ME. ساکن مسقط، عمان.',
      more: 'رزومهٔ کامل',
      moreHref: '/about/resume/',
    },
  },

  ar: {
    title: 'ميلاد إبراهيمي · هندِس وقتك. درّب نفسك. عِش في توازن.',
    description:
      'ميلاد إبراهيمي، كوتش إنتاجية ومؤلف. فكرة عملية كل يوم من كتبه عن هندسة الوقت والكوتشينغ الذاتي والتوازن، مع ورقة عمل مجانية لعجلة التوازن.',
    kicker: 'هندسة الوقت · الكوتشينغ الذاتي · التوازن',
    h1: ['هندِس وقتك. درّب نفسك. عِش في ', 'توازن.', ''],
    sub: 'أنا ميلاد إبراهيمي، كوتش إنتاجية ومؤلف. كل يوم أشارك فكرة عملية واحدة من كتبي يمكنك تطبيقها في اليوم نفسه.',
    ctaWheel: 'احصل على عجلة التوازن مجانًا',
    ctaVideos: 'شاهد فكرة كل يوم',
    card: {
      kicker: 'مجاني · جرّبها الآن',
      meta: 'أونلاين · دقيقتان',
      hook: 'قيّم حياتك بثمانية أرقام.',
      text: 'قيّم ثمانية مجالات في حياتك، واكتشف أين لا تدور بسلاسة، واختر مجالًا واحدًا تعمل عليه أربعين يومًا.',
      link: 'قيّم عجلتك أونلاين',
    },
    proof: [
      { value: '١٠+', label: 'سنوات من الكوتشينغ' },
      { value: '٣', label: 'كتب' },
      { value: 'ME', label: 'مؤسس الأكاديمية' },
      { value: 'يوميًا', label: 'فكرة جديدة على يوتيوب' },
    ],
    wheelAreas: ['العمل', 'المال', 'نمط الحياة', 'الصحة', 'العلاقات', 'الاجتماعي', 'الذهني', 'الروحي'],
    pillars: {
      kicker: 'ثلاث ركائز',
      heading: 'نظام واحد لوقتك وأهدافك و*حياتك.*',
      explore: 'اكتشف',
      items: [
        { title: 'هندسة الوقت', line: 'خطّط يومك حول بضع مهام مهمة، لا حول قائمة طويلة.' },
        { title: 'الكوتشينغ الذاتي', line: 'قُد نفسك بالأسئلة الصحيحة، أربعين يومًا في كل مرة.' },
        { title: 'التوازن', line: 'قيّم ثمانية مجالات في حياتك واختر الأهم الآن.' },
      ],
    },
    videos: {
      kicker: 'هندسة الوقت في ٣٠ ثانية',
      heading: 'فكرة كل يوم، في *٣٠ ثانية.*',
      empty: 'يُنشر فيديو قصير جديد كل يوم على يوتيوب. اشترك حتى لا يفوتك التالي.',
      note: 'الفيديوهات باللغة الإنجليزية.',
      long: 'الفيديو الطويل لهذا الأسبوع',
      subscribe: 'اشترك على يوتيوب',
      all: 'كل الفيديوهات',
    },
    ideas: { kicker: 'أفكار', heading: 'الأفكار وراء الفيديوهات، *مكتوبة.*', note: 'المقالات حاليًا باللغة الإنجليزية.', all: 'كل الأفكار' },
    band: {
      kicker: 'فكرة كل أسبوع',
      heading: 'ابدأ بالعجلة. ثم فكرة كل أسبوع.',
      text: 'احصل الآن على ورقة عمل عجلة التوازن المجانية. وعندما تبدأ الرسالة الأسبوعية، ستصلك كل يوم أحد فكرة عملية من الكتب.',
    },
    books: {
      kicker: 'الكتب',
      heading: 'ثلاثة كتب، *نظام* واحد.',
      text: 'عقد من الكوتشينغ في ثلاثة كتب: هندسة الوقت، والتوازن، وSelf‑Coaching Blueprint.',
      more: 'عن الكتب',
      languages: { English: 'الإنجليزية', Persian: 'الفارسية' },
    },
    offers: {
      kicker: 'اعمل مع ميلاد',
      heading: 'ثلاث طرق *للمضي أبعد.*',
      items: [
        { label: 'تطبيق · تجربة مجانية ٧ أيام', title: 'ME.Coach', description: 'اختبار عجلة التوازن، وأهداف الأربعين يومًا، ومراجعة الصباح والمساء. دقيقة واحدة يوميًا.', cta: 'جرّب ME.Coach', href: '/coach/ar.html' },
        { label: 'فردي · أماكن محدودة', title: 'كوتشينغ شخصي', description: 'كوتشينغ شهري مع ميلاد، مبني على دورة الكوتشينغ الذاتي لمدة أربعين يومًا من الكتاب.', cta: 'اطلب الكوتشينغ' },
        { label: 'للفرق · مسقط والخليج وأونلاين', title: 'ورش العمل', description: 'ورش عمل في هندسة الوقت والتركيز للفرق والشركات، حضوريًا أو أونلاين.', cta: 'استفسر عن ورشة عمل' },
      ],
    },
    today: { today: 'فكرة اليوم', latest: 'أحدث فكرة', watch: 'شاهدها في ٣٠ ثانية', note: 'بالإنجليزية' },
    about: {
      kicker: 'عنّي',
      text: 'مهندس مدني في الأساس، وكوتش بالشغف. منذ أكثر من عشر سنوات أساعد الناس على تخطيط وقتهم، ووضع أهداف تدوم، والحفاظ على توازن حياتهم.',
      facts: 'مؤلف Self‑Coaching Blueprint وهندسة الوقت. مؤسس أكاديمية ME. مقيم في مسقط، عُمان.',
      more: 'السيرة الذاتية الكاملة',
      moreHref: '/about/resume/',
    },
  },
};
