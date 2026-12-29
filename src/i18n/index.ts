import { SITE } from '../data/site';
import sv, { type Dict } from './sv';
import en from './en';
import ar from './ar';
import fa from './fa';
import ru from './ru';

export const LANGS = ['sv', 'en', 'ar', 'fa', 'ru'] as const;
export type Lang = (typeof LANGS)[number];
export const OTHER_LANGS = LANGS.filter((l) => l !== 'sv');
export const LANG_NAME: Record<Lang, string> = { sv: 'Svenska', en: 'English', ar: 'العربية', fa: 'فارسی', ru: 'Русский' };
export const RTL: Lang[] = ['ar', 'fa'];
export const dirOf = (l: Lang) => (RTL.includes(l) ? 'rtl' : 'ltr');
const DICTS: Record<Lang, Dict> = { sv, en, ar, fa, ru };
export const t = (l: Lang) => DICTS[l];

export const phoneFor = (l: Lang) => (l === 'sv' ? SITE.phoneDisplay : SITE.phoneInternational);
// Sätter in kontaktuppgifter från src/data/site.ts. isolate: håller nummer och e-post i rätt läsriktning i RTL-text.
export function fill(text: string, l: Lang, isolate = false) {
  const iso = (s: string) => (isolate && RTL.includes(l) ? `\u2066${s}\u2069` : s);
  return text.replace('{phone}', iso(phoneFor(l))).replace('{email}', iso(SITE.email));
}
export const whatsappHref = (l: Lang) => `${SITE.whatsapp}?text=${encodeURIComponent(t(l).cta.message)}`;

// Svenska webbadresser är oförändrade. Övriga språk delar engelska sökvägar under /en/, /ar/, /fa/ och /ru/.
const ROUTES = {
  home: ['/', '/'],
  areas: ['/rattsomraden/', '/practice-areas/'],
  tvistemal: ['/rattsomraden/tvistemal/', '/practice-areas/civil-disputes/'],
  migrationsratt: ['/rattsomraden/migrationsratt/', '/practice-areas/migration-law/'],
  medborgarskap: ['/rattsomraden/medborgarskap/', '/practice-areas/citizenship/'],
  hyresratt: ['/rattsomraden/hyresratt/', '/practice-areas/residential-tenancy/'],
  'kommersiell-hyresratt': ['/rattsomraden/kommersiell-hyresratt/', '/practice-areas/commercial-leases/'],
  fastighetsratt: ['/rattsomraden/fastighetsratt/', '/practice-areas/real-estate/'],
  entreprenadratt: ['/rattsomraden/entreprenadratt/', '/practice-areas/construction-law/'],
  familjeratt: ['/rattsomraden/familjeratt/', '/practice-areas/family-law/'],
  arvsratt: ['/rattsomraden/arvsratt/', '/practice-areas/inheritance-law/'],
  affarsjuridik: ['/rattsomraden/affarsjuridik/', '/practice-areas/business-law/'],
  vardgivarjuridik: ['/for-vardgivare/', '/healthcare-providers/'],
  tandvardsjuridik: ['/for-vardgivare/tandvard/', '/healthcare-providers/dental-care/'],
  'aterkrav-tandvard': ['/for-vardgivare/aterkrav/', '/healthcare-providers/repayment-claims/'],
  hub: ['/kunskap-och-nyheter/', '/insights/'],
  news: ['/nyheter-och-analys/', '/insights/news/'],
  guides: ['/juridisk-kunskap/', '/insights/guides/'],
  about: ['/om-kontra/', '/about/'],
  contact: ['/kontakt/', '/contact/'],
  privacy: ['/integritetspolicy/', '/privacy-policy/'],
} as const;
export type RouteId = keyof typeof ROUTES;
export const href = (id: RouteId, l: Lang) => (l === 'sv' ? ROUTES[id][0] : `/${l}${ROUTES[id][1]}`);
export const alternatesFor = (id: RouteId) => Object.fromEntries(LANGS.map((l) => [l, href(id, l)])) as Record<Lang, string>;
export const slugOf = (id: RouteId) => ROUTES[id][1].split('/').at(-2)!;

export function areaName(id: string, l: Lang) {
  const d = t(l);
  return { vardgivarjuridik: d.care.name, tandvardsjuridik: d.dental.name, 'aterkrav-tandvard': d.clawback.name }[id] ?? d.services[id]?.name ?? id;
}

const LOCALE: Record<Lang, string> = { sv: 'sv-SE', en: 'en-GB', ar: 'ar-u-ca-gregory-nu-latn', fa: 'fa-IR-u-ca-gregory', ru: 'ru-RU' };
export const formatDate = (d: Date | undefined, l: Lang = 'sv') =>
  d ? new Intl.DateTimeFormat(LOCALE[l], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Stockholm' }).format(d) : '';

// Kortar en metabeskrivning vid menings- eller ordgräns.
export function clip(s: string, max = 160) {
  if (s.length <= max) return s;
  const cut = s.slice(0, max);
  const stop = cut.lastIndexOf('. ');
  return stop > max * 0.5 ? cut.slice(0, stop + 1) : cut.slice(0, cut.lastIndexOf(' ')).replace(/[,،:;–-]$/, '');
}
