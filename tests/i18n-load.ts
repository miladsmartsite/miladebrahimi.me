/**
 * Loads every copy dictionary in src/i18n for the tests. The dictionaries
 * import site.ts without a file extension (the Astro/Vite way), which plain
 * Node can't resolve, so they are bundled with esbuild (already installed
 * with Astro) and imported from memory. Only plain data is read.
 */
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const MODULES = ['ui', 'home', 'resume', 'about', 'coaching', 'books', 'small-pages', 'wheel', 'lists', 'work', 'articles', 'worksheet', 'planner', 'tools', 'diagrams', 'videos', 'reference', 'products'];

export async function loadDictionaries(): Promise<Record<string, unknown>> {
  const entry = MODULES.map((m) => `export * from './${m}.ts';`).join('\n');
  const result = await build({
    stdin: { contents: entry, resolveDir: fileURLToPath(new URL('../src/i18n/', import.meta.url)), loader: 'ts' },
    bundle: true,
    format: 'esm',
    platform: 'node',
    write: false,
    logLevel: 'silent',
  });
  const code = result.outputFiles[0].text;
  return import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`);
}

/** Every leaf of a value as [path, text]: strings as-is, functions called with sample arguments. */
export function leaves(value: unknown, path = ''): [string, string][] {
  if (typeof value === 'string') return [[path, value]];
  if (typeof value === 'number' || typeof value === 'boolean') return [[path, String(value)]];
  if (typeof value === 'function') return [[`${path}()`, String((value as (...a: unknown[]) => unknown)('X', 7))]];
  if (Array.isArray(value)) return value.flatMap((v, i) => leaves(v, `${path}[${i}]`));
  if (value && typeof value === 'object') return Object.entries(value).flatMap(([k, v]) => leaves(v, path ? `${path}.${k}` : k));
  return [];
}

/** The dictionaries that have an `en`, `fa` and `ar` entry, by export name. */
export function trilingual(dicts: Record<string, unknown>): Record<string, { en: unknown; fa: unknown; ar: unknown }> {
  const out: Record<string, { en: unknown; fa: unknown; ar: unknown }> = {};
  for (const [name, value] of Object.entries(dicts)) {
    if (value && typeof value === 'object' && 'en' in value && 'fa' in value && 'ar' in value) out[name] = value as { en: unknown; fa: unknown; ar: unknown };
  }
  return out;
}
