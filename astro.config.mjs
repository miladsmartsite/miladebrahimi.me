// @ts-check
import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

import { findPublishDateProblem, parsePublishDate } from './src/lib/publication.ts';

const articlesDir = path.join(process.cwd(), 'src/content/articles');

/**
 * Width and height of a WebP file in public/, read from its header (VP8,
 * VP8L or VP8X), or undefined for anything else.
 * @param {string} src
 */
function webpSize(src) {
  const file = path.join(process.cwd(), 'public', src);
  if (!src.endsWith('.webp') || !fs.existsSync(file)) return undefined;
  const b = fs.readFileSync(file).subarray(0, 32);
  if (b.toString('ascii', 0, 4) !== 'RIFF' || b.toString('ascii', 8, 12) !== 'WEBP') return undefined;
  const chunk = b.toString('ascii', 12, 16);
  if (chunk === 'VP8 ') return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
  if (chunk === 'VP8L') {
    const bits = b.readUInt32LE(21);
    return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
  }
  if (chunk === 'VP8X') return { width: b.readUIntLE(24, 3) + 1, height: b.readUIntLE(27, 3) + 1 };
  return undefined;
}

/**
 * After the build: images inside articles (public/images/articles/) load as
 * the reader scrolls (loading="lazy"), and carry their width and height so
 * the page doesn't jump when one arrives. Done on the built HTML because
 * Astro 7's Markdown processor runs no rehype plugins without an extra
 * package.
 * @returns {import('astro').AstroIntegration}
 */
function articleImages() {
  return {
    name: 'article-images',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const root = new URL(dir).pathname.replace(/^\/([A-Za-z]:)/, '$1');
        /** @param {string} d */
        const walk = (d) => {
          for (const name of fs.readdirSync(d)) {
            const p = path.join(d, decodeURIComponent(name));
            if (fs.statSync(p).isDirectory()) walk(p);
            else if (name.endsWith('.html')) {
              const html = fs.readFileSync(p, 'utf-8');
              if (!html.includes('src="/images/articles/')) continue;
              const next = html.replace(/<img src="(\/images\/articles\/[^"]+)"([^>]*)>/g, (tag, src, rest) => {
                if (/\sloading=/.test(rest)) return tag;
                const size = webpSize(src);
                return `<img src="${src}"${rest}${size ? ` width="${size.width}" height="${size.height}"` : ''} loading="lazy" decoding="async">`;
              });
              if (next !== html) fs.writeFileSync(p, next);
            }
          }
        };
        walk(decodeURIComponent(root));
      },
    },
  };
}

// Validate each article's RAW `publishDate` line before YAML parsing. YAML
// silently normalises some unquoted dates (2026-02-31 becomes 3 March,
// 2026-13-01 becomes 1 January 2027), so by the time the content schema runs
// the mistake is invisible. Failing here — at build, dev and `astro check`
// start-up — names the offending file instead of publishing on the wrong day.
// The rules live in src/lib/publication.ts (shared with the schema and tests).
for (const file of fs.readdirSync(articlesDir)) {
  if (!file.endsWith('.md') || file === 'README.md') continue;
  const problem = findPublishDateProblem(fs.readFileSync(path.join(articlesDir, file), 'utf-8'));
  if (problem) throw new Error(`Invalid publishDate in src/content/articles/${file}: ${problem}`);
}

// Roadmap 32: each article's last change (updatedDate, else publishDate)
// as <lastmod> in the sitemap, for the English page and its translations.
// Other pages have no trustworthy date, so they get none (a wrong lastmod
// is worse than none).
const lastmodByPath = new Map();
for (const file of fs.readdirSync(articlesDir)) {
  if (!file.endsWith('.md') || file === 'README.md') continue;
  const text = fs.readFileSync(path.join(articlesDir, file), 'utf-8');
  /** @param {string} name */
  const field = (name) => text.match(new RegExp(`^${name}:\\s*(.+)$`, 'm'))?.[1].trim().replace(/^["']|["']$/g, '');
  const updated = field('updatedDate');
  const date = updated ? new Date(updated) : parsePublishDate(field('publishDate') ?? '');
  if (Number.isNaN(date.getTime())) continue;
  const id = file.replace(/\.md$/, '');
  for (const prefix of ['', '/fa', '/ar']) lastmodByPath.set(`${prefix}/ideas/${id}/`, date.toISOString());
}

// Roadmap 25: each archived video's page gets its upload date.
/** @type {{ slug: string, published: string }[]} */
const archivedVideos = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'src/data/videos.json'), 'utf-8'));
for (const video of archivedVideos) {
  for (const prefix of ['', '/fa', '/ar']) lastmodByPath.set(`${prefix}/videos/${video.slug}/`, new Date(video.published).toISOString());
}

// Every URL the site has ever published keeps working after the November
// 2026 restructure (Start here · Videos · Ideas · Books · Coaching · About).
// Static output turns each into a small page with a canonical link and an
// instant redirect. Never add a route named start, coach, go, dota2,
// me.english, me.studio or Tathmeer: those are separate platforms that
// share the host folder (/resources only links to /start).
const redirects = {
  '/contents': '/ideas/',
  '/contents/articles': '/ideas/',
  '/contents/articles/[slug]': '/ideas/[slug]',
  '/articles': '/ideas/',
  '/articles/[slug]': '/ideas/[slug]',
  '/contents/books': '/books/',
  '/contents/videos': '/videos/',
  '/contents/podcasts': '/videos/',
  '/contents/more': '/coaching/',
  '/speaking': '/coaching/',
  '/resources': '/start/',
  '/expertise': '/about/',
  '/resume': '/about/resume/',
  '/cv': '/about/resume/',
  '/work': '/about/work/',
  '/projects': '/about/work/',
  '/projects/[slug]': '/about/work/[slug]',
};

// https://astro.build/config
export default defineConfig({
  // Required for SEO: canonical URLs, sitemap, and RSS all derive from this.
  site: 'https://miladebrahimi.me',

  // Fully static output, deployed as flat files to Hostinger public_html.
  output: 'static',

  trailingSlash: 'ignore',

  redirects,

  markdown: {
    syntaxHighlight: false,
  },

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [
    articleImages(),
    sitemap({
      // Each page lists its English, Persian and Arabic versions
      // (xhtml:link hreflang), matching the alternates in every page's <head>.
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', fa: 'fa', ar: 'ar' },
      },
      serialize(item) {
        const lastmod = lastmodByPath.get(new URL(item.url).pathname);
        return lastmod ? { ...item, lastmod } : item;
      },
      // Only canonical pages: never an old address that forwards elsewhere,
      // and never the Persian/Arabic "page not found" pages.
      filter: (page) => {
        const { pathname } = new URL(page);
        if (/^\/(fa|ar)\/404\/$/.test(pathname) || /^\/((fa|ar)\/)?search\/$/.test(pathname) || /^\/((fa|ar)\/)?newsletter\/(thanks|confirmed)\/$/.test(pathname) || pathname === '/og-card/') return false;
        return !Object.keys(redirects).some((from) => {
          const prefix = from.replace(/\[slug\]$/, '');
          return from.endsWith('[slug]') ? pathname.startsWith(prefix) : pathname === `${from}/`;
        });
      },
    }),
  ],
});
