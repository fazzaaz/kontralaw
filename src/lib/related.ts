import { getNews, getGuides, type News, type Guide } from './content';

// Relaterade artiklar: först de som anges i metadata, därefter samma rättsområde.
export async function relatedFor(entry: News | Guide, max = 4) {
  const all = [...(await getNews(entry.data.lang)), ...(await getGuides(entry.data.lang))].filter((e) => e.id !== entry.id || e.collection !== entry.collection);
  const explicit = all.filter((e) => entry.data.relatedArticles.includes(e.data.slug));
  const sameArea = all.filter((e) => !explicit.includes(e) && e.data.areas.some((a) => entry.data.areas.includes(a)));
  return [...explicit, ...sameArea].slice(0, max);
}
