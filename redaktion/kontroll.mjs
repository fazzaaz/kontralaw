// Maskinell kontroll av ett utkast mot originalkällans text. Returnerar en lista med fel. Tom lista = godkänt för granskning.
import { OFFICIELLA_VARDAR } from './kallor.mjs';

export const norm = (s) => s.normalize('NFC').replace(/\u00ad/g, '').replace(/(\p{Ll})-\n(\p{Ll})/gu, '$1$2').replace(/[\s\u00a0\u2009\u202f]+/g, ' ').replace(/[”“„"«»]/g, '”').replace(/[’‘]/g, '’').replace(/[–—]/g, '–').trim();
const ord = (s) => norm(s).toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
const MANADER = ['januari', 'februari', 'mars', 'april', 'maj', 'juni', 'juli', 'augusti', 'september', 'oktober', 'november', 'december'];
const iso = (d) => (d instanceof Date ? d.toISOString().slice(0, 10) : String(d ?? ''));
const datumISO = (d, m, y) => `${y}-${String(MANADER.indexOf(m.toLowerCase()) + 1).padStart(2, '0')}-${d.padStart(2, '0')}`;

// Uppgifter som alltid måste återfinnas ordagrant i källan.
const UPPGIFTER = [
  ['lagrum', /\d+\s?[a-z]?\s?kap\.\s\d+(?:\s[a-z])?\s§/g],
  ['paragraf', /\d+(?:\s[a-z])?\s§/g],
  ['SFS-nummer', /\b(?:18|19|20)\d\d:\d+\b/g],
  ['målnummer', /\b(?:[A-ZÅÄÖ]{1,3}\s)?\d{2,6}-\d{2}\b/g],
  ['rättsfall', /\b(?:NJA|RÅ|HFD|MIG|AD|RH)\s(?:19|20)\d\d(?:\s(?:s\.|ref\.|nr|not)\s|:)\d+/g],
  ['förarbete', /\b(?:prop\.|SOU|Ds|bet\.)\s(?:19|20)\d\d(?:\/\d\d)?:\w+/gi],
  ['belopp eller andel', /\d[\d ]*(?:,\d+)?\s(?:kronor|kr|procent|%|miljoner|miljarder|år|månader|veckor|dagar)\b/g],
];
// Straffrättsliga ämnen och beteckningar som byrån inte använder.
const FORBJUDNA = [[/\b(brottmål|åtalad|gärningsman|fängelsestraff|häktad)\w*/i, 'straffrätt'], [/\badvokatbyrå/i, 'ordet advokatbyrå'], [/\b(vi garanterar|garanterat|bästa jurist)/i, 'garanti eller marknadsföring']];

export function kontrollera({ data, body, belagg, kalla, kandidat, publicerade = [] }) {
  const fel = [];
  const K = norm(kalla); const kl = K.toLowerCase();
  const text = norm([data.title, data.lead, data.description, data.outcome, body].filter(Boolean).join('\n'));
  const finns = (s) => kl.includes(norm(s).toLowerCase());

  for (const f of ['title', 'slug', 'lead', 'description', 'type']) if (!data[f]) fel.push(`Fältet ${f} saknas`);
  if (data.author || data.reviewer || data.forfattare) fel.push('Namngiven författare eller granskare får inte anges');
  if (data.status !== 'granskning') fel.push('Utkast i kön ska ha status granskning');
  if ((data.description ?? '').length > 170) fel.push('description är längre än 170 tecken');
  if (!/^## Praktisk betydelse/m.test(body)) fel.push('Avsnittet "Praktisk betydelse" saknas');
  const antal = ord(body).length;
  if (antal < 100 || antal > 700) fel.push(`Brödtexten har ${antal} ord (ska vara 100–700)`);

  // Källor
  const kallor = data.sources ?? [];
  if (!kallor.some((s) => s.url === kandidat.url)) fel.push(`Direktlänken till originalkällan saknas: ${kandidat.url}`);
  for (const s of kallor) if (!s.url || !OFFICIELLA_VARDAR.includes(new URL(s.url).hostname)) fel.push(`Källan är inte officiell eller saknar länk: ${s.title}`);
  if (K.length < 300) fel.push('Källtexten är för kort för att kunna verifiera mot');

  // Metadata mot källans egna uppgifter
  if (kandidat.slag === 'dom') {
    if (data.type !== 'rattsfallsanalys') fel.push('Avgöranden ska ha type rattsfallsanalys');
    if (data.court !== kandidat.domstol) fel.push(`Domstol stämmer inte: ${data.court} ≠ ${kandidat.domstol}`);
    if (!kandidat.malnummer.includes(data.caseNumber)) fel.push(`Målnummer stämmer inte: ${data.caseNumber} ≠ ${kandidat.malnummer.join(', ')}`);
    if (iso(data.decisionDate) !== kandidat.avgjort) fel.push(`Avgörandedatum stämmer inte: ${iso(data.decisionDate)} ≠ ${kandidat.avgjort}`);
  }
  if (kandidat.slag === 'prop' && data.stage !== 'proposition') fel.push('En proposition ska ha stage proposition (inte gällande rätt)');
  if (kandidat.slag === 'sfs' && !['beslutad', 'ikrafttradd'].includes(data.stage)) fel.push('En författning ska ha stage beslutad eller ikrafttradd');
  const datumIKalla = new Set([...(K.match(/\d{4}-\d{2}-\d{2}/g) ?? []), ...[...K.matchAll(/(\d{1,2}) (januari|februari|mars|april|maj|juni|juli|augusti|september|oktober|november|december) (\d{4})/gi)].map((m) => datumISO(m[1], m[2], m[3])), kandidat.avgjort, kandidat.datum]);
  if (data.entryIntoForce) {
    const d = iso(data.entryIntoForce);
    if (!datumIKalla.has(d)) fel.push(`Ikraftträdandet ${d} finns inte i källan`);
    if (data.stage === 'ikrafttradd' && d > new Date().toISOString().slice(0, 10)) fel.push('Lagen anges som ikraftträdd men träder i kraft senare');
  }

  // Uppgifter i texten
  for (const [namn, re] of UPPGIFTER) for (const m of new Set(text.match(re) ?? [])) if (!finns(m) && !finns(m.replace(/^SFS /, ''))) fel.push(`${namn} "${m}" finns inte i källan`);
  for (const m of text.matchAll(/(\d{1,2}) (januari|februari|mars|april|maj|juni|juli|augusti|september|oktober|november|december) (\d{4})/gi)) if (!datumIKalla.has(datumISO(m[1], m[2], m[3]))) fel.push(`Datumet "${m[0]}" finns inte i källan`);
  for (const m of text.matchAll(/”([^”]{3,}?)”/g)) if (!finns(m[1])) fel.push(`Citatet ”${m[1].slice(0, 60)}” finns inte ordagrant i källan`);
  for (const [re, varfor] of FORBJUDNA) { const m = text.match(re); if (m) fel.push(`Otillåtet innehåll (${varfor}): "${m[0]}"`); }

  // Belägg: varje sakpåstående ska ha ett ordagrant stöd ur källan
  if (!Array.isArray(belagg) || belagg.length < 3) fel.push('Beläggslistan ska innehålla minst tre påståenden med stöd');
  for (const b of belagg ?? []) if (!b.pastaende || !b.stod || ord(b.stod).length < 4 || !finns(b.stod)) fel.push(`Belägget finns inte ordagrant i källan: "${String(b.stod).slice(0, 80)}"`);

  // Egen text: högst 13 ord i följd får sammanfalla med källan utanför citat
  const n = 14; const src = ord(K); const set = new Set();
  for (let i = 0; i + n <= src.length; i++) set.add(src.slice(i, i + n).join(' '));
  const egen = ord(norm(body).replace(/”[^”]*”/g, ' | '));
  for (let i = 0; i + n <= egen.length; i++) { const s = egen.slice(i, i + n).join(' '); if (set.has(s)) { fel.push(`Text kopierad från källan: "${s}"`); break; } }

  // Dubbletter
  for (const p of publicerade) {
    if (p.slug === data.slug && !data.updated) fel.push(`Slug används redan: ${p.slug}`);
    if (p.slug !== data.slug && (p.urls.includes(kandidat.url) || (data.caseNumber && p.caseNumber === data.caseNumber && p.court === data.court))) fel.push(`Samma källa är redan publicerad: ${p.slug}`);
  }
  return fel;
}
