/**
 * Roadmap 40. Runs after the build (`npm run check:links`, also a deploy
 * step): every internal link, image, script and stylesheet in every built
 * page must point to a file in dist/, and every in-page #anchor must exist
 * on its page. Addresses served by the host's other platforms (/start/,
 * /coach/, …) are not part of this build and are skipped. Exits with an
 * error listing each broken reference and where it is.
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const dist = join(import.meta.dirname, '..', 'dist');
// Served by other platforms on the same host (never built here).
const ELSEWHERE = ['/start/', '/coach/', '/dota2/', '/me.english/', '/me.studio/', '/go/', '/tathmeer/', '/Tathmeer/'];

function files(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? files(p) : p.endsWith('.html') ? [p] : [];
  });
}

const ids = new Map();
const idsOf = (file) => {
  if (!ids.has(file)) ids.set(file, new Set([...readFileSync(file, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  return ids.get(file);
};

/** The file a site path resolves to, or null. */
function resolve(path) {
  const clean = decodeURIComponent(path);
  const direct = join(dist, clean);
  if (clean.endsWith('/')) return existsSync(join(direct, 'index.html')) ? join(direct, 'index.html') : null;
  if (existsSync(direct) && statSync(direct).isFile()) return direct;
  if (existsSync(join(direct, 'index.html'))) return join(direct, 'index.html');
  return null;
}

const problems = [];
let checked = 0;
for (const file of files(dist)) {
  const html = readFileSync(file, 'utf8');
  const page = '/' + relative(dist, file).split(sep).join('/').replace(/index\.html$/, '');
  for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const ref = m[1].replace(/&amp;/g, '&');
    if (/^(https?:|mailto:|tel:|data:|javascript:|\/\/)/.test(ref)) continue;
    checked++;
    const [pathPart, hash] = ref.split('#');
    const path = pathPart.split('?')[0];
    if (!path) {
      // Same-page anchor.
      if (hash && !idsOf(file).has(decodeURIComponent(hash))) problems.push(`${page}: #${hash} (no such anchor on the page)`);
      continue;
    }
    if (!path.startsWith('/')) {
      problems.push(`${page}: ${ref} (relative link; use a path from the site root)`);
      continue;
    }
    if (ELSEWHERE.some((p) => path.startsWith(p) || `${path}/` === p)) continue;
    const target = resolve(path);
    if (!target) {
      problems.push(`${page}: ${ref}`);
      continue;
    }
    if (hash && target.endsWith('.html') && !idsOf(target).has(decodeURIComponent(hash))) problems.push(`${page}: ${ref} (no #${hash} on that page)`);
  }
}

if (problems.length) {
  console.error(`check:links found ${problems.length} broken reference(s):\n${problems.join('\n')}`);
  process.exit(1);
}
console.log(`check:links OK: ${checked} internal references, all resolve.`);
