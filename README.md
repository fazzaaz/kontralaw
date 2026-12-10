# kontralaw.com

Webbplats för Kontra Law Firm. Byggd med [Astro](https://astro.build) som statisk HTML.

- Strategi för sökmotorer och AI-sökning: [SEO.md](SEO.md)
- Redaktionell strategi och publiceringsflöde: [CONTENT.md](CONTENT.md)
- Artikelmallar: [mallar/](mallar/)

## Kom igång

```sh
npm install
npm run dev            # lokal utvecklingsserver
npm run build          # produktionsbygge till dist/ (endast publicerat innehåll)
npm run build:preview  # förhandsvisning till dist-preview/ (utkast och exempel synliga, noindex)
```

## Struktur

```
src/
  content/nyheter/     Nyheter & analys (Markdown)
  content/kunskap/     Juridisk kunskap (Markdown)
  content.config.ts    Metadata och validering för artiklar
  data/site.ts         Företagsuppgifter (enda källan)
  data/areas.ts        Rättsområden
  data/nav.ts          Huvudnavigation
  layouts/             Sidmall och artikelmall
  components/          Seo, sidhuvud, sidfot, redaktionella listor
  pages/               Sidor, RSS, robots.txt, llms.txt
public/brand/          Officiell logotyp (oförändrad)
mallar/                Mallar för nya artiklar
```

## Första designetappen

Byggt: svensk startsida, Nyheter & analys (översikt, filtrering per rättsområde, arkiv, RSS, artikelmallar) och Juridisk kunskap. Länkar i huvudmenyn till rättsområden, För vårdgivare, Om Kontra och Kontakt pekar på sidor som byggs i nästa etapp.
