import { getCollection, type CollectionEntry } from 'astro:content';
import { PREVIEW } from '../data/site';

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

export async function getNews(lang = 'sv') {
  return (await getCollection('nyheter', (e) => e.data.lang === lang && isVisible(e))).sort(byDate);
}
export async function getGuides(lang = 'sv') {
  return (await getCollection('kunskap', (e) => e.data.lang === lang && isVisible(e))).sort(byDate);
}

export const TYPE_LABEL: Record<string, string> = {
  rattsfallsanalys: 'Rättspraxis',
  lagstiftning: 'Lagstiftning',
  analys: 'Juridisk analys',
  myndighetspraxis: 'Myndighetspraxis',
  nyhet: 'Nyhet',
  vagledning: 'Juridisk vägledning',
};

// Lagstiftningsprocessens steg. Föreslagen lagstiftning får aldrig framställas som gällande rätt.
export const STAGE_LABEL: Record<string, { label: string; inForce: boolean; note: string }> = {
  utredningsforslag: { label: 'Utredningsförslag', inForce: false, note: 'Förslaget är inte gällande rätt.' },
  remiss: { label: 'Remiss', inForce: false, note: 'Förslaget är ute på remiss och är inte gällande rätt.' },
  lagradsremiss: { label: 'Lagrådsremiss', inForce: false, note: 'Förslaget granskas av Lagrådet och är inte gällande rätt.' },
  proposition: { label: 'Proposition', inForce: false, note: 'Regeringen har lagt fram förslaget. Riksdagen har ännu inte beslutat.' },
  beslutad: { label: 'Beslutad lagstiftning', inForce: false, note: 'Riksdagen har beslutat lagen, men den har ännu inte trätt i kraft.' },
  ikrafttradd: { label: 'Ikraftträdd lagstiftning', inForce: true, note: 'Lagen gäller.' },
};

export const STATUS_LABEL: Record<string, string> = {
  utkast: 'Utkast', granskning: 'Under granskning', godkand: 'Godkänd', publicerad: 'Publicerad',
};

const fmt = new Intl.DateTimeFormat('sv-SE', { day: 'numeric', month: 'long', year: 'numeric' });
export const formatDate = (d?: Date) => (d ? fmt.format(d) : '');
export const isoDate = (d?: Date) => (d ? d.toISOString().slice(0, 10) : undefined);
export const newsPath = (e: News) => `/nyheter-och-analys/${e.data.slug}/`;
export const guidePath = (e: Guide) => `/juridisk-kunskap/${e.data.slug}/`;
