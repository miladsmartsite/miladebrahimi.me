/**
 * Loads src/i18n/locales.ts for the tests. It uses Vite's import.meta.glob
 * (only available inside Astro's build), so it is bundled with esbuild and
 * import.meta.glob is replaced by a function that lists the same files from
 * disk: the test sees the real set of translated articles.
 */
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const i18n = fileURLToPath(new URL('../src/i18n/', import.meta.url));

(globalThis as Record<string, unknown>).__testGlob = (pattern: string) => {
  // Patterns used: '../content/articles-i18n/*/*.md', '../content/products-i18n/*/*.md'.
  const dir = pattern.match(/^\.\.\/content\/([a-z0-9-]+)\/\*\/\*\.md$/)?.[1];
  if (!dir) throw new Error(`unexpected glob ${pattern}`);
  const base = join(i18n, '..', 'content', dir);
  const out: Record<string, true> = {};
  if (!existsSync(base)) return out;
  for (const lang of readdirSync(base)) for (const f of readdirSync(join(base, lang))) if (f.endsWith('.md')) out[`../content/${dir}/${lang}/${f}`] = true;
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
