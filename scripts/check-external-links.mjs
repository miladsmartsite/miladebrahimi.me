/**
 * Every external link in the built site still works (`npm run
 * check:external`; the weekly "External links" workflow runs it).
 *
 * A link fails when it answers 404/410, a server error, or nothing at all
 * (after retries). Sites that refuse automated checks (401, 403, 429, or
 * LinkedIn's 999) are listed as "could not verify", not as failures. The
 * same address is checked once, however many pages use it.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const dist = join(import.meta.dirname, '..', 'dist');
const files = (dir) =>
  readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? (n === 'pagefind' ? [] : files(p)) : n.endsWith('.html') ? [p] : [];
  });

// Links built from a page's own address (share buttons) and placeholders.
const SKIP = [/^https:\/\/www\.linkedin\.com\/sharing\//, /^https:\/\/miladebrahimi\.me\//, /^https:\/\/i\.ytimg\.com\//];
const BLOCKED = new Set([401, 403, 429, 999]);

const where = new Map();
for (const file of files(dist)) {
  const page = '/' + relative(dist, file).split(sep).join('/').replace(/index\.html$/, '');
  for (const m of readFileSync(file, 'utf8').matchAll(/\shref="(https?:\/\/[^"]+)"/g)) {
    const url = m[1].replace(/&amp;/g, '&');
    if (SKIP.some((re) => re.test(url))) continue;
    if (!where.has(url)) where.set(url, new Set());
    where.get(url).add(page);
  }
}

async function check(url) {
  let last = 'no answer';
  for (let attempt = 1; attempt <= 3; attempt++) {
    for (const method of ['HEAD', 'GET']) {
      try {
        const res = await fetch(url, { method, redirect: 'follow', headers: { 'user-agent': 'Mozilla/5.0 (link check)' }, signal: AbortSignal.timeout(20000) });
        if (method === 'HEAD' && (res.status === 405 || res.status === 404 || res.status >= 500)) continue; // some servers only answer GET
        return res.status;
      } catch (error) {
        last = error.message;
      }
    }
    await new Promise((r) => setTimeout(r, attempt * 2000));
  }
  return `unreachable (${last})`;
}

const urls = [...where.keys()];
const results = [];
for (let i = 0; i < urls.length; i += 6) {
  results.push(...(await Promise.all(urls.slice(i, i + 6).map(async (url) => ({ url, status: await check(url) })))));
}

const failed = results.filter((r) => typeof r.status !== 'number' || (!BLOCKED.has(r.status) && (r.status === 404 || r.status === 410 || r.status >= 500)));
const unverified = results.filter((r) => BLOCKED.has(r.status));
for (const r of unverified) console.log(`could not verify (${r.status}, the site refuses automated checks): ${r.url}`);
for (const r of failed) {
  const msg = `${r.url} answered ${r.status}; used on ${[...where.get(r.url)].slice(0, 5).join(', ')}`;
  console.log(process.env.GITHUB_ACTIONS ? `::error title=Broken external link::${msg}` : `BROKEN: ${msg}`);
}
console.log(`check:external: ${results.length} external addresses, ${failed.length} broken, ${unverified.length} could not be verified.`);
if (failed.length) process.exit(1);
