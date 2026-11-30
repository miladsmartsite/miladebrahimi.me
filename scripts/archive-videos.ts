/**
 * `npm run videos:archive`: copies new uploads from the YouTube feed into
 * src/data/videos.json (roadmap 25), so their pages stay on the site after
 * they drop out of the feed (it lists only the newest 15). Existing records
 * are never changed: edit them by hand (text, pillar, related tool). Run it
 * at least every two weeks and commit the result; the deploy log warns
 * when uploads are waiting to be archived.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseEntries, toArchived, type ArchivedVideo } from '../src/lib/video-archive.ts';

const root = join(import.meta.dirname, '..');
const archivePath = join(root, 'src', 'data', 'videos.json');

// The channel settings live in site.ts (YOUTUBE); read the three this needs.
const site = readFileSync(join(root, 'src', 'lib', 'site.ts'), 'utf8');
const youtube = site.slice(site.indexOf('export const YOUTUBE'));
const channelId = youtube.match(/channelId: '([^']+)'/)?.[1];
const since = new Date(`${youtube.match(/since: '([^']+)'/)?.[1]}T00:00:00Z`);
const hidden = new Set([...(youtube.match(/hidden: \[([^\]]*)\]/)?.[1] ?? '').matchAll(/'([^']+)'/g)].map((m) => m[1]));
if (!channelId || Number.isNaN(since.getTime())) throw new Error('Could not read YOUTUBE.channelId and YOUTUBE.since from src/lib/site.ts');

const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`, { headers: { 'user-agent': 'miladebrahimi.me build' } });
if (!res.ok) throw new Error(`YouTube feed answered HTTP ${res.status}`);
const entries = parseEntries(await res.text()).filter((e) => !hidden.has(e.id) && e.published >= since);

const archive: ArchivedVideo[] = JSON.parse(readFileSync(archivePath, 'utf8'));
const known = new Set(archive.map((v) => v.id));
const slugs = new Set(archive.map((v) => v.slug));
const added: ArchivedVideo[] = [];
for (const entry of entries) {
  if (known.has(entry.id)) continue;
  const record = toArchived(entry);
  if (slugs.has(record.slug)) record.slug = `${record.slug}-${entry.id.toLowerCase().replace(/[^a-z0-9]/g, '')}`;
  slugs.add(record.slug);
  added.push(record);
}

if (!added.length) {
  console.log(`videos:archive: nothing new (${archive.length} videos archived, ${entries.length} in the feed).`);
} else {
  const next = [...archive, ...added].sort((a, b) => b.published.localeCompare(a.published));
  writeFileSync(archivePath, `${JSON.stringify(next, null, 2)}\n`);
  for (const v of added) console.log(`added ${v.published.slice(0, 10)} ${v.short ? 'Short' : 'Video'} [${v.pillar}] /videos/${v.slug}/`);
  console.log(`videos:archive: ${added.length} added. Check their pillar and text in src/data/videos.json, add Persian and Arabic in src/i18n/videos.ts, then commit.`);
}
