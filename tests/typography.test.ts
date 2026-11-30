/**
 * Persian and Arabic typography, checked in every translated string
 * (src/i18n dictionaries, video texts included) and every translated article:
 *   - Persian uses ی and ک (not Arabic ي and ك); Arabic uses ي and ك and
 *     none of the Persian-only letters (ی ک گ پ چ ژ)
 *   - Persian/Arabic punctuation (، ؛ ؟) instead of Latin , ; ? between
 *     Persian/Arabic words
 *   - no Latin digits inside Persian/Arabic text (Latin names, URLs, code
 *     and numbers next to Latin words are left alone)
 *   - Persian «می»/«نمی» prefixes joined with a zero-width non-joiner, not a
 *     space (می‌شود, not می شود)
 *   - no double spaces
 *   - "Self‑Coaching" with a non-breaking hyphen (U+2011), so the book title
 *     never breaks across lines in right-to-left text (roadmap 48)
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { loadDictionaries, leaves, trilingual } from './i18n-load.ts';

const root = join(import.meta.dirname, '..');
const dicts = await loadDictionaries();

type Text = { where: string; text: string };
function texts(lang: 'fa' | 'ar'): Text[] {
  const out: Text[] = [];
  for (const [name, d] of Object.entries(trilingual(dicts))) for (const [path, text] of leaves(d[lang])) out.push({ where: `${name}.${lang}.${path}`, text });
  const projects = (dicts.PROJECTS_I18N as Record<string, unknown>)[lang];
  for (const [path, text] of leaves(projects)) out.push({ where: `PROJECTS_I18N.${lang}.${path}`, text });
  const diagrams = (dicts.DIAGRAMS as Record<string, unknown> | undefined)?.[lang];
  if (diagrams) for (const [path, text] of leaves(diagrams)) out.push({ where: `DIAGRAMS.${lang}.${path}`, text });
  for (const [path, text] of leaves((dicts.VIDEO_TEXT as Record<string, unknown>)[lang])) out.push({ where: `VIDEO_TEXT.${lang}.${path}`, text });
  for (const collection of ['articles-i18n', 'products-i18n']) {
    const dir = join(root, 'src/content', collection, lang);
    if (!existsSync(dir)) continue;
    for (const f of readdirSync(dir).filter((x) => x.endsWith('.md'))) {
      readFileSync(join(dir, f), 'utf8')
        .split('\n')
        .forEach((line, i) => out.push({ where: `${collection}/${lang}/${f}:${i + 1}`, text: line }));
    }
  }
  return out;
}

// Latin runs (names, URLs, markdown links/images) are not Persian/Arabic text.
const strip = (s: string) =>
  s
    .replace(/!?\[[^\]]*\]\([^)]*\)/g, (m) => m.replace(/\([^)]*\)$/, '')) // keep link text, drop the URL
    .replace(/https?:\/\/\S+|[\w.-]+\.(me|com|org|html|xml)\b\S*/g, ' ')
    .replace(/\{[a-z]+\}/g, ' ')
    .replace(/[A-Za-z][A-Za-z0-9&.'’‑-]*(\s+[A-Za-z0-9][A-Za-z0-9&.'’‑-]*)*/g, ' LATIN ');

const ARABIC_SCRIPT = '[\\u0600-\\u06FF]';
const rules: Record<'fa' | 'ar', { name: string; re: RegExp; raw?: boolean }[]> = {
  fa: [
    { name: 'Arabic ي or ك in Persian (use ی ک)', re: /[يك]/ },
    { name: 'Latin comma, semicolon or question mark (use ، ؛ ؟)', re: new RegExp(`${ARABIC_SCRIPT}\\s*[,;?]|[,;?]\\s*${ARABIC_SCRIPT}`) },
    { name: 'Latin digits in Persian text (use ۰–۹)', re: new RegExp(`${ARABIC_SCRIPT}[^\\S\\n]*[0-9]|[0-9][^\\S\\n]*${ARABIC_SCRIPT}`) },
    { name: 'می/نمی with a space instead of a zero-width non-joiner', re: /(^|[\s«(])ن?می (?=[؀-ۿ])/ },
    { name: 'Self-Coaching with a plain hyphen (use the non-breaking ‑, U+2011)', re: /Self-Coaching/, raw: true },
    { name: 'double space', re: /\S {2,}\S/, raw: true },
  ],
  ar: [
    { name: 'Persian letters in Arabic (ی ک گ پ چ ژ)', re: /[یکگپچژ]/ },
    { name: 'Latin comma, semicolon or question mark (use ، ؛ ؟)', re: new RegExp(`${ARABIC_SCRIPT}\\s*[,;?]|[,;?]\\s*${ARABIC_SCRIPT}`) },
    { name: 'Latin digits in Arabic text (use ٠–٩)', re: new RegExp(`${ARABIC_SCRIPT}[^\\S\\n]*[0-9]|[0-9][^\\S\\n]*${ARABIC_SCRIPT}`) },
    { name: 'Self-Coaching with a plain hyphen (use the non-breaking ‑, U+2011)', re: /Self-Coaching/, raw: true },
    { name: 'double space', re: /\S {2,}\S/, raw: true },
  ],
};

for (const lang of ['fa', 'ar'] as const) {
  test(`${lang === 'fa' ? 'Persian' : 'Arabic'} typography`, () => {
    const problems: string[] = [];
    for (const { where, text } of texts(lang)) {
      if (/^\s*(---|title:|description:|quote:|tags:)?\s*$/.test(text) && !/[؀-ۿ]/.test(text)) continue;
      const t = strip(text);
      for (const rule of rules[lang]) if (rule.re.test(rule.raw ? text : t)) problems.push(`${where}: ${rule.name}: «${text.trim().slice(0, 80)}»`);
    }
    assert.deepEqual(problems, [], `\n${problems.join('\n')}`);
  });
}
