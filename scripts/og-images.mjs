/**
 * Share images for every page (roadmap 30). Runs after `npm run build`
 * (`npm run og`, also a deploy step). For each built page whose og:image
 * points into /og/, it fills the /og-card/ template with the page's title,
 * section and language in headless Chrome and saves the 1200×630 PNG there.
 * Chrome (not an SVG renderer) shapes Persian and Arabic correctly.
 *
 * If Chrome isn't available, every card falls back to the default image,
 * so no page ever points at a missing file. The template page is removed
 * from dist/ at the end.
 */
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, normalize, relative, sep } from 'node:path';
import { tmpdir } from 'node:os';

const dist = join(import.meta.dirname, '..', 'dist');
const fallback = join(dist, 'images', 'og', 'default.png');
const SITE = 'https://miladebrahimi.me';

const NAME = { en: 'Milad Ebrahimi', fa: 'میلاد ابراهیمی', ar: 'ميلاد إبراهيمي' };
const TAGLINE = {
  en: 'Engineer your time · Coach yourself · Live in balance',
  fa: 'زمانت را مهندسی کن · خودت را کوچ کن · در تعادل زندگی کن',
  ar: 'هندِس وقتك · درّب نفسك · عِش في توازن',
};

function pages(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return name === 'og-card' ? [] : pages(p);
    return name === 'index.html' ? [p] : [];
  });
}

const decode = (s) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)));
const text = (html) => decode(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

/** What each card needs, read from the built page. */
function cardFor(file) {
  const html = readFileSync(file, 'utf8');
  const image = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
  if (!image || !image.startsWith(`${SITE}/og/`)) return null;
  const lang = html.match(/<html[^>]*lang="(en|fa|ar)"/)?.[1] ?? 'en';
  const raw = decode(html.match(/<meta property="og:title" content="([^"]*)"/)?.[1] ?? '');
  const name = NAME[lang];
  const title = raw.startsWith(`${name} · `) ? raw.slice(name.length + 3) : raw.endsWith(` · ${name}`) ? raw.slice(0, -(name.length + 3)) : raw;
  // The first small label in the page body: the hero kicker, or an article's "Ideas / Topic".
  const main = html.slice(html.indexOf('<main'));
  const kicker = text(main.match(/<p class="label[^"]*"[^>]*>([\s\S]*?)<\/p>/)?.[1] ?? '').slice(0, 70);
  return { out: join(dist, image.slice(SITE.length)), data: { lang, name, title, kicker, tagline: TAGLINE[lang] } };
}

const cards = pages(dist).map(cardFor).filter(Boolean);

function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium-browser',
    '/usr/bin/chromium',
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ];
  return candidates.find((p) => p && existsSync(p));
}

const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2', '.png': 'image/png', '.svg': 'image/svg+xml' };

async function render() {
  const chromePath = findChrome();
  if (!chromePath) throw new Error('Chrome not found');

  // A tiny static server over dist/, so the card loads the site's real CSS and fonts.
  const server = createServer((req, res) => {
    let path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
    if (path.endsWith(sep) || path.endsWith('/')) path = join(path, 'index.html');
    const file = join(dist, path);
    if (!file.startsWith(dist) || !existsSync(file)) {
      res.writeHead(404).end();
      return;
    }
    res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' }).end(readFileSync(file));
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${server.address().port}`;

  const port = 9200 + Math.floor(Math.random() * 500);
  const profile = join(tmpdir(), `og-chrome-${process.pid}`);
  const chrome = spawn(chromePath, ['--headless=new', `--remote-debugging-port=${port}`, '--no-first-run', '--no-sandbox', '--hide-scrollbars', `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' });
  try {
    let ws;
    for (let i = 0; i < 100 && !ws; i++) {
      try {
        const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
        ws = list.find((t) => t.type === 'page')?.webSocketDebuggerUrl;
      } catch {
        /* not up yet */
      }
      if (!ws) await new Promise((r) => setTimeout(r, 200));
    }
    if (!ws) throw new Error('Chrome did not start');
    const sock = new WebSocket(ws);
    await new Promise((r, j) => {
      sock.onopen = r;
      sock.onerror = j;
    });
    let id = 0;
    const pending = new Map();
    sock.onmessage = (m) => {
      const d = JSON.parse(m.data);
      if (d.id && pending.has(d.id)) {
        pending.get(d.id)(d);
        pending.delete(d.id);
      }
    };
    const send = (method, params = {}) =>
      new Promise((r) => {
        const i = ++id;
        pending.set(i, r);
        sock.send(JSON.stringify({ id: i, method, params }));
      });
    await send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });
    await send('Page.enable');
    await send('Page.navigate', { url: `${base}/og-card/` });
    await new Promise((r) => setTimeout(r, 1500));
    for (const card of cards) {
      const r = await send('Runtime.evaluate', { expression: `window.renderCard(${JSON.stringify(card.data)})`, awaitPromise: true, returnByValue: true });
      if (r.result?.exceptionDetails || r.result?.result?.value !== true) throw new Error(`card failed for ${card.out}`);
      const shot = await send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: 1200, height: 630, scale: 1 } });
      mkdirSync(dirname(card.out), { recursive: true });
      writeFileSync(card.out, Buffer.from(shot.result.data, 'base64'));
    }
    sock.close();
  } finally {
    chrome.kill();
    server.close();
    try {
      rmSync(profile, { recursive: true, force: true });
    } catch {
      /* Chrome may still hold files for a moment */
    }
  }
}

try {
  await render();
  console.log(`og: made ${cards.length} share images in dist/og/.`);
} catch (error) {
  // Never leave a page pointing at a missing image: use the default card.
  for (const card of cards) {
    mkdirSync(dirname(card.out), { recursive: true });
    copyFileSync(fallback, card.out);
  }
  console.warn(`og: could not render share images (${error.message}); used the default image for ${cards.length} pages.`);
} finally {
  rmSync(join(dist, 'og-card'), { recursive: true, force: true });
}

// Every og:image under /og/ must now exist.
const missing = cards.filter((c) => !existsSync(c.out)).map((c) => relative(dist, c.out));
if (missing.length) {
  console.error(`og: missing images:\n${missing.join('\n')}`);
  process.exit(1);
}
