/**
 * Runs after `npm run build` (locally and in the deploy workflow): checks
 * that the three languages in dist/ line up. For every Persian or Arabic
 * page there must be the other one and the English one; each page must
 * declare its own language and direction and link all three versions
 * (hreflang). Exits with an error listing every problem.
 */
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const dist = join(import.meta.dirname, '..', 'dist');
const LANGS = { en: { dir: 'ltr' }, fa: { dir: 'rtl' }, ar: { dir: 'rtl' } };

function pages(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return pages(p);
    return name === 'index.html' ? [p] : [];
  });
}

const problems = [];
const all = pages(dist).map((p) => relative(dist, p).split(sep).join('/'));
const langOf = (path) => (path.startsWith('fa/') ? 'fa' : path.startsWith('ar/') ? 'ar' : 'en');
const english = (path) => path.replace(/^(fa|ar)\//, '');

// Old addresses that only forward to their new home are not pages.
const isRedirect = (html) => /<meta http-equiv="refresh"/.test(html.slice(0, 600));

for (const path of all) {
  const lang = langOf(path);
  const html = readFileSync(join(dist, path), 'utf8');
  if (isRedirect(html)) continue;
  const htmlTag = html.match(/<html[^>]*>/)?.[0] ?? '';
  if (!htmlTag.includes(`lang="${lang}"`) || !htmlTag.includes(`dir="${LANGS[lang].dir}"`)) problems.push(`${path}: <html> should have lang="${lang}" dir="${LANGS[lang].dir}"`);
  if (lang === 'en') continue;
  // The English 404 is dist/404.html (what the host serves), not 404/index.html.
  const en = english(path) === '404/index.html' ? '404.html' : english(path);
  const other = lang === 'fa' ? 'ar' : 'fa';
  if (!existsSync(join(dist, en))) problems.push(`${path}: no English page ${en}`);
  if (!existsSync(join(dist, other, english(path)))) problems.push(`${path}: no ${other} page ${other}/${english(path)}`);
  if (/<meta name="robots" content="noindex/.test(html)) continue;
  for (const l of ['en', 'fa', 'ar', 'x-default']) {
    if (!html.includes(`hreflang="${l}"`)) problems.push(`${path}: missing <link rel="alternate" hreflang="${l}">`);
  }
}

// An English page that has a translation must also link it.
for (const path of all.filter((p) => langOf(p) === 'en')) {
  if (!existsSync(join(dist, 'fa', path))) continue;
  const html = readFileSync(join(dist, path), 'utf8');
  if (isRedirect(html)) continue;
  if (!html.includes('hreflang="fa"') || !html.includes('hreflang="ar"')) problems.push(`${path}: has translations but no hreflang links to them`);
}

const counts = { en: 0, fa: 0, ar: 0 };
for (const p of all) counts[langOf(p)]++;
if (problems.length) {
  console.error(`check:dist found ${problems.length} problem(s):\n${problems.join('\n')}`);
  process.exit(1);
}
console.log(`check:dist OK: ${counts.en} English, ${counts.fa} Persian, ${counts.ar} Arabic pages line up.`);
