# Nyhetsflödet

Daglig bevakning av officiella källor. Flödet skriver utkast. **Inget publiceras utan byråns godkännande av exakt den texten.**

| Steg | Kommando (`npm run redaktion …`) | Vad som händer |
|---|---|---|
| 1 | `hamta [dagar]` | Läser domstolarnas öppna API, riksdagens öppna data (propositioner och SFS) och Migrationsverkets RSS. Sorterar bort straffrätt, irrelevanta ämnen och allt som redan har hanterats. Sparar källtexten. |
| 2 | (skrivs av Claude) | Ett utkast `utkast/<slug>.md` och `utkast/<slug>.belagg.json` med `nyckel` och minst tre `{pastaende, stod}`, där `stod` är ordagrant ur källan. |
| 3 | `kontrollera <slug>` | Hämtar originalkällan på nytt och prövar utkastet (se nedan). |
| 4 | `godkann <slug> <cmsg_id>` | Registrerar byråns godkännande med textens kontrollsumma. |
| 5 | `publicera <slug>` | Kräver godkännande av oförändrad text och ny godkänd kontroll. Skriver artikeln till `src/content/nyheter/`. Därefter bygg, incheckning och driftsättning. |
| – | `andra <slug>` / `avpublicera <slug> [skäl]` / `avvisa <nyckel eller slug> [skäl]` / `status` | Ändring kräver nytt godkännande. Den gamla versionen ligger kvar tills dess. |

Kön ligger utanför repot (`KONTRA_KO`, standard `/mnt/project-files/nyhetsko/`), eftersom repot är publikt. Där finns `register.json` (dubblettskydd), `logg.jsonl` (alla händelser och fel), `godkannanden.jsonl`, `underlag/`, `utkast/` och `arkiv/`.

## Kontrollen stoppar
Lagrum, SFS-nummer, målnummer, rättsfall, förarbeten, datum, belopp, tider och citat som inte finns i källan. Fel domstol, målnummer eller avgörandedatum. Saknad länk till originalet eller inofficiell källa. Belägg som inte är ordagranna. Text som är kopierad (14 ord i följd). Straffrätt, ordet advokatbyrå, namngiven författare, saknat avsnitt "Praktisk betydelse", dubbletter.

Kontrollen är maskinell. Den kan inte avgöra om en juridisk slutsats är riktig. Det gör byrån vid godkännandet.

## Skrivregler
Egen, kort text. Rubrik, ingress, bakgrund, domstolens bedömning (eller vad som ändras) och praktisk betydelse. Inga namn på parter, domare eller andra personer. Förslag beskrivs aldrig som gällande rätt. Slutsatser som går längre än källan utelämnas. Kan en uppgift inte verifieras skrivs ingen artikel.

## Test
`npm test` prövar kontrollen med påhittat testmaterial.
