import rss from '@astrojs/rss';
import { getNews, newsPath } from '../../lib/content';

export async function GET(context: { site: URL }) {
  const items = await getNews('sv');
  return rss({
    title: 'Kontra Law Firm – Nyheter och juridiska analyser',
    description: 'Bevakning och analys av svensk rättsutveckling.',
    site: context.site,
    customData: '<language>sv-se</language>',
    items: items.map((n) => ({ title: n.data.title, description: n.data.lead, pubDate: n.data.published, link: newsPath(n), categories: n.data.areas })),
  });
}
