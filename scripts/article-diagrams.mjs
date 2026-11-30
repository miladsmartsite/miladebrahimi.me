/**
 * `npm run diagrams`: redraws the article figures. Builds the site once with
 * BUILD_DIAGRAMS=1 (which adds the hidden generator pages), photographs each
 * 1920px-wide figure in headless Chrome, then rebuilds the site normally.
 * The images are committed, not made during deploys.
 *
 *   forty-days  the Persian and Arabic diagrams of "How to Change Your Life in
 *               40 Days" (roadmap 17; /diagram-card/<lang>/, text in
 *               src/i18n/diagrams.ts) → images/articles/forty-days/<lang>/
 *   figures     the figures of the four business articles, in all three
 *               languages (/figure-card/<lang>/, text in src/i18n/figures.ts)
 *               → images/articles/<article>/[<lang>/]<name>.webp
 *
 * `npm run diagrams` makes both; `npm run diagrams -- figures` (or
 * `forty-days`) only one set.
 */
import { spawnSync, spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, normalize } from 'node:path';
import { tmpdir } from 'node:os';

const root = join(import.meta.dirname, '..');
const dist = join(root, 'dist');
const articles = join(root, 'public', 'images', 'articles');
const FORTY = ['barriers', 'balance-wheel', 'values', 'pain-pleasure', 'goal-bowl', 'forty-days', 'morning', 'night-score'];
// Figure id on /figure-card/ → [article folder, file name]. English goes in the folder itself.
const FIGURES = {
  'ai-order': ['ai-wont-fix-broken-processes', 'right-order'],
  'ai-contrast': ['ai-wont-fix-broken-processes', 'automate-or-redesign'],
  'ops-layers': ['operations-problem-is-a-systems-problem', 'five-layers'],
  'ops-test': ['operations-problem-is-a-systems-problem', 'practical-test'],
  'prod-cycle': ['productivity-is-designing-better-work', 'productivity-system'],
  'prod-system': ['productivity-is-designing-better-work', 'practical-system'],
  'mkt-chain': ['marketing-fails-after-attention', 'five-steps'],
  'mkt-rules': ['marketing-fails-after-attention', 'rules-and-statuses'],
};
const only = process.argv[2];
const JOBS = [
  ...(only && only !== 'forty-days' ? [] : ['fa', 'ar'].map((lang) => ({ page: `/diagram-card/${lang}/`, shots: FORTY.map((id) => ({ id, file: join(articles, 'forty-days', lang, `${id}.webp`) })) }))),
  ...(only && only !== 'figures'
    ? []
    : ['en', 'fa', 'ar'].map((lang) => ({
        page: `/figure-card/${lang}/`,
        shots: Object.entries(FIGURES).map(([id, [folder, name]]) => ({ id, file: join(articles, folder, ...(lang === 'en' ? [] : [lang]), `${name}.webp`) })),
      }))),
];

const build = (extra) => {
  const r = spawnSync('npx astro build', { cwd: root, shell: true, stdio: 'inherit', env: { ...process.env, ...extra } });
  if (r.status !== 0) process.exit(r.status ?? 1);
};

build({ BUILD_DIAGRAMS: '1' });

const chromePath = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find((p) => p && existsSync(p));
if (!chromePath) throw new Error('Chrome not found (set CHROME_PATH)');

const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2' };
const server = createServer((req, res) => {
  let path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (path.endsWith('/') || path.endsWith('\\')) path = join(path, 'index.html');
  const file = join(dist, path);
  if (!file.startsWith(dist) || !existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' }).end(readFileSync(file));
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;

const port = 9600 + Math.floor(Math.random() * 300);
const profile = join(tmpdir(), `diagram-chrome-${process.pid}`);
const chrome = spawn(chromePath, ['--headless=new', `--remote-debugging-port=${port}`, '--no-first-run', '--hide-scrollbars', `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' });
try {
  let ws;
  for (let i = 0; i < 100 && !ws; i++) {
    try {
      ws = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === 'page')?.webSocketDebuggerUrl;
    } catch {
      /* not up yet */
    }
    if (!ws) await new Promise((r) => setTimeout(r, 200));
  }
  const sock = new WebSocket(ws);
  await new Promise((r) => (sock.onopen = r));
  let id = 0;
  const pending = new Map();
  sock.onmessage = (m) => {
    const d = JSON.parse(m.data);
    if (d.id && pending.has(d.id)) {
      pending.get(d.id)(d);
      pending.delete(d.id);
    }
  };
  const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); sock.send(JSON.stringify({ id: i, method, params })); });
  await send('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1200, deviceScaleFactor: 1, mobile: false });
  for (const job of JOBS) {
    await send('Page.navigate', { url: `${base}${job.page}` });
    await new Promise((r) => setTimeout(r, 2500));
    await send('Runtime.evaluate', { expression: 'document.fonts.ready', awaitPromise: true });
    for (const { id, file } of job.shots) {
      const rect = (await send('Runtime.evaluate', { returnByValue: true, expression: `(() => { const r = document.getElementById('${id}').getBoundingClientRect(); return { x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height }; })()` })).result.result.value;
      const shot = await send('Page.captureScreenshot', { format: 'webp', quality: 90, captureBeyondViewport: true, clip: { x: rect.x, y: rect.y, width: rect.w, height: Math.round(rect.h), scale: 1 } });
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, Buffer.from(shot.result.data, 'base64'));
      console.log(`diagrams: ${file.slice(articles.length + 1)} (${rect.w}×${Math.round(rect.h)})`);
    }
  }
  sock.close();
} finally {
  chrome.kill();
  server.close();
  try {
    rmSync(profile, { recursive: true, force: true });
  } catch {
    /* ignore */
  }
}

// Leave dist/ as a normal build (without the generator pages).
build({ BUILD_DIAGRAMS: '' });
