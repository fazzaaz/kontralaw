// Fotografier. Alla är fria att använda enligt Unsplash License (https://unsplash.com/license):
// kommersiell användning tillåten, ingen attribution krävs (vi anger ändå fotograf här och i IMAGES.md).
// Bilderna levereras från Unsplash bildserver (imgix) i moderna format (AVIF/WebP via auto=format),
// i rätt storlek per skärm (srcset) och alltid i gråskala (sat=-100) för ett enhetligt svartvitt bildspråk.
export type Photo = { id: string; alt: string; author: string; page: string; w: number; h: number };

export const PHOTOS = {
  hero: { id: 'photo-1560963018-4d9bd4c4b72a', alt: 'Betongvalv i ett modernt byggnadsverk i Zürich, i svartvitt', author: 'Florian Schmid', page: 'https://unsplash.com/photos/white-concrete-wall-yDgg69ofPO8', w: 6000, h: 4000 },
  care: { id: 'photo-1520529890308-f503006340b4', alt: 'Ljus betongvägg med en smal trappa, i svartvitt', author: 'Rubén García', page: 'https://unsplash.com/photos/photography-of-white-concrete-stairs-R-wQExeiGrc', w: 6000, h: 4000 },
  careHead: { id: 'photo-1672696297579-11fcd726c6e5', alt: 'Geometriska stenblock i ljus och skugga, i svartvitt', author: 'Luis de Leon', page: 'https://unsplash.com/photos/a-black-and-white-photo-of-concrete-blocks-ZRw1-O_RZ9g', w: 6000, h: 4000 },
  about: { id: 'photo-1663343010955-fa05ac3fe9d7', alt: 'Fasad som löper mot en flyktpunkt, i svartvitt', author: 'Luca', page: 'https://unsplash.com/photos/a-tall-building-with-many-windows-aWx4re7N3zA', w: 6000, h: 4000 },
} satisfies Record<string, Photo>;

const BASE = 'https://images.unsplash.com/';
// ar = bildförhållande, t.ex. '4:5'. Bredderna täcker mobil till retina-desktop.
export function photoSrc(p: Photo, ar: string, widths = [480, 720, 960, 1280, 1600, 2000]) {
  const [aw, ah] = ar.split(':').map(Number);
  const url = (w: number) => `${BASE}${p.id}?auto=format&fit=crop&sat=-100&q=68&w=${w}&ar=${ar}`;
  return { src: url(widths[2]), srcset: widths.map((w) => `${url(w)} ${w}w`).join(', '), width: 1200, height: Math.round((1200 * ah) / aw) };
}
