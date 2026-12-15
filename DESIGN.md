# Kontra Law Firm – designsystem v4

Gren: `design-v4`. Tidigare versioner sparade: `design-v3-arkiv` (v3), `design-v2-arkiv` (v2).
Gäller hela webbplatsen sedan 2026-12-15 (layout `src/layouts/Base.astro`, stilar `src/styles/site.css`). Återställningspunkt före helomarbetningen: grenen `arkiv-fore-helomarbetning`.

## 1. Varför v3 såg AI-genererad ut (granskat i webbläsare)
- Jättestor, tunn grotesk med punkt efter varje ord ("Rådgivning. Företrädande. Tvistelösning.") – ett vanligt minimalist-mallgrepp.
- Ingen varumärkesnärvaro: gammal ordbild, ingen vinröd, inget av den nya K-logotypen.
- Samma mönster upprepat tre gånger: rubrik till vänster, lista till höger, pil efter varje rad.
- Små grå etiketter över rubriker ("Prioriterat område"), mörkt fullbreddsblock utan motiv, hårlinjer överallt.
- Mobilkontrollen hette bara "Meny" bredvid en centrerad logga som tog all uppmärksamhet.

## 2. Observationer från Legora (legora.com, 1440 px och 375 px, inbyggd webbläsare)
- Rubriker: en grotesk, vikt 400, radavstånd 1,0, spärrning cirka −1 %. H1 ≈ 56 px, H2 ≈ 41 px vid 1440. Aldrig fet, aldrig kursiv.
- Brödtext 15–18 px, gråton #68655E mot bakgrund #FAFAF9, text #0D1016.
- Header ≈ 80 px hög, logga centrerad, få menyval, en enda fylld knapp.
- Stora ytor med en sak i taget: en rubrik, en kort ingress, en bild. Mycket luft mellan sektionerna (≥ 120 px).
- Bilder rakkantade och stora; inga ikoner, inga kort med skuggor.
- Sidfot: sex kolumner med enkla länkar utan rubriker, stort ordmärke, liten juridisk rad längst ned.
- Mobil: samma ordning, rubriken 34 px, sidmarginal 15–16 px, sidfoten blir dragspel.
Vi lånar principerna (en typsnittsfamilj, låg vikt, mycket luft, få element), inte deras SaaS-uttryck (produktbilder, 3D, karuseller, pillerknappar).

## 3. Färger
| Token | HEX | Användning | Motivering |
|---|---|---|---|
| `--paper` | #F8F7F4 | Bakgrund | Varm, nästan vit; mindre bländande än ren vit, nära Legoras #FAFAF9 men inte beige. |
| `--ink` | #191614 | Text, linjer, knapp | Logotypens egen färg, så text och logga har exakt samma svärta. |
| `--muted` | #69635C | Sekundär text | 5,6:1 mot paper (WCAG AA). |
| `--rule` | #DCD8D1 | Radlinjer i listor | Syns men konkurrerar inte. |
| `--wine` | #4C0E20 | Hero, hover, prioriterad rubrik | Varumärkets vinröda. Bär identiteten; används på en stor yta i stället för i många små detaljer. |
| `--cream` | #F5EAE1 | Text på vinrött, vårdgivarsektionen | Varumärkets ljusa färg. 12:1 mot vinrött. |
Ingen marinblå, inga gradienter, inga transparenta glasytor.

## 4. Typografi
- **Schibsted Grotesk** (variabel, SIL OFL, fontsource). Skandinavisk tidningsgrotesk: varmare och mer textnära än Inter, öppna former nära Legoras egen grotesk. Kontrasterar mot logotypens antikva utan att konkurrera.
- **IBM Plex Sans Arabic** (OFL) för arabiska, samma låga kontrast och lugna rytm. Installerad, kopplas in när den arabiska versionen byggs.
- En vikt, 400. Ingen kursiv, inga versaletiketter.

| Stil | Storlek | Radavstånd | Spärrning |
|---|---|---|---|
| Display (H1) | clamp(44 → 92 px) | 0,98 | −3,5 % |
| H2 | clamp(32 → 50 px) | 1,04 | −2,5 % |
| H3 / listposter | clamp(22 → 28 px) | 1,2 | −1,2 % |
| Ingress | clamp(18 → 21 px) | 1,5 | 0 |
| Brödtext | 17 px | 1,55 | 0 |
| Liten | 15 px | 1,45 | 0 |

## 5. Grid, marginaler och rytm
- 12 kolumner, max innehållsbredd 1360 px, gutter 24 px (16 px mobil).
- Sidmarginal 40 px (≥ 1100), 32 px (721–1100), 20 px (≤ 720).
- Sektionsavstånd 136 / 112 / 80 px. Bas 8 px.
- Standardsektion: rubrik i kolumn 1–4, innehåll i kolumn 6–12. Under 960 px staplas allt.
- Brytpunkter: 1100, 960 (menyn fälls ihop), 720, 560 (rättsområden i en kolumn).

## 6. Komponenter
- **Knapp:** en stil. 48 px hög, 2 px hörn, svart med ljus text; på vinrött ljus med svart text. I headern samma knapp men endast kontur (diskret), så att headern inte konkurrerar med herons "Kontakta oss".
- **Länkar:** understrykning 1 px, offset 0,22 em. Hover byter färg till vinrött. Inga pilar.
- **Listor:** radlinjer som avgränsning, svart linje överst. Inga kort, inga ikoner.
- **Bilder:** inga i denna version. Bättre utan bilder än med generiska. Om licensierade fotografier tas fram: rakkantade, fullbredd eller sex kolumner, inga filter.
- **Logotyp:** officiella filer i `public/brand/official/`, oförändrade. Horisontell logga i headern (40 px hög, 28 px mobil), ordmärket i sidfoten. Logotypen läggs bara på ljus bakgrund eftersom det inte finns någon godkänd ljus variant. Den speglas aldrig i RTL.

## 7. Header och hero – tre riktningar
- **A. Vinrött fält** (vald). Ljus header med loggan till vänster, menyn till höger. Under den ett fullbrett, rakkantat vinrött fält som fyller första skärmen: stor rubrik högst upp, ingress och knapp längst ned.
- **B. Centrerad textyta.** Allt ljust. Meny till vänster, logga centrerad, språk och kontakt till höger. Rubrik, ingress och knapp centrerade mitt på skärmen.
- **C. Index.** Ljus första skärm med rubrik och ingress till vänster och de tio rättsområdena som en lista till höger. Mycket funktionellt, men dubblerar sektion 2 och saknar varumärkesfärg. Skärmbilder: `granskning/v4/`.

**Varför A:** C är tydlig men ger samma innehåll två gånger och känns som en katalog. B är korrekt men ser ut som tusen andra minimalistiska sajter, Legora-klonen inräknad; identiteten bärs bara av loggan. A gör varumärkets vinröda till den första upplevelsen, utan dekor: ingen symbol, inget kort, ingen gradient. Kompositionen (rubrik upptill, ingress nedtill) ger spänning utan extra element och fungerar likadant i RTL. Risken med A är att en stor färgyta kan kännas tung; den hålls därför till första skärmen och följs direkt av ljusa sektioner.

## 8. Startsidans sektioner
1. Hero. 2. Rättsområden (10 länkar). 3. För vårdgivare (ljus varumärkesyta, återkrav prioriterat, länk till landningssidan om återkrav). 4. Nyheter & analys (visar bara publicerade, verkliga artiklar; i dag ett kort besked om att analyser publiceras efter granskning). 5. Kontakt (klickbart telefonnummer och e-post, inget formulär).

## 9. Öppna punkter som kräver byråns beslut
- Integritetspolicy: sidan finns som platshållare (noindex, utanför sitemap). Text måste skrivas och godkännas.
- Fullmakt för nedladdning: förberedd i `src/data/downloads.ts`. Visas först när en juridiskt godkänd fil läggs i `public/dokument/`.
- Engelska och arabiska: språkväljaren visar EN/AR nedtonade tills sidorna finns och är granskade.
- Kontaktformulär: används inte. Kräver säker lösning innan det övervägs.

## 10. Undersidor
- Alla undersidor använder samma byggstenar: `PageHead` (brödsmulor, H1, ingress), sektioner med rubrik i kolumn 1–4 och innehåll i kolumn 6–12, radlistor (`.rows`, `.entries`) och `ContactBlock` längst ned.
- Rättsområden visas som en lista med område och målgrupp, utan kort och utan gruppindelning.
- Artiklar: brödtext i kolumn 1–7 (max 40 em), faktaruta i kolumn 9–12 (avgörande, lagstiftningsläge, publicering, rättskällor, relaterat).
- Exempelartiklar markeras "Exempel, ej publicerad" och byggs bara i förhandsvisningen, aldrig i den publicerade versionen.
- Texterna är omskrivna för att låta som en erfaren jurist: korta meningar, inga slogans, inga löften om utfall. Brottmål nämns inte.
