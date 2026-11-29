/**
 * Guards for the three-language site.
 *
 * 1. English copy is unchanged unless on purpose: every English string in
 *    src/i18n is compared with tests/fixtures/english-copy.json. After an
 *    intended change, run `npm run copy:snapshot` and commit the fixture.
 * 2. Translations are complete: every English string has a non-empty Persian
 *    and Arabic counterpart, every case study has both translations, and
 *    every translated article exists in both languages.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { loadDictionaries, leaves, trilingual } from './i18n-load.ts';

const root = join(import.meta.dirname, '..');
const fixture = join(root, 'tests', 'fixtures', 'english-copy.json');
const dicts = await loadDictionaries();
const tri = trilingual(dicts);

export function englishCopy(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [name, d] of Object.entries(tri)) for (const [path, text] of leaves(d.en)) out[`${name}.${path}`] = text;
  return out;
}

test('English copy matches the snapshot (run `npm run copy:snapshot` after an intended change)', () => {
  assert.ok(existsSync(fixture), 'tests/fixtures/english-copy.json is missing: run `npm run copy:snapshot`');
  const saved: Record<string, string> = JSON.parse(readFileSync(fixture, 'utf8'));
  const now = englishCopy();
  const changed = Object.keys({ ...saved, ...now }).filter((k) => saved[k] !== now[k]);
  assert.deepEqual(
    changed.map((k) => ({ key: k, before: saved[k], now: now[k] })),
    [],
    `English text changed in ${changed.length} place(s). If intended, run \`npm run copy:snapshot\` and commit tests/fixtures/english-copy.json.`,
  );
});

test('every English string has Persian and Arabic text', () => {
  const missing: string[] = [];
  for (const [name, d] of Object.entries(tri)) {
    const fa = new Map(leaves(d.fa));
    const ar = new Map(leaves(d.ar));
    for (const [path, text] of leaves(d.en)) {
      if (!text.trim()) continue;
      if (!fa.get(path)?.trim()) missing.push(`${name}.fa.${path}`);
      if (!ar.get(path)?.trim()) missing.push(`${name}.ar.${path}`);
    }
  }
  assert.deepEqual(missing, [], `Missing translations:\n${missing.join('\n')}`);
});

test('every published case study has a Persian and an Arabic translation', () => {
  const dir = join(root, 'src', 'content', 'projects');
  const ids = readdirSync(dir)
    .filter((f) => f.endsWith('.md') && f !== 'README.md')
    .filter((f) => !/^draft:\s*true/m.test(readFileSync(join(dir, f), 'utf8')))
    .map((f) => f.replace(/\.md$/, ''));
  const projects = dicts.PROJECTS_I18N as Record<'fa' | 'ar', Record<string, { summary?: string }>>;
  const missing = ids.flatMap((id) => (['fa', 'ar'] as const).filter((l) => !projects[l][id]?.summary?.trim()).map((l) => `${l}/${id}`));
  assert.deepEqual(missing, [], `Case studies without a translation: ${missing.join(', ')}`);
});

test('every translated article exists in both Persian and Arabic, for a real English article', () => {
  const base = join(root, 'src', 'content', 'articles-i18n');
  const list = (l: string) => (existsSync(join(base, l)) ? readdirSync(join(base, l)).filter((f) => f.endsWith('.md')) : []);
  const fa = list('fa');
  const ar = list('ar');
  const english = new Set(readdirSync(join(root, 'src', 'content', 'articles')));
  assert.deepEqual(fa.filter((f) => !ar.includes(f)), [], 'Persian translations without an Arabic one');
  assert.deepEqual(ar.filter((f) => !fa.includes(f)), [], 'Arabic translations without a Persian one');
  assert.deepEqual(fa.filter((f) => !english.has(f)), [], 'Translations without an English article of the same name');
});
