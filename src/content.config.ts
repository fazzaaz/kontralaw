import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { AREA_IDS } from './data/areas';

// Publiceringsstatus. Endast "publicerad" byggs i produktion.
// "godkand" betyder juridiskt granskad men ännu inte publicerad: godkännande och publicering är separata steg.
const status = z.enum(['utkast', 'granskning', 'godkand', 'publicerad']);
const lang = z.enum(['sv', 'en', 'ar', 'fa', 'ru']);

const source = z.object({
  title: z.string(),            // t.ex. "NJA 2024 s. 1" eller "Prop. 2024/25:1"
  issuer: z.string(),           // t.ex. "Högsta domstolen", "Sveriges riksdag"
  url: z.string().url().optional(),
  kind: z.enum(['avgorande', 'lag', 'forarbete', 'eu', 'myndighet', 'ovrigt']).default('ovrigt'),
});

// Gemensamma metadata för alla artiklar.
const base = z.object({
  title: z.string(),
  slug: z.string().regex(/^[a-z0-9-]+$/, 'Endast a–z, 0–9 och bindestreck'),
  lang: lang.default('sv'),
  lead: z.string(),                       // ingress
  published: z.coerce.date().optional(),  // sätts vid publicering, ändras inte i efterhand
  updated: z.coerce.date().optional(),    // senaste sakliga uppdatering
  legalReview: z.coerce.date().optional(),// datum för senaste juridiska granskning
  areas: z.array(z.enum(AREA_IDS)).min(1),
  sources: z.array(source).default([]),
  relatedServices: z.array(z.enum(AREA_IDS)).default([]),
  relatedArticles: z.array(z.string()).default([]), // slugs
  seoTitle: z.string().max(70).optional(),
  description: z.string().max(170),
  status,
  // Endast faktiska, granskade motsvarigheter på andra språk (styr hreflang).
  translations: z.object({ sv: z.string(), en: z.string(), ar: z.string(), fa: z.string(), ru: z.string() }).partial().default({}),
  // Valfritt svartvitt fotografi (Unsplash-id, alt-text, fotograf, källa). Se IMAGES.md.
  image: z.object({ id: z.string(), alt: z.string(), author: z.string(), page: z.string().url(), w: z.number().default(6000), h: z.number().default(4000) }).optional(),
  featured: z.boolean().default(false),
  example: z.boolean().default(false), // exempelinnehåll för förhandsvisningen, publiceras aldrig
});

// Inget publiceras utan datum, länkad rättskälla och datum för byråns godkännande. Bygget stoppas annars.
type Kontroll = { status: string; example: boolean; published?: Date; legalReview?: Date; sources: { url?: string }[] };
const kravForPublicering = (d: Kontroll, ctx: z.RefinementCtx) => {
  if (d.status !== 'publicerad' || d.example) return;
  if (!d.published) ctx.addIssue({ code: 'custom', message: 'Publicerad artikel saknar published' });
  if (!d.legalReview) ctx.addIssue({ code: 'custom', message: 'Publicerad artikel saknar legalReview' });
  if (!d.sources.some((s) => s.url)) ctx.addIssue({ code: 'custom', message: 'Publicerad artikel saknar länkad rättskälla' });
};

const nyheter = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/nyheter' }),
  schema: z.discriminatedUnion('type', [
    base.extend({
      type: z.literal('rattsfallsanalys'),
      court: z.string().optional(),
      caseNumber: z.string().optional(),   // målnummer eller referatbeteckning
      decisionDate: z.coerce.date().optional(),
      outcome: z.string().optional(),
    }),
    base.extend({
      type: z.literal('lagstiftning'),
      stage: z.enum(['utredningsforslag', 'remiss', 'lagradsremiss', 'proposition', 'beslutad', 'ikrafttradd']),
      entryIntoForce: z.coerce.date().optional(),
    }),
    base.extend({ type: z.literal('nyhet') }),
    base.extend({ type: z.literal('myndighetspraxis') }),
    base.extend({ type: z.literal('analys') }),
  ]).superRefine(kravForPublicering),
});

const kunskap = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/kunskap' }),
  schema: base.extend({
    type: z.literal('vagledning').default('vagledning'),
    question: z.string().optional(), // den konkreta frågan som vägledningen besvarar (AEO)
    shortAnswer: z.string().optional(),
  }).superRefine(kravForPublicering),
});

// Landningssidor för konkreta juridiska frågor. Byggs bara när byrån har godkänt texten (status publicerad).
const landningssidor = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/landningssidor' }),
  schema: z.object({
    slug: z.string().regex(/^[a-z0-9-]+$/),
    area: z.enum(AREA_IDS),
    title: z.string().max(65),
    h1: z.string(),
    description: z.string().max(160),
    lead: z.string(),
    sources: z.array(source.extend({ url: z.string().url() })).min(1),
    legalReview: z.coerce.date().optional(),
    status,
  }).refine((d) => d.status !== 'publicerad' || !!d.legalReview, 'Publicerad landningssida kräver legalReview (datum för byråns godkännande)'),
});

export const collections = { nyheter, kunskap, landningssidor };
