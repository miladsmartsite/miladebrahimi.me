/**
 * The video archive (roadmap 25, 29): every video since the channel's
 * relaunch, kept in src/data/videos.json so each one keeps its page on this
 * site after it drops out of YouTube's feed (the feed lists only the newest
 * 15 uploads).
 *
 * New uploads get a page from the feed straight away (hourly build); `npm
 * run videos:archive` copies them into the archive, where the text, pillar
 * and related tool can be edited by hand. This file has no imports so the
 * archive script can load it with plain Node.
 */

export type Pillar = 'time-engineering' | 'self-coaching' | 'balance';

export type ArchivedVideo = {
  id: string;
  /** The page address, /videos/<slug>/. Fixed once archived. */
  slug: string;
  title: string;
  /** ISO date-time from the feed. */
  published: string;
  short: boolean;
  pillar: Pillar;
  /** The idea in the video's own words: the YouTube description without links, hashtags and "subscribe" lines. */
  text: string;
  /** Where the idea comes from in the book, e.g. "Self-Coaching Blueprint (Daily Balance, p. 91)". */
  source?: string;
  /** A page on this site to try the idea (an English path). */
  related?: string;
};

/** One <entry> of the channel feed, unfiltered. */
export type FeedEntry = { id: string; title: string; published: Date; short: boolean; description: string };

const decode = (s: string) =>
  s
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');

const pick = (xml: string, re: RegExp) => xml.match(re)?.[1] ?? '';

export function parseEntries(xml: string): FeedEntry[] {
  const out: FeedEntry[] = [];
  for (const [, entry] of xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)) {
    const id = pick(entry, /<yt:videoId>([^<]+)<\/yt:videoId>/);
    const title = decode(pick(entry, /<title>([^<]*)<\/title>/)).replace(/#\S+/gu, '').replace(/\s+/g, ' ').trim();
    const published = new Date(pick(entry, /<published>([^<]+)<\/published>/));
    const link = pick(entry, /<link rel="alternate" href="([^"]+)"/);
    if (!id || !title || Number.isNaN(published.getTime())) continue;
    out.push({ id, title, published, short: link.includes('/shorts/'), description: decode(pick(entry, /<media:description>([\s\S]*?)<\/media:description>/)) });
  }
  return out;
}

export function slugify(title: string): string {
  return title
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
    .replace(/-+$/, '');
}

// Lines of a description that belong to YouTube, not to the idea.
const NOT_THE_IDEA = [
  /miladebrahimi\.me/i,
  /^#/,
  /subscribe/i,
  /comment/i,
  /^save this/i,
  /^I'?m Milad Ebrahimi/i,
  /^one productivity idea a day/i,
];

/**
 * The idea itself and its book reference, from a YouTube description.
 * "From my book Self-Coaching Blueprint (X, p. 9)." becomes the source.
 */
export function extractText(description: string): { text: string; source?: string } {
  let source: string | undefined;
  const kept: string[] = [];
  for (const raw of description.replace(/\r\n/g, '\n').split('\n')) {
    const line = raw.trim();
    const from = line.match(/^From my book (.+?)\.?$/i);
    if (from) {
      source = from[1];
      continue;
    }
    if (line && NOT_THE_IDEA.some((re) => re.test(line))) continue;
    kept.push(line);
  }
  const text = kept
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  return { text, source };
}

/**
 * A first guess at a new video's pillar, from its title (a long video's text
 * mentions every pillar); the archive can correct it.
 */
export function guessPillar(title: string): Pillar {
  const s = title.toLowerCase();
  if (/wheel of life|balance wheel|eight areas|8 areas|balance/.test(s)) return 'balance';
  if (/important tasks|to-do|busy|productiv|time management|focus|schedule|procrastinat|morning/.test(s)) return 'time-engineering';
  return 'self-coaching';
}

/** A feed entry as an archive record (used for new uploads and by `npm run videos:archive`). */
export function toArchived(entry: FeedEntry): ArchivedVideo {
  const { text, source } = extractText(entry.description);
  return {
    id: entry.id,
    slug: slugify(entry.title),
    title: entry.title,
    published: entry.published.toISOString(),
    short: entry.short,
    pillar: guessPillar(entry.title),
    text,
    ...(source ? { source } : {}),
  };
}
