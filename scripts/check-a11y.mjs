/**
 * Roadmap 43: a static accessibility check of every built page (after the
 * build; `npm run check:a11y`, also a deploy step). It reads dist/ only:
 *   - every <img> has an alt attribute (alt="" for decoration is fine)
 *   - every link and button has an accessible name (text, aria-label,
 *     aria-labelledby, title, or an image with alt text inside)
 *   - every form field has a label (label[for], a wrapping <label>,
 *     aria-label, aria-labelledby or title); hidden fields are skipped
 *   - no id is used twice on a page
 *   - exactly one <h1>, and headings never skip a level going down
 * Exits with an error listing each problem and its page.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const dist = join(import.meta.dirname, '..', 'dist');
const files = (dir) =>
  readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? (n === 'pagefind' ? [] : files(p)) : n.endsWith('.html') ? [p] : [];
  });

const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
const has = (tag, name) => new RegExp(`\\s${name}(=|\\s|>|/)`).test(tag);
const textOf = (html) => html.replace(/<(script|style)[\s\S]*?<\/\1>/g, '').replace(/<img[^>]*\salt="([^"]+)"[^>]*>/g, ' $1 ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, 'x').trim();

const problems = [];
let pages = 0;
for (const file of files(dist)) {
  let html = readFileSync(file, 'utf8');
  if (/<meta http-equiv="refresh"/.test(html.slice(0, 600))) continue; // redirect stubs
  pages++;
  const page = '/' + relative(dist, file).split(sep).join('/').replace(/index\.html$/, '');
  html = html.replace(/<(script|style|template)[\s\S]*?<\/\1>/g, '');
  const report = (msg) => problems.push(`${page}: ${msg}`);

  for (const m of html.matchAll(/<img\b[^>]*>/g)) if (!has(m[0], 'alt')) report(`<img> without alt: ${attr(m[0], 'src')}`);

  for (const m of html.matchAll(/<(a|button)\b([^>]*)>([\s\S]*?)<\/\1>/g)) {
    const [, el, attrs, inner] = m;
    const tag = `<${el}${attrs}>`;
    if (el === 'a' && !has(tag, 'href')) continue;
    if (has(tag, 'aria-hidden') && attr(tag, 'aria-hidden') === 'true') continue;
    const named = attr(tag, 'aria-label') || has(tag, 'aria-labelledby') || attr(tag, 'title') || textOf(inner);
    if (!named) report(`<${el}> without a name: ${tag.slice(0, 90)}`);
  }

  const labelled = new Set([...html.matchAll(/<label\b[^>]*\sfor="([^"]+)"/g)].map((m) => m[1]));
  const wrapped = new Set();
  for (const m of html.matchAll(/<label\b[^>]*>([\s\S]*?)<\/label>/g)) for (const f of m[1].matchAll(/<(input|select|textarea)\b[^>]*>/g)) wrapped.add(f[0]);
  for (const m of html.matchAll(/<(input|select|textarea)\b[^>]*>/g)) {
    const tag = m[0];
    const type = attr(tag, 'type');
    if (type === 'hidden' || type === 'submit' || type === 'button') continue;
    const id = attr(tag, 'id');
    const ok = (id && labelled.has(id)) || wrapped.has(tag) || attr(tag, 'aria-label') || has(tag, 'aria-labelledby') || attr(tag, 'title');
    if (!ok) report(`form field without a label: ${tag.slice(0, 90)}`);
  }

  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const dup = [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];
  if (dup.length) report(`duplicate id: ${dup.join(', ')}`);

  const levels = [...html.matchAll(/<h([1-6])\b/g)].map((m) => Number(m[1]));
  const h1 = levels.filter((l) => l === 1).length;
  if (h1 !== 1) report(`${h1} <h1> elements (expected 1)`);
  levels.forEach((l, i) => {
    if (i > 0 && l > levels[i - 1] + 1) report(`heading skips from h${levels[i - 1]} to h${l}`);
  });
}

if (problems.length) {
  console.error(`check:a11y found ${problems.length} problem(s) in ${pages} pages:\n${problems.join('\n')}`);
  process.exit(1);
}
console.log(`check:a11y OK: ${pages} pages, no missing alt text, names or labels, no duplicate ids, headings in order.`);
