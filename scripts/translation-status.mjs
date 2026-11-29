/**
 * Roadmap 39: which Persian/Arabic translations are older than their English
 * source. src/i18n/sources.json keeps a fingerprint of each English source
 * (articles that have translations, and the case studies) as it was when the
 * translation was last brought up to date.
 *
 *   npm run translations:status   lists stale translations (a deploy step:
 *                                 GitHub shows them as warnings; never fails)
 *   npm run translations:mark     after updating the translations, records
 *                                 the current English as translated
 */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..');
const manifestPath = join(root, 'src', 'i18n', 'sources.json');
const mark = process.argv.includes('--mark');
const ci = Boolean(process.env.GITHUB_ACTIONS);

const md = (dir) => readdirSync(join(root, dir)).filter((f) => f.endsWith('.md') && f !== 'README.md');
const translatedArticles = new Set(existsSync(join(root, 'src/content/articles-i18n/fa')) ? md('src/content/articles-i18n/fa') : []);

// Each English source with translations, and what it was translated into.
const sources = [
  ...md('src/content/articles')
    .filter((f) => translatedArticles.has(f))
    .map((f) => ({ key: `src/content/articles/${f}`, into: [`src/content/articles-i18n/fa/${f}`, `src/content/articles-i18n/ar/${f}`] })),
  ...md('src/content/projects').map((f) => ({ key: `src/content/projects/${f}`, into: [`src/i18n/work.ts (PROJECTS_I18N['${f.replace(/\.md$/, '')}'])`] })),
];

// The fingerprint ignores publishing fields that don't change the words.
const fingerprint = (file) =>
  createHash('sha256')
    .update(
      readFileSync(join(root, file), 'utf8')
        .replace(/\r\n/g, '\n')
        .replace(/^(publishDate|updatedDate|draft|placeholder|featured|order|coverImage|videoUrl):.*$/gm, ''),
    )
    .digest('hex')
    .slice(0, 16);

const manifest = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf8')) : {};

if (mark) {
  const next = Object.fromEntries(sources.map((s) => [s.key, fingerprint(s.key)]));
  writeFileSync(manifestPath, `${JSON.stringify(next, null, 2)}\n`);
  console.log(`translations: recorded ${sources.length} English sources as translated.`);
  process.exit(0);
}

const stale = sources.filter((s) => manifest[s.key] !== fingerprint(s.key));
if (!stale.length) {
  console.log(`translations: all ${sources.length} translated sources are up to date.`);
} else {
  for (const s of stale) {
    const msg = `${s.key} changed since it was translated. Update ${s.into.join(' and ')}, then run npm run translations:mark.`;
    console.log(ci ? `::warning title=Translation out of date::${msg}` : `stale: ${msg}`);
  }
}
