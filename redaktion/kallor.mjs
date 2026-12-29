// Hämtning från officiella källor. Varje källa är fristående: faller en bort loggas felet och resten fortsätter.
import { execFileSync } from 'node:child_process';
import { writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

export const OFFICIELLA_VARDAR = [
  'rattspraxis.etjanst.domstol.se', 'www.domstol.se', 'data.riksdagen.se', 'www.riksdagen.se', 'www.migrationsverket.se',
];
const DV = 'https://rattspraxis.etjanst.domstol.se';

export async function hamta(url, { typ = 'text', forsok = 3 } = {}) {
  if (!OFFICIELLA_VARDAR.includes(new URL(url).hostname)) throw new Error(`Inte en godkänd officiell källa: ${url}`);
  let fel;
  for (let i = 0; i < forsok; i++) {
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(45000), headers: { 'User-Agent': 'nyhetsbevakning/1.0' } });
      if (!r.ok) throw new Error(`HTTP ${r.status} från ${url}`);
      return typ === 'json' ? await r.json() : typ === 'buffer' ? Buffer.from(await r.arrayBuffer()) : await r.text();
    } catch (e) { fel = e; if (i < forsok - 1) await new Promise((k) => setTimeout(k, 1500 * 2 ** i)); }
  }
  throw fel;
}

export const avkoda = (s) => s.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
export const utanTaggar = (h) => avkoda(h.replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ')).replace(/[ \t]+/g, ' ').replace(/\s*\n\s*/g, '\n').trim();

function pdfText(buf) {
  const dir = mkdtempSync(join(tmpdir(), 'dom-'));
  try { const f = join(dir, 'a.pdf'); writeFileSync(f, buf); return execFileSync('pdftotext', ['-enc', 'UTF-8', f, '-'], { encoding: 'utf8', maxBuffer: 64e6 }); }
  finally { rmSync(dir, { recursive: true, force: true }); }
}

// ---------- Relevans ----------
// Straffrätt bevakas inte. Mål med B-nummer och allt som handlar om brott och påföljd sorteras bort.
const BROTT = /\b(brott|straff|åtal|påföljd|fängelse|häkt|gärningsman|misstänkt|tilltalad|misshandel|bedrägeri|narkotik|kriminell|polislag|vapen|brotts\w*|kränkningsersättning)/i;
const OMRADEN = [
  ['medborgarskap', /medborgarskap/i],
  ['migrationsratt', /uppehållstillstånd|arbetstillstånd|utlänning|asyl|migration|uppehållsrätt|anhöriginvandr|familjeåterför|internationellt skydd|utvisning|EU-blåkort/i],
  ['kommersiell-hyresratt', /lokalhyra|lokalhyres|indirekt besittningsskydd|hyra av lokal|lokaler/i],
  ['hyresratt', /hyresrätt|hyresgäst|hyresvärd|hyresavtal|hyreslag|andrahandsu|bostadshyra|hyresnämnd|bostadsrätt/i],
  ['entreprenadratt', /entreprenad|\bAB 04\b|\bABT 06\b|konsumenttjänst|småhusentreprenad/i],
  ['fastighetsratt', /fastighet|servitut|jordabalk|arrende|lantmäteri|nyttjanderätt|tomträtt|fel i fastighet/i],
  ['familjeratt', /vårdnad|umgänge|bodelning|äktenskap|sambo|underhållsbidrag|föräldrabalk|föräldraskap/i],
  ['arvsratt', /\barv\b|arvs|testament|bouppteckning|dödsbo|laglott/i],
  ['aterkrav-tandvard', /tandvårdsstöd|tandvårdsersättning/i],
  ['tandvardsjuridik', /tandvård|tandläkar/i],
  ['vardgivarjuridik', /vårdgivare|patientsäkerhet|hälso- och sjukvård|hälsodata|läkarvårdsersättning/i],
  ['affarsjuridik', /aktiebolag|aktieägar|bolagsstämm|kommersiell|köplag|konkurs|produktansvar|prissänkning|marknadsföring|hållbarhetsrapporter|avtalslag|konsumentköp|upphovsrätt|kreditavtal|borgen|preskription/i],
  ['tvistemal', /tvistemål|rättegångskostnad|skadestånd|skiljedom|skiljeavtal|avtalstolk|fordran|jäv|rättegångsbalk|ogiltig|förlikning/i],
];
export function omradenFor(text) { return OMRADEN.filter(([, re]) => re.test(text)).map(([id]) => id).slice(0, 3); }
export const arBrottmal = (malnr, text) => malnr.some((m) => /^(B|BÄ|PMB|PMÖB)\s?\d/i.test(m)) || BROTT.test(text);

// ---------- Domstolarna (öppet API) ----------
const VAGLEDANDE = new Set(['PREJUDIKAT', 'VAGLEDANDE', 'VAGLEDANDE_MEN_EJ_PREJUDICERANDE', 'VAGLEDANDE_AVGORANDE']);
const DOMSTOLAR = new Set(['HDO', 'HFD', 'MIOD', 'HYOD', 'ADO', 'HSV', 'HVS', 'HGO', 'HSB', 'HNN', 'HON', 'KST', 'KGG', 'KSU', 'KJO']);

export async function domar(sedan) {
  const ut = [];
  for (let page = 0; page < 10; page++) {
    const rader = await hamta(`${DV}/api/v1/publiceringar?page=${page}&pagesize=100`, { typ: 'json' });
    for (const x of rader) {
      if (x.publiceringstid < sedan || !DOMSTOLAR.has(x.domstol?.domstolKod) || !VAGLEDANDE.has(x.typ)) continue;
      const mal = x.malNummerLista ?? [];
      if (!mal.length) continue;
      const amne = [x.benamning, x.sammanfattning, ...(x.nyckelordLista ?? []), ...(x.lagrumLista ?? []).map((l) => l.referens)].filter(Boolean).join(' ');
      if (arBrottmal(mal, amne)) continue;
      let areas = omradenFor(amne);
      if (x.domstol.domstolKod === 'MIOD' && !areas.length) areas = ['migrationsratt'];
      if (x.domstol.domstolKod === 'HYOD' && !areas.length) areas = ['hyresratt'];
      if (x.domstol.domstolKod === 'HDO' && !areas.length) areas = ['tvistemal'];
      if (!areas.length) continue;
      ut.push({
        nyckel: `mal:${x.domstol.domstolKod}:${mal[0].replace(/\s+/g, '').toUpperCase()}`, slag: 'dom', type: 'rattsfallsanalys',
        rubrik: x.benamning || x.sammanfattning, sammanfattning: x.sammanfattning, areas, datum: x.publiceringstid.slice(0, 10),
        domstol: x.domstol.domstolNamn, malnummer: mal, avgjort: x.avgorandedatum, lagrum: (x.lagrumLista ?? []).map((l) => l.referens),
        url: `${DV}/sok/publicering/${x.id}`, api: `${DV}/api/v1/publiceringar/${x.id}`,
      });
    }
    if (!rader.length || rader.at(-1).publiceringstid < sedan) break;
  }
  return ut;
}

// ---------- Riksdagen: propositioner och svensk författningssamling ----------
export async function riksdagen(doktyp, sedan) {
  const j = await hamta(`https://data.riksdagen.se/dokumentlista/?doktyp=${doktyp}&sort=datum&sortorder=desc&utformat=json&sz=100`, { typ: 'json' });
  const rader = [].concat(j.dokumentlista?.dokument ?? []);
  return rader.filter((d) => d.publicerad >= sedan && (doktyp !== 'prop' || d.subtyp === 'prop')).flatMap((d) => {
    const areas = omradenFor(d.titel);
    if (!areas.length || /^Budgetprop|ndringsbudget/.test(d.titel) || arBrottmal([], d.titel)) return [];
    const id = d.id.startsWith('sfs') ? d.id : d.id.toUpperCase();
    return [{
      nyckel: `${doktyp}:${d.rm}:${d.beteckning}`, slag: doktyp, type: 'lagstiftning', rubrik: d.titel, sammanfattning: utanTaggar(d.notis ?? '').slice(0, 500), areas,
      datum: d.publicerad.slice(0, 10), utfardare: doktyp === 'sfs' ? 'Svensk författningssamling' : 'Regeringen',
      beteckning: doktyp === 'sfs' ? `SFS ${d.beteckning}` : `Prop. ${d.rm}:${d.beteckning}`,
      url: `https://data.riksdagen.se/dokument/${id}.html`, api: `https://data.riksdagen.se/dokument/${id}.${doktyp === 'sfs' ? 'text' : 'html'}`,
    }];
  });
}

// ---------- Migrationsverket (RSS) ----------
export async function migrationsverket(sedan) {
  const xml = await hamta('https://www.migrationsverket.se/rss');
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].flatMap(([, it]) => {
    const f = (n) => avkoda((it.match(new RegExp(`<${n}>([\\s\\S]*?)</${n}>`))?.[1] ?? '').replace(/<!\[CDATA\[|\]\]>/g, '').trim());
    const datum = new Date(f('pubDate')).toISOString().slice(0, 10);
    const amne = `${f('title')} ${f('description')}`;
    // Bara nyheter om regler, krav och praxis. Statistik, jobb och interna frågor sorteras bort.
    if (datum < sedan || arBrottmal([], amne) || !/\b(regler|lag(ar|en|ändring\w*)?|krav\w*|praxis|avgift\w*|försörjningskrav\w*|rättslig\w*|dom(en)?)\b/i.test(amne)) return [];
    return [{ nyckel: `miv:${f('link')}`, slag: 'myndighet', type: 'myndighetspraxis', rubrik: f('title'), sammanfattning: f('description'), areas: omradenFor(amne).length ? omradenFor(amne) : ['migrationsratt'], datum, utfardare: 'Migrationsverket', url: f('link'), api: f('link') }];
  });
}

// Fulltext ur originalkällan. För domar: API-posten plus PDF:en.
export async function kalltext(k) {
  if (k.slag === 'dom') {
    const x = await hamta(k.api, { typ: 'json' });
    const delar = [
      x.domstol?.domstolNamn, ...(x.malNummerLista ?? []), x.avgorandedatum, x.benamning, x.sammanfattning, ...(x.nyckelordLista ?? []), ...(x.referatNummerLista ?? []),
      ...(x.lagrumLista ?? []).map((l) => l.referens), ...(x.forarbeteLista ?? []).map((f) => (typeof f === 'string' ? f : f.fritext)), ...(x.hanvisadePubliceringarLista ?? []).map((h) => h.fritext), utanTaggar(x.innehall ?? ''),
    ];
    for (const b of x.bilagaLista ?? []) if (/\.pdf$/i.test(b.filnamn)) delar.push(pdfText(await hamta(`${DV}/api/v1/bilagor/${encodeURIComponent(b.fillagringId)}`, { typ: 'buffer' })));
    return delar.filter(Boolean).join('\n');
  }
  const t = await hamta(k.api);
  return k.api.endsWith('.text') ? t : utanTaggar(t.match(/<main[\s\S]*<\/main>/i)?.[0] ?? t);
}

export const KALLOR = {
  domstolarna: domar,
  propositioner: (s) => riksdagen('prop', s),
  forfattningar: (s) => riksdagen('sfs', s),
  migrationsverket,
};
