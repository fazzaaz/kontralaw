# Kontra Law Firm – designsystem: Pure Editorial

Gäller från 2026-12-15 och ersätter den vinröda (v4) och den blåvita versionen (arkiverad på grenen `arkiv-blavit-v5`). Princip: subtrahera snarare än lägga till. Variation skapas med fotografi, typografisk hierarki, proportioner och layout, aldrig med accentfärger eller dekor.

## 1. Färger (monokrom)
| Token | Värde | Användning |
|---|---|---|
| `--paper` | #FFFFFF | Huvudbakgrund |
| `--paper-2` | #F7F7F7 | Sekundära ytor (vårdgivarsektionen på startsidan) |
| `--rule` | #E5E5E5 | Linjer |
| `--muted` | #666666 | Sekundär text |
| `--ink` | #161616 | Text, knappar, mörka sektioner |

Inga blå, vinröda, beige eller gröna toner. Mörk sektion används sparsamt (bara återkravsavsnittet på Vårdgivare).

## 2. Typografi
Instrument Sans, rubriker vikt 450, brödtext 400. Display clamp(40–68 px), H1 clamp(36–56 px), H2 clamp(28–40 px), H3 clamp(20–24 px). Kyrilliska sätts i Golos Text, arabiska och persiska i IBM Plex Sans Arabic utan negativ spärrning. Inga punkter efter rubriker, inga dekorativa kursiver, inga versalrubriker. Radlängd för brödtext max cirka 40 em.

## 3. Proportioner
Marginal 48/32/20 px (desktop/surfplatta/mobil), maxbredd 1344 px, 12-kolumnsgrid. Sektionsavstånd cirka 92 px desktop, 76 px surfplatta, 56 px mobil (`.sec--compact` 48–72 px). Hero 440–580 px hög på desktop; början av rättsområdena syns inom första skärmen vid 1440×900.

## 4. Fotografi
Svartvita arkitekturfotografier (betong, sten, trappor, perspektiv) från Unsplash under Unsplash-licensen. Källor och licenser i `IMAGES.md`, data i `src/data/photos.ts`, komponent `src/components/Photo.astro` (srcset 480–2000 px, moderna format via `auto=format`, gråskala via `sat=-100`, lazy loading utom hero). Varje foto används bara en gång. Inga AI-bilder, klubbor, vågskålar, handslag, kostymer eller iscensatta möten. Fotona hämtas från Unsplashs CDN; de bör laddas ned och läggas i repot när miljön tillåter det.

## 5. Logotyp
Bara officiella filer, oförändrade (`public/brand/official/`). Header: horisontell logotyp. Den beskurna K-symbolen används diskret i sidfoten (34 px), aldrig som stort dekorativt element.

## 6. Komponenter
- Kontakt överst på startsidan: frågan ”Har du en juridisk fråga? Kontakta oss direkt” och tre knappar (WhatsApp svart, telefon och e-post i kontur). Samma knappar i sidhuvudet på tjänstesidor och Kontakt.
- Permanent WhatsApp-ikon: svart kvadrat 48 px, längst ned vid radslutet (höger, vänster i RTL). Ingen animation, ingen skugga.
- Språkväljare: egennamn (Svenska, English, العربية, فارسی, Русский) i en enkel lista i headern och i sidfoten.
- Knappar: svart fylld (`.btn`), svart kontur (`.btn--line`), vit på mörk yta (`.btn--white`). Inga rundade hörn, inga skuggor.
- Rättsområden: öppen tvåkolumnslista med tunna linjer och diskreta pilar. Inga kort, ikoner eller färgade paneler.
- Vårdgivare på startsidan: ljusgrå asymmetrisk sektion med foto i kolumn 1–5 och text i 7–12.
- Sidhuvud på undersidor: brödsmulor, H1 och ingress i kolumn 1–6, valfritt foto i 8–12.
- Aktuellt: publikationslista med kategori och datum i kolumn 1–3, rubrik och ingress i 5–12. Ingen bloggkortslayout.
- WhatsApp: monokrom textlänk/konturknapp till wa.me med förifylld text på sv/en/ar, alltid med varningen om känsliga uppgifter.

## 7. Förbjudet
Gradienter, bento, glas, svävande kort, starkt rundade hörn, dekorativa skuggor, badges, stora logotypsymboler, onödiga animationer, upprepade kontaktsektioner, slogans och marknadsföringstext.

## 8. Test
Varje designändring kontrolleras live vid 1440, 1280, 768 och 390 px (horisontell overflow, en H1 per sida, bilder laddas, mobilmeny).

## 9. Öppna punkter som kräver byråns beslut
- Integritetspolicy: sidan finns som platshållare (noindex, utanför sitemap). Text måste skrivas och godkännas.
- Fullmakt för nedladdning: förberedd i `src/data/downloads.ts`. Visas först när en juridiskt godkänd fil läggs i `public/dokument/`.
- Kontaktformulär: används inte. Kräver säker lösning innan det övervägs.

## 10. Undersidor
- Alla undersidor använder samma byggstenar: `PageHead` (brödsmulor, H1, ingress), sektioner med rubrik i kolumn 1–4 och innehåll i kolumn 6–12, radlistor (`.rows`, `.entries`) och `ContactBlock` längst ned.
- Rättsområden visas som en lista med område och målgrupp, utan kort och utan gruppindelning.
- Artiklar: brödtext i kolumn 1–7 (max 40 em), faktaruta i kolumn 9–12 (avgörande, lagstiftningsläge, publicering, rättskällor, relaterat).
- Exempelartiklar markeras "Exempel, ej publicerad" och byggs bara i förhandsvisningen, aldrig i den publicerade versionen.
- Texterna är omskrivna för att låta som en erfaren jurist: korta meningar, inga slogans, inga löften om utfall. Brottmål nämns inte.

## 11. Texter (2026-12-15)
Texterna på startsidan, rättsområdena, Vårdgivare, Aktuellt, Om oss, Kontakt och i sidfoten är byråns egna och ligger i `src/i18n/sv.ts`. Ändra dem inte till marknadsföringsspråk. Navigation: Rättsområden, Vårdgivare, Aktuellt, Om oss, Kontakt (Kontakt är ett vanligt menyval). Aktuellt-sektionen på startsidan visas bara när det finns publicerade, granskade artiklar.
