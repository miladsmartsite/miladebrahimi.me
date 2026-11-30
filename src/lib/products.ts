/**
 * Products (roadmap 52): published products in display order, and their
 * Persian/Arabic translations (src/content/products-i18n/<lang>/<id>.md).
 */
import { getCollection, type CollectionEntry } from 'astro:content';

export type Product = CollectionEntry<'products'>;
export type ProductTranslation = CollectionEntry<'productTranslations'>;

export async function getProducts(): Promise<Product[]> {
  const all = await getCollection('products', ({ data }) => !data.draft);
  return all.sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title));
}

/** Products that have a translation in `lang`, with it. */
export async function getTranslatedProducts(lang: 'fa' | 'ar') {
  const products = await getProducts();
  const translations = await getCollection('productTranslations', ({ id }) => id.startsWith(`${lang}/`));
  const byId = new Map(translations.map((t) => [t.id.slice(lang.length + 1), t]));
  return products.flatMap((product) => {
    const translation = byId.get(product.id);
    return translation ? [{ product, translation }] : [];
  });
}
