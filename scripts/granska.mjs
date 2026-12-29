// Granskar det byggda resultatet i dist/: npm run build && npm run granska
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
const D = 'dist', S = 'https://kontralaw.com';
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const filer = walk(D).filter((f) => f.endsWith('.html'));
const fel = []; const F = (p, m) => fel.push(`${p}: ${m}`);
const m1 = (h, re) => h.match(re)?.[1];
const un = (s = '') => s.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(n)).replace(/&amp;/g, '&');
const finns = (p) => existsSync(join(D, p)) && (!p.endsWith('/') || existsSync(join(D, p, 'index.html')));
const sidor = new Map(filer.map((f) => [`/${f.slice(D.length + 1).replace(/index\.html$/, '')}`, readFileSync(f, 'utf8')]));
const titlar = new Map(), beskr = new Map(); let lankar = 0;
for (const [p, h] of sidor) {
  const lang = p.match(/^\/(en|ar|fa|ru)\//)?.[1] ?? 'sv';
  if (m1(h, /<html lang="(\w+)"/) !== lang) F(p, 'fel lang');
  if (m1(h, /dir="(\w+)"/) !== (['ar', 'fa'].includes(lang) ? 'rtl' : 'ltr')) F(p, 'fel dir');
  if ((h.match(/<h1[\s>]/g) ?? []).length !== 1) F(p, 'ska ha exakt en h1');
  const t = un(m1(h, /<title>([^<]*)/)), d = un(m1(h, /<meta name="description" content="([^"]*)"/));
  if (!t || t.length > 75) F(p, `titel ${t?.length} tecken`);
  if (!d || d.length < 40 && !p.includes('priv') && !p.includes('integritet') && p !== '/404.html' || d.length > 170) F(p, `metabeskrivning ${d?.length} tecken`);
  if (titlar.has(t)) F(p, `samma titel som ${titlar.get(t)}`); titlar.set(t, p);
  if (beskr.has(d)) F(p, `samma beskrivning som ${beskr.get(d)}`); beskr.set(d, p);
  if (p !== '/404.html' && m1(h, /rel="canonical" href="([^"]*)/) !== S + p) F(p, 'canonical pekar fel');
  const alt = [...h.matchAll(/rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((x) => [x[1], x[2].slice(S.length)]);
  for (const [l, u] of alt) { if (!sidor.has(u)) F(p, `hreflang ${l} saknar sida ${u}`); else if (!sidor.get(u).includes(`hreflang="${lang}" href="${S}${p}"`)) F(p, `hreflang ${l} är inte ömsesidig`); }
  if (alt.length && (alt.length !== 6 && !/\/(news|guides|nyheter-och-analys|juridisk-kunskap)\/./.test(p) || !alt.some(([l]) => l === 'x-default'))) F(p, `hreflang ofullständig (${alt.length})`);
  for (const [, u] of h.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) { lankar++; if (!finns(u)) F(p, `trasig länk ${u}`); }
  for (const [, j] of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) { try { const g = JSON.parse(j)['@graph']; const o = g.find((x) => x['@type'] === 'LegalService'); if (o?.telephone !== '+46793424977' || o?.email !== 'info@kontralaw.com') F(p, 'fel kontaktuppgift i strukturerad data'); } catch { F(p, 'ogiltig JSON-LD'); } }
  if (!h.includes('application/ld+json') && p !== '/404.html') F(p, 'saknar strukturerad data');
  if (/735\s?215|073-?\s?521/.test(h)) F(p, 'gammalt telefonnummer');
  if (/advokatbyrå|brottmål/i.test(h)) F(p, 'otillåtet ord');
  if (!/class="wa-fab" href="https:\/\/wa\.me\/46793424977/.test(h)) F(p, 'saknar WhatsApp-ikon');
  for (const [, u] of h.matchAll(/href="(tel:[^"]*|mailto:[^"]*|https:\/\/wa\.me[^"?]*)/g)) if (!['tel:+46793424977', 'mailto:info@kontralaw.com', 'https://wa.me/46793424977'].includes(u)) F(p, `fel kontaktlänk ${u}`);
  for (const [, i] of h.matchAll(/<img ([^>]*)>/g)) if (!/alt=/.test(i) || !/width=/.test(i)) F(p, 'bild utan alt eller mått');
}
const sm = existsSync(join(D, 'sitemap-0.xml')) ? readFileSync(join(D, 'sitemap-0.xml'), 'utf8') : '';
const locs = [...sm.matchAll(/<loc>([^<]*)/g)].map((x) => x[1].slice(S.length));
const index = [...sidor].filter(([, h]) => /name="robots" content="index/.test(h)).map(([p]) => p);
for (const p of index) if (!locs.includes(p)) F(p, 'indexerbar men saknas i sitemap');
for (const p of locs) if (!index.includes(p)) F(p, 'i sitemap men inte indexerbar');
console.log(`${sidor.size} sidor, ${index.length} indexerbara, ${locs.length} i sitemap, ${lankar} interna länkar kontrollerade`);
console.log(fel.length ? `${fel.length} fel:\n- ${fel.join('\n- ')}` : 'Inga fel.'); process.exit(fel.length ? 1 : 0);
