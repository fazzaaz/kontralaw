// Fotografier. Alla är fria att använda enligt Unsplash License (https://unsplash.com/license):
// kommersiell användning tillåten, ingen attribution krävs (vi anger ändå fotograf här och i IMAGES.md).
// Webbplatsens bilder ligger i public/img/: beskurna till rätt bildförhållande, i gråskala, som WebP
// i bredderna 480–2000 px. Artikelbilder kan fortfarande anges med Unsplash-id (id) och hämtas då från Unsplash bildserver.
export type Photo = { id?: string; file?: string; ar?: string; alt: string; author: string; page: string; w: number; h: number };

export const PHOTOS = {
  hero: { file: 'hero-pelare', ar: '5:4', alt: 'Korintiska kolonner under ett klassiskt fasadkrön, i svartvitt', author: 'Margaret Giatras', page: 'https://unsplash.com/photos/eBc5uFv_9aw', w: 4192, h: 2359 },
  care: { file: 'vard-gang', ar: '4:5', alt: 'Människor vid entrén till en modern kontorsbyggnad, i svartvitt', author: 'Anthony Tyrrell', page: 'https://unsplash.com/photos/Bl-LiSJOnlY', w: 3598, h: 5325 },
  careHead: { file: 'vardgivare-rum', ar: '4:3', alt: 'Ljust mötesrum med glasväggar och ett långt bord, i svartvitt', author: 'Nastuh Abootalebi', page: 'https://unsplash.com/photos/eHD8Y1Znfpk', w: 2301, h: 1536 },
  about: { file: 'om-mote', ar: '4:3', alt: 'Två personer i samtal vid ett bord med datorer, i svartvitt', author: 'Charles Deluvio', page: 'https://unsplash.com/photos/Lks7vei-eAg', w: 5418, h: 3612 },
  areas: { file: 'omraden-kolonner', ar: '4:3', alt: 'Kolonnrad framför en domstolsbyggnad, i svartvitt', author: 'Sebastian Schuster', page: 'https://unsplash.com/photos/iWcqIy4mllQ', w: 3709, h: 4947 },
  contact: { file: 'kontakt-overgang', ar: '4:3', alt: 'Person som korsar ett övergångsställe, sett uppifrån, i svartvitt', author: 'Ryoji Iwata', page: 'https://unsplash.com/photos/wUZjnOv7t0g', w: 4540, h: 6810 },
  news: { file: 'aktuellt-golv', ar: '4:3', alt: 'Schackrutigt marmorgolv, i svartvitt', author: 'Haberdoedas', page: 'https://unsplash.com/photos/7XSmv0LDaSg', w: 6000, h: 8000 },
} satisfies Record<string, Photo>;

const LOCAL_WIDTHS = [480, 800, 1200, 1600, 2000];
const BASE = 'https://images.unsplash.com/';
// ar = bildförhållande, t.ex. '4:5'. Lokala bilder är redan beskurna till sitt eget förhållande (p.ar).
export function photoSrc(p: Photo, ar: string, widths = [480, 720, 960, 1280, 1600, 2000]) {
  const [aw, ah] = (p.file ? p.ar ?? ar : ar).split(':').map(Number);
  const height = Math.round((1200 * ah) / aw);
  if (p.file) {
    const url = (w: number) => `/img/${p.file}-${w}.webp`;
    return { src: url(1200), srcset: LOCAL_WIDTHS.map((w) => `${url(w)} ${w}w`).join(', '), width: 1200, height };
  }
  const url = (w: number) => `${BASE}${p.id}?auto=format&fit=crop&sat=-100&q=68&w=${w}&ar=${ar}`;
  return { src: url(widths[2]), srcset: widths.map((w) => `${url(w)} ${w}w`).join(', '), width: 1200, height };
}
