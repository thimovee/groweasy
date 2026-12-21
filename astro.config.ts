import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { site } from './src/data/site';
import { controleerGegevens } from './src/integraties/controleer-gegevens';

// Deze pagina's hebben noindex en horen niet in de sitemap. De 404 laat Astro zelf al weg.
const nietInSitemap = ['bedankt/', 'verzendfout/'].map((pagina) => site.basis + pagina);

export default defineConfig({
  site: `https://${site.domein}`,
  base: site.basis,
  trailingSlash: 'always',
  // Spaties tussen elementen blijven staan zoals ze in de broncode staan.
  compressHTML: true,
  // De CSS is klein. In de pagina zelf verschijnt de site sneller.
  build: { inlineStylesheets: 'always' },
  integrations: [
    sitemap({ filter: (pagina) => !nietInSitemap.includes(new URL(pagina).pathname) }),
    controleerGegevens(),
  ],
});
