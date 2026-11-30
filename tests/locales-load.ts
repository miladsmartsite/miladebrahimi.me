/**
 * Loads src/i18n/locales.ts for the tests. It uses Vite's import.meta.glob
 * (only available inside Astro's build), so it is bundled with esbuild and
 * import.meta.glob is replaced by a function that lists the same files from
 * disk: the test sees the real set of translated articles.
 */
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const i18n = fileURLToPath(new URL('../src/i18n/', import.meta.url));

(globalThis as Record<string, unknown>).__testGlob = (pattern: string) => {
  // Only one pattern is used: '../content/articles-i18n/*/*.md'.
  const base = join(i18n, '..', 'content', 'articles-i18n');
  const out: Record<string, true> = {};
  for (const lang of readdirSync(base)) for (const f of readdirSync(join(base, lang))) if (f.endsWith('.md')) out[`../content/articles-i18n/${lang}/${f}`] = true;
  if (!pattern.includes('articles-i18n')) throw new Error(`unexpected glob ${pattern}`);
  return out;
};

export async function loadLocales() {
  const result = await build({
    entryPoints: [join(i18n, 'locales.ts')],
    bundle: true,
    format: 'esm',
    platform: 'node',
    write: false,
    logLevel: 'silent',
    define: { 'import.meta.glob': 'globalThis.__testGlob' },
  });
  return import(`data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString('base64')}`);
}
