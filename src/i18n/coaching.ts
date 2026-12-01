/**
 * /coaching copy in English, Persian and Arabic: the app, 1:1 coaching and
 * workshops. Email subjects stay in English so every enquiry looks the same
 * in Milad's inbox.
 */
import type { Lang } from './locales';
import { ME_COACH } from '../lib/site';

type Coaching = {
  title: string;
  description: string;
  kicker: string;
  heading: string;
  subtitle: string;
  onPage: string;
  jump: [string, string][];
  app: { kicker: string; heading: string; description: string; bullets: string[]; cta: string; url: string; example: string };
  coaching: { kicker: string; heading: string; paragraphs: string[]; steps: string[]; cta: string; orWrite: string; book: string };
  workshops: { kicker: string; heading: string; text: string; cta: string; topics: { title: string; line: string }[] };
};

export const COACHING_COPY: Record<Lang, Coaching> = {
  en: {
    title: 'Coaching',
    description:
      'Work with Milad Ebrahimi: the ME.Coach self-coaching app with a 7-day free trial, 1:1 coaching with limited places, and time and focus workshops for teams in Muscat, the Gulf and online.',
    kicker: 'Coaching',
    heading: 'Go further than one idea a day.',
    subtitle: 'Start with the app. When you want a person in your corner, apply for coaching. For your whole team, book a workshop.',
    onPage: 'On this page',
    jump: [['ME.Coach app', '#app'], ['1:1 coaching', '#coaching'], ['Workshops', '#workshops']],
    app: {
      kicker: 'App · 7-day free trial',
      heading: 'ME.Coach: your self-coaching app, *one minute a day.*',
      description: ME_COACH.description,
      bullets: [
        "The Balance Wheel test and the book's other self-assessments",
        'Goals in five steps, broken into small daily actions',
        'Morning and night balance check-ins, on the 40-day cycle',
      ],
      cta: 'Start the free trial',
      url: ME_COACH.url,
      example: 'Example wheel',
    },
    coaching: {
      kicker: '1:1 · Limited places',
      heading: 'Personal coaching with *Milad.*',
      paragraphs: [
        'Monthly coaching built on the 40-day self-coaching cycle from Self-Coaching Blueprint: choose one area, set a goal you can reach, and check in until it sticks.',
        'I take on a small number of people at a time, so every application gets a personal reply.',
      ],
      steps: [
        'Send a short note: where you are, and the one area you want to change.',
        'We have a short call to see if coaching is the right fit.',
        'If it is, we start your first 40-day cycle.',
      ],
      cta: 'Apply for coaching',
      orWrite: 'Or write to',
      book: 'Book a short call',
    },
    workshops: {
      kicker: 'Teams · Muscat, the Gulf, online',
      heading: 'Workshops for *teams.*',
      text: 'Practical sessions for teams and companies, in person in Muscat and across the Gulf, or online. Each one gives people a tool they can use the next morning, not a binder they never open.',
      cta: 'Enquire about a workshop',
      topics: [
        { title: 'Time engineering', line: 'Planning the day around a few important tasks; protecting focus time.' },
        { title: 'Goals that work', line: 'Starting from what you don’t want, and setting 40-day goals instead of 12-month ones.' },
        { title: 'Self-coaching for leaders', line: 'Leading yourself with questions before leading a team.' },
        { title: 'The Balance Wheel', line: 'Eight areas of life, scored honestly, and one chosen for change.' },
      ],
    },
  },
  fa: {
    title: 'کوچینگ',
    description:
      'همکاری با میلاد ابراهیمی: اپ خودکوچینگ ME.Coach با ۷ روز آزمایش رایگان، کوچینگ یک‌به‌یک با ظرفیت محدود، و کارگاه‌های مدیریت زمان و تمرکز برای تیم‌ها در مسقط، کشورهای حاشیهٔ خلیج فارس و آنلاین.',
    kicker: 'کوچینگ',
    heading: 'از روزی یک ایده جلوتر برو.',
    subtitle: 'با اپ شروع کن. وقتی خواستی کسی کنارت باشد، برای کوچینگ درخواست بده. برای کل تیمت، یک کارگاه رزرو کن.',
    onPage: 'در این صفحه',
    jump: [['اپ ME.Coach', '#app'], ['کوچینگ یک‌به‌یک', '#coaching'], ['کارگاه‌ها', '#workshops']],
    app: {
      kicker: 'اپلیکیشن · ۷ روز آزمایش رایگان',
      heading: 'ME.Coach: اپ خودکوچینگ تو، *روزی یک دقیقه.*',
      description: 'تست‌ها، هدف‌ها و پیگیری روزانهٔ Self‑Coaching Blueprint، در یک اپ. با ۷ روز آزمایش رایگان شروع کن.',
      bullets: [
        'تست چرخ تعادل و دیگر خودارزیابی‌های کتاب',
        'هدف‌گذاری در پنج قدم، شکسته به کارهای کوچک روزانه',
        'مرور تعادل صبح و شب، در چرخهٔ ۴۰ روزه',
      ],
      cta: 'شروع آزمایش رایگان',
      url: '/coach/fa.html',
      example: 'چرخ نمونه',
    },
    coaching: {
      kicker: 'یک‌به‌یک · ظرفیت محدود',
      heading: 'کوچینگ شخصی با *میلاد.*',
      paragraphs: [
        'کوچینگ ماهانه بر پایهٔ چرخهٔ ۴۰ روزهٔ خودکوچینگ از Self‑Coaching Blueprint: یک حوزه را انتخاب کن، هدفی بگذار که به آن می‌رسی، و پیگیری کن تا ماندگار شود.',
        'هر بار فقط تعداد کمی را می‌پذیرم، برای همین به هر درخواست شخصاً جواب می‌دهم.',
      ],
      steps: [
        'یک یادداشت کوتاه بفرست: الان کجا هستی و آن یک حوزه‌ای که می‌خواهی تغییرش بدهی کدام است.',
        'یک تماس کوتاه داریم تا ببینیم کوچینگ برایت مناسب است یا نه.',
        'اگر بود، اولین چرخهٔ ۴۰ روزه‌ات را شروع می‌کنیم.',
      ],
      cta: 'درخواست کوچینگ',
      orWrite: 'یا بنویس به',
      book: 'رزرو یک تماس کوتاه',
    },
    workshops: {
      kicker: 'تیم‌ها · مسقط، خلیج فارس، آنلاین',
      heading: 'کارگاه برای *تیم‌ها.*',
      text: 'جلسه‌های کاربردی برای تیم‌ها و شرکت‌ها، حضوری در مسقط و کشورهای حاشیهٔ خلیج فارس، یا آنلاین. هر جلسه ابزاری به آدم‌ها می‌دهد که فردا صبح به کارش می‌برند، نه پوشه‌ای که هیچ‌وقت بازش نمی‌کنند.',
      cta: 'استعلام برای کارگاه',
      topics: [
        { title: 'مهندسی زمان', line: 'چیدن روز حول چند کار مهم؛ محافظت از زمان تمرکز.' },
        { title: 'هدف‌هایی که جواب می‌دهند', line: 'شروع از آنچه نمی‌خواهی، و هدف‌گذاری ۴۰ روزه به‌جای ۱۲ ماهه.' },
        { title: 'خودکوچینگ برای رهبران', line: 'رهبری خودت با پرسش، پیش از رهبری یک تیم.' },
        { title: 'چرخ تعادل', line: 'هشت حوزهٔ زندگی، با نمره‌ای صادقانه، و یکی که برای تغییر انتخاب می‌شود.' },
      ],
    },
  },
  ar: {
    title: 'الكوتشينغ',
    description:
      'اعمل مع ميلاد إبراهيمي: تطبيق الكوتشينغ الذاتي ME.Coach مع تجربة مجانية لمدة ٧ أيام، وكوتشينغ فردي بأماكن محدودة، وورش عمل في إدارة الوقت والتركيز للفرق في مسقط والخليج وأونلاين.',
    kicker: 'الكوتشينغ',
    heading: 'اذهب أبعد من فكرة واحدة في اليوم.',
    subtitle: 'ابدأ بالتطبيق. وعندما تريد شخصًا إلى جانبك، قدّم طلبًا للكوتشينغ. ولفريقك بأكمله، احجز ورشة عمل.',
    onPage: 'في هذه الصفحة',
    jump: [['تطبيق ME.Coach', '#app'], ['الكوتشينغ الفردي', '#coaching'], ['ورش العمل', '#workshops']],
    app: {
      kicker: 'تطبيق · تجربة مجانية ٧ أيام',
      heading: 'ME.Coach: تطبيق الكوتشينغ الذاتي، *دقيقة واحدة يوميًا.*',
      description: 'الاختبارات والأهداف والمتابعة اليومية من Self‑Coaching Blueprint في تطبيق واحد. ابدأ بتجربة مجانية لمدة ٧ أيام.',
      bullets: [
        'اختبار عجلة التوازن والتقييمات الذاتية الأخرى من الكتاب',
        'أهداف في خمس خطوات، مقسّمة إلى أفعال يومية صغيرة',
        'مراجعة التوازن صباحًا ومساءً، ضمن دورة الأربعين يومًا',
      ],
      cta: 'ابدأ التجربة المجانية',
      url: '/coach/ar.html',
      example: 'عجلة على سبيل المثال',
    },
    coaching: {
      kicker: 'فردي · أماكن محدودة',
      heading: 'كوتشينغ شخصي مع *ميلاد.*',
      paragraphs: [
        'كوتشينغ شهري مبني على دورة الكوتشينغ الذاتي ذات الأربعين يومًا من Self‑Coaching Blueprint: اختر مجالًا واحدًا، وضع هدفًا يمكنك بلوغه، وتابع حتى يترسّخ.',
        'أقبل عددًا قليلًا من الأشخاص في كل مرة، لذلك يحصل كل طلب على ردّ شخصي.',
      ],
      steps: [
        'أرسل رسالة قصيرة: أين أنت الآن، وما المجال الواحد الذي تريد تغييره.',
        'نجري مكالمة قصيرة لنرى إن كان الكوتشينغ مناسبًا لك.',
        'إن كان كذلك، نبدأ دورتك الأولى ذات الأربعين يومًا.',
      ],
      cta: 'قدّم طلب كوتشينغ',
      orWrite: 'أو اكتب إلى',
      book: 'احجز مكالمة قصيرة',
    },
    workshops: {
      kicker: 'الفرق · مسقط، الخليج، أونلاين',
      heading: 'ورش عمل *للفرق.*',
      text: 'جلسات عملية للفرق والشركات، حضوريًا في مسقط وفي أنحاء الخليج، أو أونلاين. كل جلسة تمنح المشاركين أداة يستخدمونها صباح اليوم التالي، لا ملفًا لا يفتحونه أبدًا.',
      cta: 'استفسر عن ورشة عمل',
      topics: [
        { title: 'هندسة الوقت', line: 'تخطيط اليوم حول مهام قليلة مهمة، وحماية وقت التركيز.' },
        { title: 'أهداف تنجح', line: 'البدء مما لا تريده، ووضع أهداف لأربعين يومًا بدلًا من اثني عشر شهرًا.' },
        { title: 'الكوتشينغ الذاتي للقادة', line: 'أن تقود نفسك بالأسئلة قبل أن تقود فريقًا.' },
        { title: 'عجلة التوازن', line: 'ثمانية مجالات في الحياة، تُقيَّم بصدق، ويُختار واحد منها للتغيير.' },
      ],
    },
  },
};
