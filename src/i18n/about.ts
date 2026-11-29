/**
 * /about copy in English, Persian and Arabic. English is the original (facts
 * only from ME Studio bio-facts ✅). Book titles, ME Academy and ME.Coach
 * stay as they are. The career timeline uses the role translations in
 * resume.ts.
 */
import type { Lang } from './locales';

type About = {
  title: string;
  description: string;
  kicker: string;
  heading: string;
  lead: string;
  paragraphs: string[];
  facts: [string, string][];
  pillars: { kicker: string; heading: string };
  career: { kicker: string; heading: string };
  buttons: { resume: string; work: string; cv: string };
};

export const ABOUT_COPY: Record<Lang, About> = {
  en: {
    title: 'About',
    description:
      'Milad Ebrahimi is a productivity coach with 10+ years of coaching, author of Self-Coaching Blueprint and Time Engineering, international trainer and founder of ME Academy, based in Muscat, Oman.',
    kicker: 'About',
    heading: 'I help people engineer their time and *lead themselves.*',
    lead: "I'm Milad Ebrahimi: productivity coach, author and international trainer, and the founder of ME Academy.",
    paragraphs: [
      "For more than ten years I've coached people on the same few questions: where does my time go, what do I actually want, and why does my life feel out of balance? The answers became three books, Time Engineering, The Balance Book and Self-Coaching Blueprint.",
      "I'm a civil engineer by background, and it shows in how I work: I treat a week like a structure that can be designed, measured and improved, not something you simply survive. Years in marketing and operations roles taught me the same lesson inside companies: most problems are system problems.",
      'Today I share one practical idea from my books every day on YouTube, in under 30 seconds, and I build ME.Coach, the app that turns the book\'s tools into a daily habit. I live and work in Muscat, Oman.',
    ],
    facts: [
      ['Work', 'Productivity coach, author and international trainer'],
      ['Coaching', '10+ years'],
      ['Founded', 'ME Academy (Milad Ebrahimi Academy)'],
      ['Books', 'Time Engineering · The Balance Book · Self-Coaching Blueprint'],
      ['Background', 'Civil engineering, then marketing and operations'],
      ['Based in', 'Muscat, Oman'],
    ],
    pillars: { kicker: 'What I teach', heading: 'Three pillars, one *practice.*' },
    career: { kicker: 'Career', heading: 'From education, into marketing, into *operations.*' },
    buttons: { resume: 'Full resume', work: "Systems I've built", cv: 'Download CV' },
  },
  fa: {
    title: 'درباره من',
    description:
      'میلاد ابراهیمی، کوچ بهره‌وری با بیش از ۱۰ سال سابقهٔ کوچینگ، نویسندهٔ Self-Coaching Blueprint و Time Engineering، مدرس بین‌المللی و بنیان‌گذار ME Academy، ساکن مسقط، عمان.',
    kicker: 'درباره من',
    heading: 'به آدم‌ها کمک می‌کنم زمانشان را مهندسی کنند و *خودشان را رهبری کنند.*',
    lead: 'من میلاد ابراهیمی هستم: کوچ بهره‌وری، نویسنده و مدرس بین‌المللی، و بنیان‌گذار ME Academy.',
    paragraphs: [
      'بیش از ده سال است که آدم‌ها را روی چند پرسش ثابت کوچ می‌کنم: زمانم کجا می‌رود، واقعاً چه می‌خواهم، و چرا زندگی‌ام از تعادل خارج شده است؟ پاسخ‌ها سه کتاب شدند: Time Engineering، The Balance Book و Self-Coaching Blueprint.',
      'پیش‌زمینه‌ام مهندسی عمران است و این در شیوهٔ کارم پیداست: با یک هفته مثل سازه‌ای رفتار می‌کنم که می‌شود طراحی‌اش کرد، اندازه‌اش گرفت و بهترش کرد، نه چیزی که فقط باید از سر گذراند. سال‌ها کار در نقش‌های بازاریابی و عملیات همین درس را درون شرکت‌ها به من داد: بیشتر مشکل‌ها، مشکلِ سیستم‌اند.',
      'امروز هر روز یک ایدهٔ کاربردی از کتاب‌هایم را در کمتر از ۳۰ ثانیه در یوتیوب به اشتراک می‌گذارم و ME.Coach را می‌سازم؛ اپی که ابزارهای کتاب را به یک عادت روزانه تبدیل می‌کند. در مسقط، عمان زندگی و کار می‌کنم.',
    ],
    facts: [
      ['کار', 'کوچ بهره‌وری، نویسنده و مدرس بین‌المللی'],
      ['کوچینگ', 'بیش از ۱۰ سال'],
      ['بنیان‌گذار', 'ME Academy (Milad Ebrahimi Academy)'],
      ['کتاب‌ها', 'Time Engineering · The Balance Book · Self-Coaching Blueprint'],
      ['پیشینه', 'مهندسی عمران، سپس بازاریابی و عملیات'],
      ['محل زندگی', 'مسقط، عمان'],
    ],
    pillars: { kicker: 'آنچه آموزش می‌دهم', heading: 'سه ستون، یک *روش.*' },
    career: { kicker: 'مسیر کاری', heading: 'از آموزش، به بازاریابی، به *عملیات.*' },
    buttons: { resume: 'رزومهٔ کامل', work: 'سیستم‌هایی که ساخته‌ام', cv: 'دانلود CV' },
  },
  ar: {
    title: 'عنّي',
    description:
      'ميلاد إبراهيمي كوتش إنتاجية بخبرة تزيد على ١٠ سنوات في الكوتشينغ، مؤلف Self-Coaching Blueprint وTime Engineering، ومدرّب دولي ومؤسس ME Academy، مقيم في مسقط، عُمان.',
    kicker: 'عنّي',
    heading: 'أساعد الناس على هندسة وقتهم و*قيادة أنفسهم.*',
    lead: 'أنا ميلاد إبراهيمي: كوتش إنتاجية ومؤلف ومدرّب دولي، ومؤسس ME Academy.',
    paragraphs: [
      'منذ أكثر من عشر سنوات وأنا أدرّب الناس على الأسئلة القليلة نفسها: أين يذهب وقتي، وماذا أريد حقًا، ولماذا أشعر أن حياتي فقدت توازنها؟ أصبحت الإجابات ثلاثة كتب: Time Engineering وThe Balance Book وSelf-Coaching Blueprint.',
      'خلفيتي هندسة مدنية، ويظهر ذلك في طريقة عملي: أتعامل مع الأسبوع كبناء يمكن تصميمه وقياسه وتحسينه، لا كشيء تكتفي بتجاوزه. وعلّمتني سنوات في أدوار التسويق والعمليات الدرس نفسه داخل الشركات: معظم المشكلات مشكلات أنظمة.',
      'اليوم أشارك كل يوم فكرة عملية واحدة من كتبي على يوتيوب في أقل من ٣٠ ثانية، وأبني ME.Coach، التطبيق الذي يحوّل أدوات الكتاب إلى عادة يومية. أعيش وأعمل في مسقط، عُمان.',
    ],
    facts: [
      ['العمل', 'كوتش إنتاجية ومؤلف ومدرّب دولي'],
      ['الكوتشينغ', 'أكثر من ١٠ سنوات'],
      ['المؤسس', 'ME Academy (Milad Ebrahimi Academy)'],
      ['الكتب', 'Time Engineering · The Balance Book · Self-Coaching Blueprint'],
      ['الخلفية', 'الهندسة المدنية، ثم التسويق والعمليات'],
      ['مقيم في', 'مسقط، عُمان'],
    ],
    pillars: { kicker: 'ما أعلّمه', heading: 'ثلاث ركائز، ممارسة *واحدة.*' },
    career: { kicker: 'المسار المهني', heading: 'من التعليم، إلى التسويق، إلى *العمليات.*' },
    buttons: { resume: 'السيرة الذاتية كاملة', work: 'أنظمة بنيتها', cv: 'تنزيل السيرة الذاتية (CV)' },
  },
};
