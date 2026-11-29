import rss from '@astrojs/rss';
import { getTranslatedArticles } from './articles';
import { SITE, TOPICS } from './site';
import { IDEAS_COPY } from '../i18n/lists';
import { ARTICLE_UI } from '../i18n/articles';

/**
 * The Persian or Arabic article feed (/fa/rss.xml, /ar/rss.xml), roadmap 33:
 * every published article that has a translation in that language, newest
 * first, with the translated title, description, topic and tags.
 */
export async function translatedFeed(lang: 'fa' | 'ar', site: URL) {
  const items = await getTranslatedArticles(lang);
  const t = IDEAS_COPY[lang];
  return rss({
    title: `${ARTICLE_UI[lang].author} · ${t.title}`,
    description: t.description,
    site: new URL(`/${lang}/`, site).toString(),
    items: items.map(({ article, translation }) => {
      const topic = TOPICS.findIndex((x) => x.title === article.data.category);
      return {
        title: translation.data.title,
        description: translation.data.description,
        pubDate: article.data.publishDate,
        link: `/${lang}/ideas/${article.id}/`,
        categories: [topic >= 0 ? t.topics[topic].title : article.data.category, ...translation.data.tags],
        author: ARTICLE_UI[lang].author,
      };
    }),
    customData: `<language>${lang}</language>`,
  });
}

/** The feed for a language's pages. */
export const rssHref = (lang: 'en' | 'fa' | 'ar') => (lang === 'en' ? '/rss.xml' : `/${lang}/rss.xml`);
export const rssTitle = (lang: 'en' | 'fa' | 'ar') => (lang === 'en' ? `${SITE.name} · Ideas` : `${ARTICLE_UI[lang].author} · ${IDEAS_COPY[lang].title}`);
