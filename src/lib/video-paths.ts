/**
 * getStaticPaths for /videos/<slug>/ (every video) and /fa/ and /ar/
 * (videos that have both translations, TRANSLATED_VIDEOS).
 */
import { getVideos } from './youtube';
import { TRANSLATED_VIDEOS, type Lang } from '../i18n/locales';

export async function videoPaths(lang: Lang) {
  const videos = await getVideos();
  return videos
    .filter((video) => lang === 'en' || TRANSLATED_VIDEOS.includes(video.slug))
    .map((video) => ({ params: { slug: video.slug }, props: { video, videos } }));
}
