/**
 * After every upload (a deploy step, so also on the hourly scheduled runs):
 * checks the live host.
 *
 * 1. The other platforms that share public_html still answer the way they
 *    did when this check was written. On 24 Nov 2026 a deploy method wiped
 *    them; if that ever happens again, this step fails and GitHub emails
 *    the owner. If a platform changes on purpose, update PLATFORMS below.
 * 2. This site's key pages answer 200 in all three languages.
 *
 * Each address gets a few tries before it counts as failed, so a passing
 * network blip doesn't raise an alarm. Run locally with `npm run check:live`.
 */
const SITE = 'https://miladebrahimi.me';

// Status each other platform answered with (checked 29-30 Nov 2026).
const PLATFORMS = {
  '/coach/': 200,
  '/dota2/': 200,
  '/me.english/': 200,
  '/me.studio/': 200,
  '/start/': 200,
  '/go/': 302,
  '/tathmeer/': 302,
};

const PAGES = ['/', '/fa/', '/ar/', '/balance-wheel/', '/fa/balance-wheel/', '/ideas/', '/fa/ideas/', '/ar/ideas/', '/sitemap-index.xml'];

async function status(path) {
  let last = 'no answer';
  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const res = await fetch(SITE + path, { redirect: 'manual', headers: { 'user-agent': 'Mozilla/5.0 (site health check)' }, signal: AbortSignal.timeout(15000) });
      return res.status;
    } catch (error) {
      last = error.message;
      await new Promise((r) => setTimeout(r, attempt * 3000));
    }
  }
  return `unreachable (${last})`;
}

const problems = [];
for (const [path, expected] of Object.entries(PLATFORMS)) {
  const got = await status(path);
  const line = `${path.padEnd(14)} expected ${expected}, got ${got}`;
  console.log(line);
  if (got !== expected) problems.push(`Other platform changed: ${line}`);
}
for (const path of PAGES) {
  const got = await status(path);
  console.log(`${path.padEnd(22)} ${got}`);
  if (got !== 200) problems.push(`Site page not OK: ${path} answered ${got}`);
}

if (problems.length) {
  for (const p of problems) console.log(process.env.GITHUB_ACTIONS ? `::error title=Live check::${p}` : `PROBLEM: ${p}`);
  process.exit(1);
}
console.log('live check OK: the other platforms and the site answer as expected.');
