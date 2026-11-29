import { getCollection } from 'astro:content';
import { isPublishedAt } from './publication';

/**
 * Every public-facing article query goes through here, so pages, previews,
 * RSS and the sitemap can never disagree about what is published. Newest
 * first. `now` is injectable for tests; in a build it is the build time.
 */
export async function getPublishedArticles(now: Date = new Date()) {
  const articles = await getCollection('articles', ({ data }) => isPublishedAt(data, now));
  return articles.sort((a, b) => b.data.publishDate.valueOf() - a.data.publishDate.valueOf());
}

/**
 * The published articles that have a translation in `lang`, newest first,
 * each with its translation. A translation never appears before its English
 * article does: it rides on the same publication rule.
 */
export async function getTranslatedArticles(lang: 'fa' | 'ar', now: Date = new Date()) {
  const published = await getPublishedArticles(now);
  const translations = await getCollection('articleTranslations', ({ id }) => id.startsWith(`${lang}/`));
  const byId = new Map(translations.map((t) => [t.id.slice(lang.length + 1), t]));
  return published.flatMap((article) => {
    const translation = byId.get(article.id);
    return translation ? [{ article, translation }] : [];
  });
}

export type TranslatedArticle = Awaited<ReturnType<typeof getTranslatedArticles>>[number];
