/**
 * The site's languages. English lives at the root (/), Persian at /fa/ and
 * Arabic at /ar/. Translation is page by page: TRANSLATED lists the English
 * paths that already have a Persian and Arabic version. Everything else
 * stays English, and links to it from a translated page are marked "EN".
 */
import { VIDEO_TEXT } from './videos';

export type Lang = 'en' | 'fa' | 'ar';

export const LANGS: Record<Lang, { dir: 'ltr' | 'rtl'; label: string; short: string; prefix: string; hreflang: string }> = {
  en: { dir: 'ltr', label: 'English', short: 'EN', prefix: '', hreflang: 'en' },
  fa: { dir: 'rtl', label: 'فارسی', short: 'فا', prefix: '/fa', hreflang: 'fa' },
  ar: { dir: 'rtl', label: 'العربية', short: 'ع', prefix: '/ar', hreflang: 'ar' },
};

export const LANG_ORDER: Lang[] = ['en', 'fa', 'ar'];

/** English paths that have fa and ar versions. Add a path here when its pages ship. */
export const TRANSLATED = ['/', '/about/', '/about/resume/', '/balance-wheel/', '/books/', '/coaching/', '/contact/', '/ideas/', '/newsletter/', '/privacy/', '/videos/', '/worksheet/', '/forty-days/', '/values/', '/goals/', '/search/', '/faq/', '/glossary/', '/media/', '/ideas/time-engineering/', '/ideas/self-coaching/', '/ideas/balance/', '/products/', '/newsletter/thanks/', '/newsletter/confirmed/'] as const;

/**
 * Articles that have both a Persian and an Arabic translation
 * (src/content/articles-i18n/<lang>/<id>.md). Their /ideas/<id>/ pages are
 * translated; a translated page is built only once the English article is
 * published (getTranslatedArticles), the same moment the English page is.
 */
const articleFiles = Object.keys(import.meta.glob('../content/articles-i18n/*/*.md'));
const articleIds = (lang: 'fa' | 'ar') =>
  new Set(articleFiles.filter((f) => f.includes(`/articles-i18n/${lang}/`)).map((f) => f.slice(f.lastIndexOf('/') + 1, -3)));
const faArticles = articleIds('fa');
const arArticles = articleIds('ar');
export const TRANSLATED_ARTICLES: string[] = [...faArticles].filter((id) => arArticles.has(id));

/**
 * Videos with a Persian and an Arabic text (src/i18n/videos.ts): their
 * /videos/<slug>/ pages are translated (roadmap 27). Other videos have an
 * English page only.
 */
export const TRANSLATED_VIDEOS: string[] = Object.keys(VIDEO_TEXT.fa).filter((slug) => slug in VIDEO_TEXT.ar);

/**
 * Products with a Persian and an Arabic translation
 * (src/content/products-i18n/<lang>/<id>.md): their /products/<id>/ pages
 * are translated. Other products have an English page only.
 */
const productFiles = Object.keys(import.meta.glob('../content/products-i18n/*/*.md'));
const productIds = (lang: 'fa' | 'ar') =>
  new Set(productFiles.filter((f) => f.includes(`/products-i18n/${lang}/`)).map((f) => f.slice(f.lastIndexOf('/') + 1, -3)));
const faProducts = productIds('fa');
const arProducts = productIds('ar');
export const TRANSLATED_PRODUCTS: string[] = [...faProducts].filter((id) => arProducts.has(id));

/** Sections where every page under the path has fa and ar versions. */
export const TRANSLATED_SECTIONS = ['/about/work/', '/books/'] as const;

export function isTranslated(path: string): boolean {
  const p = normalize(path);
  return (
    (TRANSLATED as readonly string[]).includes(p) ||
    TRANSLATED_SECTIONS.some((s) => p.startsWith(s)) ||
    TRANSLATED_ARTICLES.some((id) => p === `/ideas/${id}/`) ||
    TRANSLATED_VIDEOS.some((slug) => p === `/videos/${slug}/`) ||
    TRANSLATED_PRODUCTS.some((id) => p === `/products/${id}/`)
  );
}

function normalize(path: string): string {
  const p = path.split(/[?#]/)[0];
  return p.endsWith('/') ? p : `${p}/`;
}

/** The URL of `path` (an English path) in `lang`, or the English URL if that page isn't translated. */
export function localize(path: string, lang: Lang): string {
  if (lang === 'en' || !isTranslated(path)) return path;
  const at = path.search(/[?#]/);
  return `${LANGS[lang].prefix}${normalize(path)}${at >= 0 ? path.slice(at) : ''}`;
}

/** The language of a URL: /fa/… is Persian, /ar/… Arabic, everything else English. */
export function langOf(pathname: string): Lang {
  const m = pathname.match(/^\/(fa|ar)(\/|$)/);
  return m ? (m[1] as Lang) : 'en';
}

/**
 * Where a "free worksheet" button goes: English keeps ME Studio's /start
 * page; Persian and Arabic go to this site's printable worksheet in their
 * own language (roadmap 10).
 */
export function worksheetHref(lang: Lang): string {
  return lang === 'en' ? '/start/' : `${LANGS[lang].prefix}/worksheet/`;
}

/** The English path behind a URL in any language. */
export function englishPath(pathname: string): string {
  const m = pathname.match(/^\/(fa|ar)(\/.*)?$/);
  return m ? normalize(m[2] ?? '/') : normalize(pathname);
}

/** Persian or Arabic-Indic digits for a string of Latin digits. */
export function digits(text: string, lang: Lang): string {
  if (lang === 'en') return text;
  const set = lang === 'fa' ? '۰۱۲۳۴۵۶۷۸۹' : '٠١٢٣٤٥٦٧٨٩';
  return text.replace(/[0-9]/g, (d) => set[Number(d)]);
}
