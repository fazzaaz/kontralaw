// @ts-check
import { existsSync, readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const SITE = 'https://kontralaw.com';
const PREVIEW = process.env.PUBLIC_PREVIEW === '1';
// Sitemapen byggs av de färdiga HTML-filerna: samma robots och hreflang som på sidan, aldrig två sanningar.
const html = (url) => {
  const f = new URL(`./dist${new URL(url).pathname}index.html`, import.meta.url);
  return existsSync(f) ? readFileSync(f, 'utf8') : '';
};

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  build: { format: 'directory' },
  // Förhandsvisningsbygget (utkast synliga) får aldrig någon sitemap.
  integrations: PREVIEW ? [] : [
    sitemap({
      filter: (page) => { const h = html(page); return !!h && !/<meta name="robots" content="noindex/.test(h); },
      serialize: (item) => {
        const h = html(item.url);
        const links = [...h.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map(([, lang, url]) => ({ lang, url }));
        const mod = h.match(/article:modified_time" content="([^"]+)"/)?.[1];
        return { ...item, ...(links.length ? { links } : {}), ...(mod ? { lastmod: new Date(mod).toISOString() } : {}) };
      },
    }),
  ],
});
