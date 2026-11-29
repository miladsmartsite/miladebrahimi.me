import { getPublishedArticles, getTranslatedArticles } from './articles';

/**
 * Static paths for /fa/ideas/<id>/ and /ar/ideas/<id>/: one page per
 * published article that has a translation in `lang`. Older/newer move
 * between translated articles; "read next" may also list English ones.
 */
export async function translatedArticlePaths(lang: 'fa' | 'ar') {
  const items = await getTranslatedArticles(lang);
  const published = await getPublishedArticles();
  const translations = Object.fromEntries(items.map(({ article, translation }) => [article.id, translation]));
  return items.map(({ article, translation }, i) => ({
    params: { slug: article.id },
    props: {
      article,
      translation,
      translations,
      newer: items[i - 1]?.article ?? null,
      older: items[i + 1]?.article ?? null,
      others: published.filter((a) => a.id !== article.id),
    },
  }));
}
