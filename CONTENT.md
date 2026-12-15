# Redaktionell strategi – Kontra Law Firm

Senast uppdaterad: 2026-12-10.

## 1. Två sektioner, två syften

| Sektion | Innehåll | Webbadress |
|---|---|---|
| **Nyheter & analys** (en: Legal Updates & Insights, ar: المستجدات والتحليلات القانونية) | Aktuell rättsutveckling: prejudikat, ny rättspraxis, nya lagar och lagändringar, propositioner, SOU, Ds, EU-rätt, myndighetsbeslut och ändrad myndighetspraxis, med Kontras analys och praktiska konsekvenser. | `/nyheter-och-analys/` |
| **Juridisk kunskap** | Beständiga vägledningar och svar på konkreta juridiska frågor. Uppdateras när rättsläget ändras. | `/juridisk-kunskap/` |

Sektionen är en juridisk publikation, inte en företagsblogg. Originalanalys prioriteras framför återgivning av pressmeddelanden.

## 2. Bevakningsområden

Tvistemål och civilrätt · Migrationsrätt · Medborgarskap · Hyresrätt · Kommersiell hyresrätt · Fastighetsrätt · Entreprenadrätt · Familjerätt · Arvsrätt · Affärsjuridik · Vårdgivarjuridik · Tandvårdsjuridik · Försäkringskassans återkrav inom tandvården.

**Brottmål bevakas inte.** Områdena definieras i `src/data/areas.ts`; en artikel kan bara märkas med områden som finns där.

## 3. Primära rättskällor

Primärkällor går före sekundära sammanfattningar: Högsta domstolen, Högsta förvaltningsdomstolen, Migrationsöverdomstolen, hovrätterna, kammarrätterna, Arbetsdomstolen, EU-domstolen, Europadomstolen, Sveriges riksdag, Regeringskansliet, Svensk författningssamling, Försäkringskassan, Migrationsverket, IVO, TLV och andra relevanta myndigheter.

**Hitta aldrig på** målnummer, rättsfall, lagrum, citat eller juridiska slutsatser. Varje källa anges i artikelns `sources` med utfärdare och länk.

## 4. Artikeltyper och mallar

Mallar finns i `mallar/`. Kopiera rätt mall till `src/content/nyheter/` eller `src/content/kunskap/` och fyll i.

| Typ (`type`) | Mall | Schema.org |
|---|---|---|
| `rattsfallsanalys` | `mallar/rattsfallsanalys.md` | Article |
| `lagstiftning` | `mallar/lagstiftning.md` | NewsArticle |
| `nyhet` | (fri struktur) | NewsArticle |
| `analys` | (fri struktur) | Article |
| `vagledning` | `mallar/vagledning.md` | Article |

### Rättsfallsanalys

Rubrik, ingress, domstol, målnummer/referat, avgörandedatum, publiceringsdatum, rättsområde, Bakgrund, Den rättsliga frågan, Tillämpliga bestämmelser, Domstolens bedömning, Avgörandets utgång, **Kontras juridiska analys**, Praktisk betydelse, primära rättskällor, relaterade artiklar, relevant tjänst och kontaktväg (de tre sista läggs till automatiskt).

En rubrik som börjar med "Kontras" får automatiskt en avskiljare och etiketten "Kontra Law Firms bedömning, inte domstolens", så att domstolens bedömning och Kontras analys alltid hålls isär.

### Lagstiftningsnyhet

Vad förändras? · Vilka berörs? · Nuvarande rättsläge · Föreslagna eller beslutade förändringar · Förarbeten · Ikraftträdande · Övergångsbestämmelser · Praktiska konsekvenser · Kontras analys · Primära rättskällor · Relaterade tjänster.

Fältet `stage` är obligatoriskt: `utredningsforslag`, `remiss`, `lagradsremiss`, `proposition`, `beslutad` eller `ikrafttradd`. Allt utom `ikrafttradd` får automatiskt en tydlig ruta överst om att förslaget inte är gällande rätt. **Presentera aldrig föreslagen lagstiftning som gällande rätt.**

### Vägledning (AEO)

En sida per konkret fråga, t.ex. "Hur överklagar man ett beslut från Migrationsverket?". Fältet `question` är frågan, `shortAnswer` är det korta direkta svaret som visas överst. Därefter fördjupning: förutsättningar, tillvägagångssätt, undantag och frister, rättskällor. Förenkla aldrig så att rekvisit, undantag eller förutsättningar försvinner.

## 5. Metadata

Alla fält valideras vid bygget (`src/content.config.ts`); ett fel stoppar bygget i stället för att publicera något trasigt.

`title`, `slug`, `lang`, `lead` (ingress), `published`, `updated`, `legalReview`, `areas`, `type`, `sources`, `relatedServices`, `relatedArticles`, `seoTitle`, `description` (metabeskrivning), `status`, `translations`, samt typspecifika fält.

## 6. Publiceringsflöde

| Status | Betydelse | Syns publikt? |
|---|---|---|
| `utkast` | Under arbete | Nej, byggs inte |
| `granskning` | Juridisk granskning pågår | Nej |
| `godkand` | Juridiskt godkänd, väntar på publicering | Nej |
| `publicerad` | Publicerad | Ja, från och med `published`-datumet |

Godkännande och publicering är separata steg. Arbetsflöde i GitHub:

1. Skapa en gren och en ny fil från mallen (`status: utkast`).
2. När texten är klar: `status: granskning`, öppna en pull request. Förhandsvisningen (`npm run build:preview`) visar utkast med `noindex`.
3. Juristen granskar i pull requesten och sätter `status: godkand` och `legalReview`.
4. Publicering: sätt `status: publicerad` och `published`, slå ihop till `main`. Bygget uppdaterar automatiskt sitemap, RSS (`/nyheter-och-analys/rss.xml`), llms.txt, rättsområdessidor, arkiv, relaterade artiklar och startsidans redaktionella sektion.

Ett publiceringsdatum i framtiden gör att artikeln dyker upp först vid nästa bygge efter det datumet.

**Datum:** `published` ändras aldrig för att gammalt innehåll ska se nytt ut. Sakliga ändringar anges med `updated`.

## 7. AI i redaktionen

AI får användas för research, strukturering, översättning och språklig bearbetning. AI publicerar aldrig självständigt juridiska analyser eller slutsatser. Allt juridiskt innehåll granskas före publicering. Automatisk bevakning av rättsutvecklingen får förberedas, men skapar endast utkast.

## 8. Språk

Svenska, engelska och arabiska hanteras självständigt. Inte allt översätts:

| Område | Språk |
|---|---|
| Tandvårdsjuridik, kommersiella tvister | Primärt svenska |
| Migrationsrätt, medborgarskap | Svenska, engelska, arabiska |
| Internationell affärsjuridik | Svenska, engelska |

En översättning är en egen fil med `lang: en` eller `lang: ar`, och kopplas till originalet via `translations` i båda filerna. hreflang skapas bara mellan sådana kopplade versioner. Inga mekaniska eller ogranskade översättningar publiceras. Engelska och arabiska sidor byggs i en senare etapp.

## 9. Internlänkning

Varje artikel länkar automatiskt till sina rättsområden (`relatedServices`), till uttryckligen angivna artiklar (`relatedArticles`) och därefter till andra artiklar inom samma område. Exempel: en rättsfallsanalys om återkrav inom tandvården sätter `areas: [aterkrav-tandvard]`, `relatedServices: [aterkrav-tandvard, vardgivarjuridik]` och `relatedArticles: [<vägledningens slug>]`, och länkar då till tjänstesidan om återkrav, vägledningen och sidan för vårdgivare.

## 10. Ingen personexponering

Kontra Law Firm anges som organisation bakom allt innehåll. Inga namngivna författare eller personporträtt.

## 11. Exempelinnehåll

Filer med `example: true` (prefix `exempel-`) finns bara för förhandsvisningen och publiceras aldrig, oavsett status. Ta bort dem när riktiga artiklar finns.


## Redaktionella kategorier (2026-12-15)
Rättspraxis (`rattsfallsanalys`), Lagstiftning (`lagstiftning`), Juridiska analyser (`analys`), Myndighetspraxis (`myndighetspraxis`), Juridiska vägledningar (`vagledning` i samlingen kunskap). `nyhet` finns kvar för korta nyheter. Varje artikel ska ange rättskällor och publiceringsdatum. Inga påhittade rättsfall eller nyheter.
