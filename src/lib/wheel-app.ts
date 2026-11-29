/**
 * Roadmap 44: the online Balance Wheel as a small installable app that also
 * works offline, in each language. Each language gets its own web app
 * manifest and service worker, served from inside its wheel page's folder
 * (/balance-wheel/, /fa/balance-wheel/, /ar/balance-wheel/). A service
 * worker's scope can't reach above its own folder, so it only ever handles
 * that one page: never the rest of the site, and never the host's other
 * platforms (/coach/, /start/, …).
 */
import { WHEEL_COPY } from '../i18n/wheel';
import { HOME_COPY } from '../i18n/home';
import type { Lang } from '../i18n/locales';

const base = (lang: Lang) => (lang === 'en' ? '/balance-wheel/' : `/${lang}/balance-wheel/`);

export function wheelManifest(lang: Lang): Response {
  const short = { en: 'Balance Wheel', fa: 'چرخ تعادل', ar: 'عجلة التوازن' }[lang];
  const body = {
    name: WHEEL_COPY[lang].title,
    short_name: short,
    description: HOME_COPY[lang].card.text,
    lang,
    dir: lang === 'en' ? 'ltr' : 'rtl',
    start_url: base(lang),
    scope: base(lang),
    display: 'standalone',
    background_color: '#141414',
    theme_color: '#141414',
    icons: [
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  };
  return new Response(JSON.stringify(body, null, 2), { headers: { 'content-type': 'application/manifest+json' } });
}

/**
 * Network first for the page (always fresh when online, the saved copy when
 * offline); cache first for its hashed scripts, styles and fonts. The cache
 * name carries the build time, so each deploy starts a fresh cache and
 * removes the old one.
 */
export function wheelServiceWorker(lang: Lang): Response {
  const cache = `wheel-${lang}-${Date.now()}`;
  const page = base(lang);
  const js = `const CACHE = ${JSON.stringify(cache)};
const PAGE = ${JSON.stringify(page)};
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.add(PAGE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('wheel-${lang}-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(PAGE, copy)); return res; })
        .catch(() => caches.match(PAGE)),
    );
    return;
  }
  if (/^\\/(_astro|fonts)\\//.test(url.pathname) || /\\.(png|svg|webp|woff2)$/.test(url.pathname)) {
    e.respondWith(
      caches.match(req).then((hit) => hit || fetch(req).then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); return res; })),
    );
  }
});
`;
  return new Response(js, { headers: { 'content-type': 'text/javascript' } });
}
