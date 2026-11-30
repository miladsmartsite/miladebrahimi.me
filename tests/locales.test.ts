/**
 * The helpers every page uses to build links between the three languages
 * (src/i18n/locales.ts). A mistake here breaks links site-wide without any
 * visible error, so the rules are pinned down here.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { loadLocales } from './locales-load.ts';

const L = await loadLocales();
const root = join(import.meta.dirname, '..');

test('localize: English paths stay as they are', () => {
  assert.equal(L.localize('/about/', 'en'), '/about/');
  assert.equal(L.localize('/coaching/#workshops', 'en'), '/coaching/#workshops');
});

test('localize: translated pages get the language prefix, keeping #anchors and ?queries', () => {
  assert.equal(L.localize('/about/', 'fa'), '/fa/about/');
  assert.equal(L.localize('/', 'ar'), '/ar/');
  assert.equal(L.localize('/coaching/#workshops', 'fa'), '/fa/coaching/#workshops');
  assert.equal(L.localize('/ideas/?x=1', 'ar'), '/ar/ideas/?x=1');
  assert.equal(L.localize('/about', 'fa'), '/fa/about/', 'adds the trailing slash');
});

test('localize: pages without a translation keep their English address', () => {
  assert.equal(L.localize('/start/', 'fa'), '/start/');
  assert.equal(L.localize('/rss.xml', 'ar'), '/rss.xml');
});

test('isTranslated: sections and translated articles count, other paths do not', () => {
  assert.equal(L.isTranslated('/about/work/operations-dashboard/'), true);
  assert.equal(L.isTranslated('/ideas/how-to-change-your-life-in-40-days/'), true);
  assert.equal(L.isTranslated('/ideas/no-such-article/'), false);
  assert.equal(L.isTranslated('/start/'), false);
});

test('englishPath and langOf read the language from the address', () => {
  assert.equal(L.englishPath('/fa/about/resume/'), '/about/resume/');
  assert.equal(L.englishPath('/ar'), '/');
  assert.equal(L.englishPath('/books'), '/books/');
  assert.equal(L.langOf('/fa/ideas/'), 'fa');
  assert.equal(L.langOf('/ar/'), 'ar');
  assert.equal(L.langOf('/farsi-page/'), 'en', 'only a whole /fa/ segment counts');
});

test('digits: Persian and Arabic-Indic digits', () => {
  assert.equal(L.digits('2026 · 10+', 'fa'), '۲۰۲۶ · ۱۰+');
  assert.equal(L.digits('40', 'ar'), '٤٠');
  assert.equal(L.digits('40', 'en'), '40');
});

test('worksheetHref: English keeps ME Studio /start, fa/ar use their own worksheet', () => {
  assert.equal(L.worksheetHref('en'), '/start/');
  assert.equal(L.worksheetHref('fa'), '/fa/worksheet/');
  assert.equal(L.worksheetHref('ar'), '/ar/worksheet/');
});

test('every translated page has a Persian and an Arabic page file', () => {
  const pageFile = (lang: string, path: string) => {
    const rel = path === '/' ? 'index' : path.replace(/^\/|\/$/g, '');
    return [`${rel}.astro`, `${rel}/index.astro`].some((f) => existsSync(join(root, 'src', 'pages', lang, f)));
  };
  const missing = (L.TRANSLATED as string[]).flatMap((p) => ['fa', 'ar'].filter((l) => !pageFile(l, p)).map((l) => `${l}${p}`));
  assert.deepEqual(missing, []);
});

test('the translated-article list matches the files on disk', () => {
  const fa = readdirSync(join(root, 'src/content/articles-i18n/fa')).filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3));
  assert.deepEqual([...L.TRANSLATED_ARTICLES].sort(), fa.sort());
});
