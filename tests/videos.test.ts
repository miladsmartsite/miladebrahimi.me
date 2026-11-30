/**
 * The video archive and its translations (roadmap 25, 27, 29).
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { extractText, guessPillar, parseEntries, slugify, toArchived, type ArchivedVideo } from '../src/lib/video-archive.ts';
import { loadDictionaries } from './i18n-load.ts';

const root = join(import.meta.dirname, '..');
const archive: ArchivedVideo[] = JSON.parse(readFileSync(join(root, 'src/data/videos.json'), 'utf8'));
const dicts = await loadDictionaries();
const VIDEO_TEXT = dicts.VIDEO_TEXT as Record<'fa' | 'ar', Record<string, { title: string; text: string; source?: string }>>;
const VIDEO_PAGE = dicts.VIDEO_PAGE as Record<'en' | 'fa' | 'ar', { related: Record<string, string> }>;

test('slugify makes stable, plain addresses', () => {
  assert.equal(slugify("Why You Can't Change Your Life (3 Mental Barriers)"), 'why-you-cant-change-your-life-3-mental-barriers');
  assert.equal(slugify('Pain & Pleasure: Decide'), 'pain-and-pleasure-decide');
  assert.ok(slugify('x'.repeat(200)).length <= 80);
});

test('extractText keeps the idea and the book, drops links, hashtags and "subscribe" lines', () => {
  const { text, source } = extractText(
    [
      'Ask yourself two questions before bed.',
      '',
      '1. What score would I give myself today?',
      '2. How can I get a better score tomorrow?',
      '',
      "What's your score today? Tell me in the comments.",
      '',
      'From my book Self-Coaching Blueprint (Nightly Balance Guide, p. 94).',
      'Free Balance Wheel worksheet: miladebrahimi.me/go/w1d4',
      '',
      "One productivity idea a day from my books. Subscribe for tomorrow's idea.",
      '',
      '#selfreflection #nightroutine',
    ].join('\n'),
  );
  assert.equal(text, 'Ask yourself two questions before bed.\n\n1. What score would I give myself today?\n2. How can I get a better score tomorrow?');
  assert.equal(source, 'Self-Coaching Blueprint (Nightly Balance Guide, p. 94)');
});

test('guessPillar reads the title', () => {
  assert.equal(guessPillar('Wheel of Life: Rate Your Life in 8 Numbers'), 'balance');
  assert.equal(guessPillar('Busy But Not Productive? Pick Your 3 Most Important Tasks'), 'time-engineering');
  assert.equal(guessPillar('How to Change Your Life in 40 Days (A Self-Coaching System)'), 'self-coaching');
});

test('a feed entry becomes an archive record', () => {
  const xml = `<feed><entry><yt:videoId>abcDEF12345</yt:videoId><title>Don&#39;t Know What You Want? #goals</title>
    <link rel="alternate" href="https://www.youtube.com/shorts/abcDEF12345"/><published>2026-11-24T16:00:30+00:00</published>
    <media:description>Start with what you don&#39;t want.

From my book Self-Coaching Blueprint (Pain and Pleasure, p. 75-77).</media:description></entry></feed>`;
  const [entry] = parseEntries(xml);
  assert.deepEqual(toArchived(entry), {
    id: 'abcDEF12345',
    slug: 'dont-know-what-you-want',
    title: "Don't Know What You Want?",
    published: '2026-11-24T16:00:30.000Z',
    short: true,
    pillar: 'self-coaching',
    text: "Start with what you don't want.",
    source: 'Self-Coaching Blueprint (Pain and Pleasure, p. 75-77)',
  });
});

test('the archive: unique ids and slugs, valid pillars, newest first, a known related page', () => {
  assert.ok(archive.length > 0);
  assert.equal(new Set(archive.map((v) => v.id)).size, archive.length, 'duplicate id');
  assert.equal(new Set(archive.map((v) => v.slug)).size, archive.length, 'duplicate slug');
  for (const v of archive) {
    assert.match(v.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/, v.slug);
    assert.ok(['time-engineering', 'self-coaching', 'balance'].includes(v.pillar), `${v.slug}: pillar ${v.pillar}`);
    assert.ok(v.text.trim().length > 0, `${v.slug}: empty text`);
    assert.ok(!Number.isNaN(Date.parse(v.published)), `${v.slug}: date`);
    if (v.related) for (const lang of ['en', 'fa', 'ar'] as const) assert.ok(VIDEO_PAGE[lang].related[v.related], `${v.slug}: no ${lang} label for related ${v.related}`);
  }
  const dates = archive.map((v) => v.published);
  assert.deepEqual(dates, [...dates].sort().reverse(), 'archive is not newest first');
});

// The same shape in every language: as many paragraphs, list items and chapters.
const shape = (text: string) =>
  text
    .split(/\n\s*\n/)
    .map((block) => block.split('\n').map((l) => (/^[0-9۰-۹٠-٩]+:[0-9۰-۹٠-٩]{2}\s/.test(l) ? 'c' : /^[0-9۰-۹٠-٩]+\.\s/.test(l) ? 'i' : 'p')).join(''))
    .join('|');

test('every translation belongs to an archived video and matches its shape', () => {
  const bySlug = new Map(archive.map((v) => [v.slug, v]));
  for (const lang of ['fa', 'ar'] as const) {
    for (const [slug, t] of Object.entries(VIDEO_TEXT[lang])) {
      const v = bySlug.get(slug);
      assert.ok(v, `VIDEO_TEXT.${lang}: no archived video "${slug}"`);
      assert.equal(shape(t.text), shape(v.text), `VIDEO_TEXT.${lang}.${slug}: paragraphs, list items or chapters differ from the English`);
      assert.equal(Boolean(t.source), Boolean(v.source), `VIDEO_TEXT.${lang}.${slug}: source`);
    }
  }
});
