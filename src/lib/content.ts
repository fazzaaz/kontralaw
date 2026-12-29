import { getCollection, type CollectionEntry } from 'astro:content';
import { PREVIEW } from '../data/site';
import { href, type Lang } from '../i18n';

export type News = CollectionEntry<'nyheter'>;
export type Guide = CollectionEntry<'kunskap'>;

// Produktion: endast status "publicerad" med publiceringsdatum som har passerat.
// Förhandsvisning (PUBLIC_PREVIEW=1): allt visas, märkt med status, och sidorna får noindex.
export function isPublic(e: News | Guide): boolean {
  if (e.data.example) return false;
  return e.data.status === 'publicerad' && !!e.data.published && e.data.published <= new Date();
}
export const isVisible = (e: News | Guide) => (PREVIEW ? true : isPublic(e));

const byDate = (a: News | Guide, b: News | Guide) =>
  (b.data.published?.getTime() ?? b.data.updated?.getTime() ?? 0) - (a.data.published?.getTime() ?? a.data.updated?.getTime() ?? 0);

export async function getNews(lang: Lang = 'sv') {
  return (await getCollection('nyheter', (e) => e.data.lang === lang && isVisible(e))).sort(byDate);
}
export async function getGuides(lang: Lang = 'sv') {
  return (await getCollection('kunskap', (e) => e.data.lang === lang && isVisible(e))).sort(byDate);
}

export const STATUS_LABEL: Record<string, string> = {
  utkast: 'Utkast', granskning: 'Under granskning', godkand: 'Godkänd', publicerad: 'Publicerad',
};

export const isoDate = (d?: Date) => (d ? d.toISOString().slice(0, 10) : undefined);
export const newsPath = (e: News) => `${href('news', e.data.lang)}${e.data.slug}/`;
export const guidePath = (e: Guide) => `${href('guides', e.data.lang)}${e.data.slug}/`;
export const pathOf = (e: News | Guide) => (e.collection === 'nyheter' ? newsPath(e as News) : guidePath(e as Guide));
