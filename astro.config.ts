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
  // Alleen bestanden en scripts van de site zelf mogen laden. Gebruik je later een
  // formulierdienst of statistieken van een ander domein, zet dat domein er dan hier bij.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "form-action 'self'",
        "base-uri 'self'",
        "object-src 'none'",
        "require-trusted-types-for 'script'",
      ],
    },
  },
  integrations: [
    sitemap({ filter: (pagina) => !nietInSitemap.includes(new URL(pagina).pathname) }),
    controleerGegevens(),
  ],
});
