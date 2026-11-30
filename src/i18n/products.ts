/**
 * /products and /products/<id>/ (roadmap 52) in English, Persian and Arabic:
 * page copy, category names and status labels. The products themselves are
 * in src/content/products (+ products-i18n); books come from the books
 * collection and free tools are the site's own tool pages.
 */
import type { Lang } from './locales';

type Category = { title: string; line: string };

type Products = {
  title: string;
  description: string;
  kicker: string;
  heading: string;
  subtitle: string;
  categories: { apps: Category; books: Category; print: Category; digital: Category; tools: Category; courses: Category };
  coursesSoon: string;
  coursesCta: string;
  status: { available: string; free: string; 'coming-soon': string; beta: string; from: (date: string) => string };
  details: string;
  page: {
    back: string;
    features: string;
    audience: string;
    platforms: string;
    languages: string;
    price: string;
    fromBook: string;
    pillar: string;
    more: string;
  };
  tools: { worksheet: string };
};

export const PRODUCTS_COPY: Record<Lang, Products> = {
  en: {
    title: 'Products',
    description: 'Everything Milad Ebrahimi makes, in one place: the ME.Coach app, the books, free tools from the books, and courses to come.',
    kicker: 'Products',
    heading: 'Everything I make, *in one place.*',
    subtitle: 'Apps, books and free tools built on the same system: engineer your time, coach yourself, live in balance.',
    categories: {
      apps: { title: 'Apps', line: 'The book’s tools as a daily habit.' },
      books: { title: 'Books', line: 'Where the system comes from.' },
      print: { title: 'Print', line: 'Planners and printed companions.' },
      digital: { title: 'Downloads', line: 'Digital guides and templates.' },
      tools: { title: 'Free tools', line: 'Try the ideas from the books, free, in your browser.' },
      courses: { title: 'Courses', line: 'Guided learning, step by step.' },
    },
    coursesSoon: 'The first courses are being prepared and will appear here. Until then, one idea from the books arrives every day on YouTube.',
    coursesCta: 'Watch the daily videos',
    status: { available: 'Available', free: 'Free', 'coming-soon': 'Coming soon', beta: 'Beta', from: (d) => `From ${d}` },
    details: 'Details',
    page: {
      back: 'All products',
      features: 'What it does',
      audience: 'Made for',
      platforms: 'Platforms',
      languages: 'Languages',
      price: 'Price',
      fromBook: 'Built on the book',
      pillar: 'Pillar',
      more: 'More products',
    },
    tools: { worksheet: 'Balance Wheel worksheet (print)' },
  },
  fa: {
    title: 'محصولات',
    description: 'هر چیزی که میلاد ابراهیمی می‌سازد، در یک جا: اپ ME.Coach، کتاب‌ها، ابزارهای رایگان از دل کتاب‌ها، و دوره‌هایی که در راه‌اند.',
    kicker: 'محصولات',
    heading: 'هر چیزی که می‌سازم، *در یک جا.*',
    subtitle: 'اپ‌ها، کتاب‌ها و ابزارهای رایگانی که روی یک سیستم ساخته شده‌اند: زمانت را مهندسی کن، خودت را کوچ کن، در تعادل زندگی کن.',
    categories: {
      apps: { title: 'اپ‌ها', line: 'ابزارهای کتاب، به‌شکل یک عادت روزانه.' },
      books: { title: 'کتاب‌ها', line: 'جایی که این سیستم از آن می‌آید.' },
      print: { title: 'چاپی', line: 'دفترهای برنامه‌ریزی و همراه‌های چاپی.' },
      digital: { title: 'دانلودی', line: 'راهنماها و قالب‌های دیجیتال.' },
      tools: { title: 'ابزارهای رایگان', line: 'ایده‌های کتاب‌ها را رایگان، در مرورگرت امتحان کن.' },
      courses: { title: 'دوره‌ها', line: 'یادگیری قدم‌به‌قدم، با راهنما.' },
    },
    coursesSoon: 'اولین دوره‌ها در حال آماده شدن‌اند و همین‌جا می‌آیند. تا آن موقع، هر روز یک ایده از کتاب‌ها در یوتیوب منتشر می‌شود.',
    coursesCta: 'ویدیوهای روزانه را ببین',
    status: { available: 'در دسترس', free: 'رایگان', 'coming-soon': 'به‌زودی', beta: 'نسخهٔ آزمایشی', from: (d) => `از ${d}` },
    details: 'جزئیات',
    page: {
      back: 'همهٔ محصولات',
      features: 'چه کاری می‌کند',
      audience: 'برای چه کسی',
      platforms: 'پلتفرم‌ها',
      languages: 'زبان‌ها',
      price: 'قیمت',
      fromBook: 'بر پایهٔ کتاب',
      pillar: 'ستون',
      more: 'محصولات دیگر',
    },
    tools: { worksheet: 'ورک‌شیت چرخ تعادل (چاپی)' },
  },
  ar: {
    title: 'المنتجات',
    description: 'كل ما يصنعه ميلاد إبراهيمي في مكان واحد: تطبيق ME.Coach، والكتب، وأدوات مجانية من الكتب، ودورات قادمة.',
    kicker: 'المنتجات',
    heading: 'كل ما أصنعه، *في مكان واحد.*',
    subtitle: 'تطبيقات وكتب وأدوات مجانية مبنية على النظام نفسه: هندِس وقتك، درّب نفسك، عِش في توازن.',
    categories: {
      apps: { title: 'التطبيقات', line: 'أدوات الكتاب كعادة يومية.' },
      books: { title: 'الكتب', line: 'من هنا يأتي النظام.' },
      print: { title: 'المطبوعات', line: 'دفاتر تخطيط ورفقاء مطبوعون.' },
      digital: { title: 'للتحميل', line: 'أدلة وقوالب رقمية.' },
      tools: { title: 'أدوات مجانية', line: 'جرّب أفكار الكتب مجانًا في متصفحك.' },
      courses: { title: 'الدورات', line: 'تعلّم موجَّه، خطوة بخطوة.' },
    },
    coursesSoon: 'يجري الآن إعداد الدورات الأولى، وستظهر هنا. وحتى ذلك الحين، تصل فكرة من الكتب كل يوم على يوتيوب.',
    coursesCta: 'شاهد الفيديوهات اليومية',
    status: { available: 'متاح', free: 'مجاني', 'coming-soon': 'قريبًا', beta: 'نسخة تجريبية', from: (d) => `من ${d}` },
    details: 'التفاصيل',
    page: {
      back: 'كل المنتجات',
      features: 'ماذا يفعل',
      audience: 'لمن صُنع',
      platforms: 'المنصّات',
      languages: 'اللغات',
      price: 'السعر',
      fromBook: 'مبني على كتاب',
      pillar: 'الركيزة',
      more: 'منتجات أخرى',
    },
    tools: { worksheet: 'ورقة عمل عجلة التوازن (للطباعة)' },
  },
};
