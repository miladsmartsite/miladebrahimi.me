/**
 * Videos from the YouTube channel: the archive (src/data/videos.json, see
 * video-archive.ts) plus the channel's public feed, read at build time. With the hourly scheduled build (see
 * .github/workflows/main.yml) /videos and the homepage stay current with no
 * manual step.
 *
 * Only fields that change when a video is published are used (id, title,
 * date, description, Short or not). View counts are deliberately ignored:
 * they change every hour, and would make every scheduled build "different"
 * and redeploy the site for nothing.
 *
 * If the feed can't be read: in CI the build fails, so a network hiccup
 * never deploys an empty videos page over a good one (the next hourly run
 * retries); locally it warns and renders the archived videos only.
 */
import { YOUTUBE } from './site';
import archived from '../data/videos.json';
import { parseEntries, toArchived, type ArchivedVideo, type Pillar } from './video-archive';

export type Video = {
  id: string;
  /** This site's page for the video: /videos/<slug>/ (roadmap 25). */
  slug: string;
  title: string;
  /** A one-line summary (the start of the text), for cards and structured data. */
  description: string;
  /** The idea in full, from the archive or the YouTube description. */
  text: string;
  source?: string;
  related?: string;
  pillar: Pillar;
  published: Date;
  short: boolean;
  url: string;
  thumbnail: string;
};

const FEED = `https://www.youtube.com/feeds/videos.xml?channel_id=${YOUTUBE.channelId}`;

function toVideo(v: ArchivedVideo): Video {
  const firstParagraph = v.text.split(/\n\s*\n/)[0].replace(/\s+/g, ' ').trim();
  return {
    ...v,
    description: firstParagraph.length > 180 ? `${firstParagraph.slice(0, 177).replace(/\s+\S*$/, '')}…` : firstParagraph,
    published: new Date(v.published),
    url: v.short ? `https://www.youtube.com/shorts/${v.id}` : `https://www.youtube.com/watch?v=${v.id}`,
    thumbnail: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`,
  };
}

/**
 * The archive (src/data/videos.json) plus any upload in the feed that isn't
 * archived yet. An archived record wins: its slug, text and pillar are fixed.
 */
export function mergeVideos(archive: ArchivedVideo[], feedXml: string): { videos: Video[]; unarchived: ArchivedVideo[] } {
  const since = new Date(`${YOUTUBE.since}T00:00:00Z`);
  const hidden = new Set<string>(YOUTUBE.hidden);
  const known = new Set(archive.map((v) => v.id));
  const slugs = new Set(archive.map((v) => v.slug));
  const unarchived: ArchivedVideo[] = [];
  for (const entry of parseEntries(feedXml)) {
    if (known.has(entry.id) || hidden.has(entry.id) || entry.published < since) continue;
    const record = toArchived(entry);
    if (slugs.has(record.slug)) record.slug = `${record.slug}-${entry.id.toLowerCase().replace(/[^a-z0-9]/g, '')}`;
    slugs.add(record.slug);
    unarchived.push(record);
  }
  const videos = [...archive.filter((v) => !hidden.has(v.id)), ...unarchived].map(toVideo).sort((a, b) => b.published.valueOf() - a.published.valueOf());
  return { videos, unarchived };
}

let cached: Promise<Video[]> | undefined;

async function load(): Promise<Video[]> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(FEED, { headers: { 'user-agent': 'miladebrahimi.me build' } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const xml = await res.text();
      if (!xml.includes('<feed')) throw new Error('response is not a feed');
      const { videos, unarchived } = mergeVideos(archived as ArchivedVideo[], xml);
      if (unarchived.length && process.env.GITHUB_ACTIONS) {
        const list = unarchived.map((v) => `/videos/${v.slug}/`).join(', ');
        console.log(`::warning title=Videos not archived yet::${unarchived.length} new upload(s) have pages only while they are in YouTube's feed (${list}). Run npm run videos:archive and commit.`);
      }
      return videos;
    } catch (error) {
      lastError = error;
      await new Promise((r) => setTimeout(r, attempt * 1500));
    }
  }
  const message = `Could not read the YouTube feed (${String(lastError)}).`;
  if (process.env.CI) throw new Error(`${message} Failing the build so the videos pages are never deployed without the newest uploads.`);
  console.warn(`[youtube] ${message} Rendering the archived videos only.`);
  return mergeVideos(archived as ArchivedVideo[], '').videos;
}

/** Every video since the relaunch (archive + feed), newest first. Fetched once per build. */
export function getVideos(): Promise<Video[]> {
  cached ??= load();
  return cached;
}
