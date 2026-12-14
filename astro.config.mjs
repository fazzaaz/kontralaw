// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const PREVIEW = process.env.PUBLIC_PREVIEW === '1';

export default defineConfig({
  site: 'https://kontralaw.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  i18n: {
    locales: ['sv', 'en', 'ar'],
    defaultLocale: 'sv',
    routing: { prefixDefaultLocale: false },
  },
  // Förhandsvisningsbygget (utkast synliga) får aldrig någon sitemap.
  integrations: PREVIEW ? [] : [
    sitemap({
      // Sidor med noindex ska inte hamna i sitemapen.
      filter: (page) => !page.includes('/404') && !page.includes('/integritetspolicy/'),
    }),
  ],
});
