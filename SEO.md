# SEO, GEO, AEO och AI-sökning – Kontra Law Firm

Senast uppdaterad: 2026-12-29. Status: hela sajten på fem språk. Indexering är avstängd tills lansering beslutas (`SITE_LAUNCHED=1`).

Detta dokument beskriver hur webbplatsen är byggd för att kunna hittas via traditionella sökmotorer och AI-baserade söktjänster. Det bygger på respektive tjänsts officiella dokumentation (länkar nedan). Inga rankingfaktorer har hittats på, och ingen framtida synlighet garanteras.

## 1. Mål

Det kommersiella målet är kvalificerade klientförfrågningar, inte trafik i sig. Fyra parallella spår:

| Spår | Vad det betyder här |
|---|---|
| SEO | Tekniskt korrekt, snabb, indexerbar webbplats med tydlig struktur och internlänkning. |
| GEO | Innehåll som generativa söktjänster lätt kan förstå, identifiera och citera: definitioner, primärkällor, datum, konsekventa företagsuppgifter. |
| AEO | Varje konkret juridisk fråga får en egen sida som börjar med ett kort, direkt svar följt av fördjupning. |
| Lokal SEO | Konsekventa uppgifter (NAP) för Stockholm, förberett för Google Business Profile och Bing Places. |

Tjänster som avses: Google Search, AI Overviews, AI Mode, Gemini, Bing, Microsoft Copilot, ChatGPT Search, Perplexity och Claude med webbsökning.

## 2. Teknisk grund (implementerad)

- **Statiskt genererad HTML** med Astro. Allt juridiskt innehåll, navigation och kontaktuppgifter finns i HTML utan JavaScript. Bara två korta inbyggda skript finns (årtal och stängning av menyer).
- **Semantisk HTML**: en `h1` per sida, `header`/`nav`/`main`/`article`/`aside`/`footer`, brödsmulor som `nav` + `ol`.
- **Unika titlar och metabeskrivningar** per sida (`src/components/Seo.astro`). Artiklar kan ha egen `seoTitle`.
- **Självrefererande canonical** på varje sida.
- **hreflang**: alla fasta sidor finns på sv, en, ar, fa och ru med ömsesidig hreflang och `x-default` till svenska. Adresserna styrs av `src/i18n/index.ts`. Artiklar får hreflang bara när en granskad översättning anges i `translations`.
- **Arabiska och persiska**: `dir="rtl"`, spegelvänd layout, telefonnummer och e-post isolerade i rätt läsriktning. Logotypen speglas aldrig.
- **XML-sitemap** byggs av de färdiga sidorna: bara indexerbara sidor, med samma hreflang som i HTML. Tomma översikter (Aktuellt innan första artikeln) har `noindex` och kommer med automatiskt när innehåll finns.
- **robots.txt** genereras vid bygget (`src/pages/robots.txt.ts`), se avsnitt 4.
- **Indexeringskontroll**: `meta robots` per sida; 404 och förhandsvisningsbyggen får `noindex`.
- **Breadcrumbs** synligt och som `BreadcrumbList`.
- **Permanenta, beskrivande webbadresser** på svenska utan datum: `/nyheter-och-analys/<slug>/`, `/juridisk-kunskap/<slug>/`, `/rattsomraden/<område>/`.
- **Open Graph** och Twitter-kort med logotypbild (`/brand/og.png`).
- **HTTP-status och 301**: `404.html` finns. 301-omdirigeringar läggs i `public/_redirects` (Cloudflare Pages-format). GitHub Pages kan inte göra riktiga 301:or, därför rekommenderas Cloudflare Pages som värd (se avsnitt 8).
- **Prestanda**: självhostade variabla typsnitt (endast de teckenuppsättningar som behövs laddas), ingen JS, logotyp som SVG med fasta mått (ingen layoutförskjutning). Mål enligt brief: LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1, mätt på verkliga användare via Search Console (CrUX) efter lansering.
- **Bilder**: ange alltid beskrivande `alt`. Använd WebP/AVIF via Astros `<Image>` när fotografier tillkommer.

## 3. Strukturerade data (JSON-LD)

Implementerat i `src/lib/schema.ts`. Endast typer som motsvarar synligt innehåll:

| Typ | Var |
|---|---|
| `LegalService` (som även är `LocalBusiness`/`Organization`) | En nod med `@id` `https://kontralaw.com/#organization`, refereras från alla sidor. Namn, adress, telefon, e-post, organisationsnummer, språk, verksamhetsområde Sverige. |
| `WebSite` | Startsidan. |
| `WebPage` / `CollectionPage` | Varje sida. |
| `BreadcrumbList` | Alla undersidor. |
| `Article` | Rättsfallsanalyser, analyser och vägledningar. |
| `NewsArticle` | Nyheter och lagstiftningsnyheter. |
| `Service` | Alla rättsområden, vårdgivarsidor och landningssidor. |
| `FAQPage` | Kontaktsidan, på alla språk. |

Författare och utgivare är alltid organisationen. Inga personer, omdömen, betyg, certifieringar eller meriter. `BlogPosting` används inte eftersom sektionen inte är en blogg. `FAQPage` finns på kontaktsidan, där samma frågor syns för besökaren. Google visar sedan 2023 FAQ-utdrag i princip bara för myndigheter och vårdsajter, så märkningen ger främst tydlighet, inte utökade sökträffar.

## 4. Sökrobotar: AI-sökning tillåten, AI-träning blockerad

Briefen kräver att tillåtelse för AI-sökning inte automatiskt innebär tillåtelse för AI-träning. Nuvarande `robots.txt`:

| Robot | Ägare | Syfte enligt officiell dokumentation | Inställning |
|---|---|---|---|
| Googlebot | Google | Sök, AI Overviews och AI Mode | Tillåten |
| Google-Extended | Google | Träning av Googles modeller **och grounding i Googles AI-produkter utanför Sök**. Påverkar inte Sök, AI Overviews eller AI Mode. | Blockerad (se beslutspunkt nedan) |
| Bingbot | Microsoft | Bing och Copilot | Tillåten |
| OAI-SearchBot | OpenAI | ChatGPT Search | Tillåten |
| GPTBot | OpenAI | Träning | Blockerad |
| ChatGPT-User | OpenAI | Hämtning på användares begäran (robots.txt gäller inte alltid) | Tillåten |
| Claude-SearchBot | Anthropic | Claudes sökresultat | Tillåten |
| Claude-User | Anthropic | Hämtning på användares begäran | Tillåten |
| ClaudeBot | Anthropic | Träning | Blockerad |
| PerplexityBot | Perplexity | Perplexitys sökresultat, inte träning | Tillåten |
| Perplexity-User | Perplexity | Hämtning på användares begäran | Tillåten |
| Applebot / Applebot-Extended | Apple | Sök / träning | Tillåten / Blockerad |
| CCBot | Common Crawl | Öppet dataset, används ofta för träning | Blockerad |
| Meta-ExternalAgent | Meta | Träning | Blockerad |

**Beslutspunkt för Kontra:** Att blockera `Google-Extended` stänger även av grounding i Gemini-appar och andra Google AI-produkter utanför Sök. Vill Kontra synas i Gemini (utanför Google Sök) bör `Google-Extended` tillåtas, vilket också tillåter träning. Beslutet ska fattas separat.

**Cloudflare:** Om sajten ligger bakom Cloudflare, kontrollera Security → Bots och "AI Scrapers and Crawlers"/"Block AI bots" så att sökrobotarna ovan inte blockeras oavsiktligt, och att "Managed robots.txt" inte skriver över filen. Verifiera med Search Console (URL-inspektion) och Bing Webmaster Tools efter lansering.

**Källor:** [OpenAI – Overview of OpenAI crawlers](https://developers.openai.com/api/docs/bots), [Anthropic – Does Anthropic crawl data from the web](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler), [Google – Google-Extended](https://developers.google.com/crawling/docs/google-extended), [Perplexity – Perplexity crawlers](https://docs.perplexity.ai/docs/resources/perplexity-crawlers.md).

### llms.txt

`/llms.txt` genereras från redan publicerat innehåll. Det är ett frivilligt förslag ([llmstxt.org](https://llmstxt.org)), inte en etablerad rankingfaktor eller ett krav från någon av tjänsterna ovan. Den innehåller inget som inte också står på sajten.

### Inga tricks

Ingen dold text, ingen särskild version av innehållet för AI-robotar, ingen cloaking.

## 5. GEO och AEO i innehållet

Se `CONTENT.md` för detaljer. Kort:

- Varje vägledning besvarar **en** konkret fråga och börjar med ett **kort svar** (synligt på sidan, inte bara i metadata).
- Juridiska definitioner skrivs ut. Rekvisit, undantag och frister utelämnas inte.
- **Primära rättskällor** listas på varje artikel med länk till domstol, riksdagen, regeringen eller myndighet.
- **Publiceringshistorik** syns: publicerad, uppdaterad, juridiskt granskad.
- **Jurisdiktion**: svensk rätt anges uttryckligen. Lagförslag märks med skede och presenteras aldrig som gällande rätt.
- **Konsekventa företagsuppgifter** från en enda källa: `src/data/site.ts`.

## 6. Lokal SEO

Företagsuppgifter (används identiskt överallt):

Kontra Law Firm · Org.nr 556864-4974 · 079 342 49 77 · info@kontralaw.com · c/o Places, Fridhemsgatan 45, 112 46 Stockholm

- Google Business Profile och Bing Places: kontrollera först att verksamheten uppfyller behörighetskraven för en c/o-adress (kontor där kunder kan tas emot eller serviceområde). Använd exakt samma namn, adress och telefonnummer.
- Inga lokala landningssidor för orter där Kontra saknar verksamhet.
- Söksintentioner att täcka med riktiga sidor: juristbyrå Stockholm, jurist tvistemål Stockholm, jurist migrationsrätt, jurist familjerätt Stockholm, arabisktalande jurist (uppfylls av /ar/), English-speaking law firm Stockholm, jurist för tandläkare, jurist för vårdgivare, jurist kommersiell hyresrätt.
- Kontra marknadsförs inte som advokatbyrå. Ordet "advokat" används inte om byrån.

## 7. Mätning

Förberett, aktiveras vid lansering:

| Verktyg | Hur |
|---|---|
| Google Search Console | Verifiera domänen via DNS. Skicka in `sitemap-index.xml`. |
| Bing Webmaster Tools | Importera från Search Console. Följ AI-prestanda där rapporten finns. |
| Cloudflare Web Analytics | Sätt miljövariabeln `PUBLIC_CF_ANALYTICS_TOKEN` vid bygget. Cookiefri. |
| IndexNow | Aktivera "Crawler Hints" i Cloudflare, eller lägg till ett byggsteg som pingar IndexNow med nya och ändrade URL:er från sitemapen. |
| Klick på telefon och e-post | Länkarna har `data-track="phone"` / `data-track="email"`. Cloudflare Web Analytics saknar egna händelser, så klickmätning kräver ett cookiefritt verktyg med händelser (t.ex. Plausible eller Umami) om det önskas. |

**Dataskydd:** Inget innehåll från kontaktformulär, ärendeuppgifter, patientuppgifter eller andra känsliga uppgifter skickas till analysverktyg. Endast att ett klick eller en förfrågan skett räknas.

**Mätetal:** organisk trafik, indexerade URL:er, sökordspositioner och klickfrekvens (Search Console/Bing), AI-hänvisningar (referrers som chatgpt.com, perplexity.ai, copilot.microsoft.com, gemini.google.com, claude.ai, där de syns), kvalificerade förfrågningar och konverteringsgrad (manuell klassning av inkomna förfrågningar), trafik per språk (`/`, `/en/`, `/ar/`, `/fa/`, `/ru/`), per rättsområde och per affärsområde (via URL-struktur).

## 8. Driftsättning

Rekommendation: **Cloudflare Pages** kopplat till GitHub-repot. Bygg: `npm run build`, utdata: `dist`. Ger riktiga 301:or (`_redirects`), headers (`_headers`), Web Analytics och IndexNow. GitHub Pages fungerar också, men utan 301-omdirigeringar och egna headers.

## 9. Kontroll före publicering

`npm run check` (typer och att alla språk är kompletta), `npm test` (nyhetskontrollen) och `npm run build && npm run granska` (titlar, beskrivningar, canonical, hreflang, länkar, strukturerad data, kontaktuppgifter, sitemap).

## 10. Öppna punkter

- Integritetspolicy måste skrivas och godkännas före lansering.
- Översättningarna till en, ar, fa och ru bör läsas av någon med juridisk språkkompetens.
- Google Search Console, Bing Webmaster Tools och Google Business Profile kräver byråns konton.
