#!/usr/bin/env node
// Redaktionellt flöde: hamta → utkast → kontrollera → godkann → publicera. Se redaktion/README.md.
// Utkasten ligger utanför repot (repot är publikt). Inget kan publiceras utan ett registrerat godkännande av exakt den texten.
import { createHash } from 'node:crypto';
import { appendFileSync, existsSync, mkdirSync, readFileSync, readdirSync, renameSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import yaml from 'js-yaml';
import { KALLOR, kalltext } from './kallor.mjs';
import { kontrollera } from './kontroll.mjs';

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..');
const KO = process.env.KONTRA_KO || '/mnt/project-files/nyhetsko/';
const ART = process.env.KONTRA_ARTIKLAR || join(REPO, 'src/content/nyheter');
if (join(KO, '/').startsWith(join(REPO, '/'))) throw new Error('Kön får inte ligga i det publika repot');
for (const d of ['utkast', 'underlag', 'arkiv']) mkdirSync(join(KO, d), { recursive: true });

const nu = () => new Date().toISOString();
const idag = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Stockholm' });
const las = (f, std) => (existsSync(join(KO, f)) ? JSON.parse(readFileSync(join(KO, f), 'utf8')) : std);
const spara = (f, v) => { const p = join(KO, f); writeFileSync(`${p}.tmp`, JSON.stringify(v, null, 2)); renameSync(`${p}.tmp`, p); };
const logg = (niva, handelse, detalj = {}) => { appendFileSync(join(KO, 'logg.jsonl'), JSON.stringify({ tid: nu(), niva, handelse, ...detalj }) + '\n'); if (niva === 'fel') console.error(`FEL ${handelse}:`, detalj.fel ?? detalj); };
const dela = (s) => { const m = s.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/); if (!m) throw new Error('Filen saknar metadata'); return { data: yaml.load(m[1]), body: m[2] }; };
const satt = (data, body) => `---\n${yaml.dump(data, { lineWidth: -1, noRefs: true }).replace(/^(published|updated|legalReview|decisionDate|entryIntoForce): '?(\d{4}-\d\d-\d\d)[^\n]*$/gm, '$1: $2')}---\n${body}`;
const fp = (s) => createHash('sha256').update(s).digest('hex');

function publicerade() {
  return readdirSync(ART).filter((f) => f.endsWith('.md') && !f.startsWith('exempel-')).map((f) => { const { data } = dela(readFileSync(join(ART, f), 'utf8')); return { fil: f, slug: data.slug, status: data.status, urls: (data.sources ?? []).map((s) => s.url), caseNumber: data.caseNumber, court: data.court }; });
}
function utkast(slug) {
  if (!/^[a-z0-9-]+$/.test(slug ?? '')) throw new Error('Ange slug');
  const p = join(KO, 'utkast', `${slug}.md`);
  if (!existsSync(p)) throw new Error(`Inget utkast: ${slug}`);
  const ra = readFileSync(p, 'utf8'); const b = join(KO, 'utkast', `${slug}.belagg.json`);
  return { p, b, ra, ...dela(ra), underlag: existsSync(b) ? JSON.parse(readFileSync(b, 'utf8')) : {} };
}
// Källan hämtas alltid på nytt, så att kontrollen gäller originalet och inte en sparad kopia.
async function prova(slug) {
  const u = utkast(slug);
  const kandidat = las('register.json', {})[u.underlag.nyckel];
  if (!kandidat) throw new Error('Beläggsfilen pekar inte på någon hämtad källa (nyckel)');
  const fel = u.data.slug === slug ? [] : ['slug stämmer inte med filnamnet'];
  fel.push(...kontrollera({ data: u.data, body: u.body, belagg: u.underlag.belagg, kalla: await kalltext(kandidat), kandidat, publicerade: publicerade() }));
  logg(fel.length ? 'varning' : 'info', 'kontroll', { slug, fel });
  return { ...u, fel };
}
const uppdatera = (nyckel, falt) => { const r = las('register.json', {}); r[nyckel] = { ...r[nyckel], ...falt }; spara('register.json', r); };

const KOMMANDON = {
  async hamta(...a) {
    const dagar = Number(a[0]) || 4;
    const sedan = new Date(Date.now() - dagar * 864e5).toISOString().slice(0, 10);
    const reg = las('register.json', {}); const pub = publicerade(); const nya = []; let felade = 0;
    for (const [namn, fn] of Object.entries(KALLOR)) {
      try {
        const rader = await fn(sedan); let n = 0;
        for (const k of rader) {
          if (reg[k.nyckel] || pub.some((p) => p.urls.includes(k.url))) continue;
          try {
            const t = await kalltext(k);
            const fil = `underlag/${k.nyckel.replace(/[^\p{L}\p{N}-]+/gu, '_').slice(0, 90)}.txt`;
            writeFileSync(join(KO, fil), t);
            reg[k.nyckel] = { ...k, lage: 'ny', hittad: nu(), underlag: fil, tecken: t.length }; nya.push(reg[k.nyckel]); n++;
          } catch (e) { felade++; logg('fel', 'underlag', { nyckel: k.nyckel, fel: String(e.message ?? e) }); }
        }
        logg('info', 'hamta', { kalla: namn, relevanta: rader.length, nya: n });
        console.log(`${namn}: ${rader.length} relevanta, ${n} nya`);
      } catch (e) { felade++; logg('fel', 'hamta', { kalla: namn, fel: String(e.message ?? e) }); }
    }
    spara('register.json', reg);
    for (const k of nya) console.log(`\n[${k.nyckel}] ${k.datum} ${k.domstol ?? k.utfardare} ${k.malnummer?.join(', ') ?? k.beteckning ?? ''}\n  ${k.rubrik}\n  ${(k.sammanfattning ?? '').slice(0, 220)}\n  områden: ${k.areas.join(', ')}  underlag: ${join(KO, k.underlag)}`);
    if (felade) { console.error(`${felade} fel, se ${join(KO, 'logg.jsonl')}`); process.exitCode = 2; }
  },
  async kontrollera(slug) {
    const { fel, underlag } = await prova(slug);
    if (fel.length) { console.log(`UNDERKÄNT (${fel.length}):\n- ${fel.join('\n- ')}`); process.exitCode = 1; }
    else { uppdatera(underlag.nyckel, { lage: 'granskning', slug }); console.log('GODKÄND FÖR GRANSKNING. Väntar på byråns godkännande.'); }
  },
  async godkann(slug, ref) {
    if (!/^cmsg_\w+/.test(ref ?? '')) throw new Error('Ange id för byråns eget meddelande med godkännandet: godkann <slug> cmsg_…');
    const { fel, ra } = await prova(slug);
    if (fel.length) throw new Error(`Utkastet klarar inte kontrollen:\n- ${fel.join('\n- ')}`);
    appendFileSync(join(KO, 'godkannanden.jsonl'), JSON.stringify({ tid: nu(), slug, sha256: fp(ra), meddelande: ref }) + '\n');
    logg('info', 'godkand', { slug, meddelande: ref }); console.log(`Godkännande registrerat för ${slug}`);
  },
  async publicera(slug) {
    const u = await prova(slug);
    const alla = existsSync(join(KO, 'godkannanden.jsonl')) ? readFileSync(join(KO, 'godkannanden.jsonl'), 'utf8').trim().split('\n').map((r) => JSON.parse(r)) : [];
    const g = alla.findLast((r) => r.slug === slug && r.sha256 === fp(u.ra));
    if (!g) { logg('fel', 'publicera', { slug, fel: 'saknar godkännande' }); throw new Error('Texten saknar godkännande, eller har ändrats efter godkännandet. Publiceras inte.'); }
    if (u.fel.length) throw new Error(`Kontrollen mot originalkällan underkändes:\n- ${u.fel.join('\n- ')}`);
    const mal = join(ART, `${slug}.md`); const andring = existsSync(mal);
    const forra = andring ? dela(readFileSync(mal, 'utf8')).data : {};
    const data = { ...u.data, status: 'publicerad', published: andring ? new Date(forra.published).toISOString().slice(0, 10) : idag(), legalReview: g.tid.slice(0, 10) };
    if (andring) data.updated = idag();
    writeFileSync(mal, satt(data, u.body));
    for (const f of [u.p, u.b]) renameSync(f, join(KO, 'arkiv', f.split('/').at(-1)));
    uppdatera(u.underlag.nyckel, { lage: 'publicerad', slug, publicerad: idag() });
    logg('info', andring ? 'uppdaterad' : 'publicerad', { slug }); console.log(`Skrev ${mal}. Bygg, checka in och driftsätt.`);
  },
  andra(slug) {
    const mal = join(ART, `${slug}.md`); const { data, body } = dela(readFileSync(mal, 'utf8'));
    const nyckel = Object.values(las('register.json', {})).find((k) => k.slug === slug)?.nyckel;
    const { published, legalReview, ...rest } = data;
    writeFileSync(join(KO, 'utkast', `${slug}.md`), satt({ ...rest, status: 'granskning', updated: idag() }, body));
    const ark = join(KO, 'arkiv', `${slug}.belagg.json`);
    writeFileSync(join(KO, 'utkast', `${slug}.belagg.json`), existsSync(ark) ? readFileSync(ark) : JSON.stringify({ nyckel, belagg: [] }));
    logg('info', 'andring-paborjad', { slug }); console.log('Utkast skapat. Den publicerade versionen ligger kvar tills ändringen är godkänd.');
  },
  avpublicera(slug, ...skal) {
    const mal = join(ART, `${slug}.md`); const { data, body } = dela(readFileSync(mal, 'utf8'));
    writeFileSync(mal, satt({ ...data, status: 'utkast' }, body));
    logg('info', 'avpublicerad', { slug, skal: skal.join(' ') }); console.log(`${slug} är avpublicerad i repot. Bygg, checka in och driftsätt.`);
  },
  avvisa(id, ...skal) {
    const reg = las('register.json', {}); const k = reg[id] ?? Object.values(reg).find((r) => r.slug === id);
    if (!k) throw new Error('Okänd nyckel eller slug');
    uppdatera(k.nyckel, { lage: 'avvisad', skal: skal.join(' ') });
    for (const e of ['.md', '.belagg.json']) { const f = join(KO, 'utkast', `${k.slug ?? '-'}${e}`); if (existsSync(f)) renameSync(f, join(KO, 'arkiv', `avvisad-${k.slug}${e}`)); }
    logg('info', 'avvisad', { nyckel: k.nyckel, skal: skal.join(' ') }); console.log(`Avvisad: ${k.nyckel}`);
  },
  status() {
    const reg = Object.values(las('register.json', {}));
    for (const l of ['ny', 'granskning', 'publicerad', 'avvisad']) { const r = reg.filter((k) => k.lage === l); console.log(`${l}: ${r.length}`); if (l !== 'avvisad') for (const k of r) console.log(`  ${k.slug ?? k.nyckel}  ${k.datum}  ${(k.rubrik ?? '').slice(0, 80)}`); }
  },
};

const [kommando, ...arg] = process.argv.slice(2);
if (!KOMMANDON[kommando]) { console.log(`Kommandon: ${Object.keys(KOMMANDON).join(', ')}`); process.exit(1); }
try { await KOMMANDON[kommando](...arg); } catch (e) { logg('fel', kommando, { fel: String(e.message ?? e) }); process.exit(1); }
