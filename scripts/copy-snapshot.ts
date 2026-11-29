/**
 * Writes tests/fixtures/english-copy.json: every English string in src/i18n.
 * Run after an intended change to English text (`npm run copy:snapshot`),
 * then commit the fixture with the change.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadDictionaries, leaves, trilingual } from '../tests/i18n-load.ts';

const dicts = await loadDictionaries();
const out: Record<string, string> = {};
for (const [name, d] of Object.entries(trilingual(dicts))) for (const [path, text] of leaves(d.en)) out[`${name}.${path}`] = text;
const dir = join(import.meta.dirname, '..', 'tests', 'fixtures');
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, 'english-copy.json'), `${JSON.stringify(out, null, 2)}\n`);
console.log(`Saved ${Object.keys(out).length} English strings to tests/fixtures/english-copy.json`);
