# kontralaw.com

Statisk hemsida för Kontralaw, byggd för GitHub Pages. Ingen byggprocess: varje sida är en vanlig `index.html` i sin mapp.

## Struktur

- `index.html` – startsidan
- `tjanster/`, `om-oss/`, `fragor-och-svar/`, `kontakt/` – undersidor
- `assets/` – CSS och logga
- `sitemap.xml`, `robots.txt` – för sökmotorer
- `llms.txt` – sammanfattning för AI-tjänster (GEO)

Varje sida har schema.org-data (JSON-LD) för organisationen, brödsmulor och, där det passar, tjänster och FAQ.

## Publicera med GitHub Pages

1. Settings → Pages → Source: *Deploy from a branch*, välj `main` och `/ (root)`.
2. För egen domän: lägg till domänen under Pages och peka DNS enligt GitHubs instruktioner. GitHub skapar då en `CNAME`-fil.

Obs: Pages för privata repon kräver GitHub Pro eller högre.

## Förhandsvisa lokalt

```sh
python3 -m http.server 8000
```
