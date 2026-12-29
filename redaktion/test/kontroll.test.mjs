// Påhittat källmaterial, endast för att pröva kontrollen. Inte ett verkligt avgörande.
import test from 'node:test';
import assert from 'node:assert/strict';
import { kontrollera } from '../kontroll.mjs';
import { arBrottmal, omradenFor, hamta } from '../kallor.mjs';

const url = 'https://rattspraxis.etjanst.domstol.se/sok/publicering/test';
const kandidat = { slag: 'dom', url, domstol: 'Testdomstolen', malnummer: ['T 1-26'], avgjort: '2026-01-02', datum: '2026-01-03' };
const kalla = `Testdomstolen T 1-26 2026-01-02. Hyresgästen sade upp avtalet i förtid. Enligt 9 kap. 9 § testlagen (1900:1) gäller tre månaders varsel. Domstolen fann att uppsägningen var giltig och att ”avtalet upphörde i rätt tid”. Hyresvärden fick inte rätt till ersättning eftersom någon skada inte hade visats i målet. Den prövade frågan gällde bara beräkningen av uppsägningstiden och inget annat villkor i avtalet mellan parterna.`;
const fyll = 'Hyresvärden hade begärt pengar men kunde inte visa att det fanns någon förlust att ersätta. '.repeat(8);
const ok = () => ({
  data: { title: 'Rubrik', slug: 'test', lead: 'Ingress', description: 'Beskrivning', type: 'rattsfallsanalys', status: 'granskning', court: 'Testdomstolen', caseNumber: 'T 1-26', decisionDate: '2026-01-02', sources: [{ title: 'T 1-26', url }] },
  body: `## Bakgrund\n\nReglerna finns i 9 kap. 9 § testlagen. Enligt domstolen upphörde ”avtalet upphörde i rätt tid”. ${fyll}\n\n## Praktisk betydelse\n\nDen som hyr bör räkna tiden noga och spara sin uppsägning.`,
  belagg: [{ pastaende: 'a', stod: 'Hyresgästen sade upp avtalet i förtid' }, { pastaende: 'b', stod: 'Domstolen fann att uppsägningen var giltig' }, { pastaende: 'c', stod: 'någon skada inte hade visats i målet' }],
  kalla, kandidat,
});
const fel = (f) => { const u = ok(); f(u); return kontrollera(u).join('\n'); };

test('korrekt utkast godtas', () => assert.deepEqual(kontrollera(ok()), []));
test('påhittat lagrum stoppas', () => assert.match(fel((u) => { u.body += ' Se 12 kap. 4 § testlagen.'; }), /lagrum "12 kap\. 4 §"/));
test('påhittat rättsfall stoppas', () => assert.match(fel((u) => { u.body += ' Jämför NJA 2020 s. 999.'; }), /NJA 2020 s\. 999/));
test('påhittat målnummer stoppas', () => assert.match(fel((u) => { u.data.caseNumber = 'T 2-26'; }), /Målnummer stämmer inte/));
test('påhittat citat stoppas', () => assert.match(fel((u) => { u.body += ' Domstolen skrev ”hyresvärden handlade fel”.'; }), /Citatet/));
test('fel datum stoppas', () => assert.match(fel((u) => { u.body += ' Domen kom den 5 mars 2026.'; }), /Datumet/));
test('fel avgörandedatum stoppas', () => assert.match(fel((u) => { u.data.decisionDate = '2026-01-09'; }), /Avgörandedatum/));
test('påhittat belopp stoppas', () => assert.match(fel((u) => { u.body += ' Beloppet var 40 000 kronor.'; }), /belopp/));
test('belägg som inte finns i källan stoppas', () => assert.match(fel((u) => { u.belagg[0].stod = 'Hyresgästen betalade aldrig någon hyra'; }), /Belägget/));
test('kopierad text stoppas', () => assert.match(fel((u) => { u.body += ' Hyresvärden fick inte rätt till ersättning eftersom någon skada inte hade visats i målet. Den prövade frågan gällde bara'; }), /kopierad/));
test('saknad originallänk stoppas', () => assert.match(fel((u) => { u.data.sources = [{ title: 'x', url: 'https://example.com/' }]; }), /inte officiell/));
test('namngiven författare stoppas', () => assert.match(fel((u) => { u.data.author = 'Någon'; }), /författare/));
test('straffrätt i texten stoppas', () => assert.match(fel((u) => { u.body += ' Detta var ett brottmål.'; }), /straffrätt/));
test('redan publicerad källa stoppas', () => { const u = ok(); u.publicerade = [{ slug: 'annan', urls: [url] }]; assert.match(kontrollera(u).join(), /redan publicerad/); });
test('proposition får inte anges som gällande rätt', () => assert.match(fel((u) => { u.kandidat = { ...kandidat, slag: 'prop' }; u.data.type = 'lagstiftning'; u.data.stage = 'ikrafttradd'; }), /proposition/));
test('brottmål sorteras bort vid hämtning', () => { assert.ok(arBrottmal(['B 1-26'], '')); assert.ok(!arBrottmal(['T 1-26'], 'Hyresavtal')); });
test('rättsområden känns igen', () => assert.deepEqual(omradenFor('Vårdnad och umgänge'), ['familjeratt']));
test('inofficiell värd vägras', () => assert.rejects(hamta('https://example.com/'), /officiell/));
