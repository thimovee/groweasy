import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';
import { defineConfig, envField } from 'astro/config';
import { site } from './src/data/site';
import { controleerGegevens } from './src/integraties/controleer-gegevens';
import { controleerSeo } from './src/integraties/controleer-seo';

// Deze pagina's hebben noindex en horen niet in de sitemap. De 404 laat Astro zelf al weg.
const nietInSitemap = ['bedankt/', 'verzendfout/'].map((pagina) => site.basis + pagina);

// Alleen artikelen hebben een echte wijzigingsdatum. De andere pagina's krijgen er geen.
const blogmap = new URL('./src/content/blog/', import.meta.url);
const gewijzigd = new Map<string, string | undefined>(
  readdirSync(blogmap)
    .filter((bestand) => bestand.endsWith('.md'))
    .map((bestand) => {
      const tekst = readFileSync(new URL(bestand, blogmap), 'utf8');
      const datum = /^bijgewerkt: (\S+)/m.exec(tekst)?.[1] ?? /^gepubliceerd: (\S+)/m.exec(tekst)?.[1];
      return [`${site.url}blog/${bestand.slice(0, -3)}/`, datum] as const;
    }),
);

export default defineConfig({
  site: `https://${site.domein}`,
  base: site.basis,
  trailingSlash: 'always',
  // Spaties tussen elementen blijven staan zoals ze in de broncode staan.
  compressHTML: true,
  // De CSS is klein. In de pagina zelf verschijnt de site sneller.
  build: { inlineStylesheets: 'always' },
  env: {
    schema: {
      CLOUDFLARE_ANALYTICS_TOKEN: envField.string({ context: 'server', access: 'public', optional: true }),
    },
  },
  // Alleen bestanden en scripts van de site zelf mogen laden, plus de statistieken van
  // Cloudflare. Gebruik je later een formulierdienst, zet dat domein dan bij form-action.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "form-action 'self'",
        "base-uri 'self'",
        "object-src 'none'",
        "connect-src 'self' https://cloudflareinsights.com",
      ],
      scriptDirective: {
        resources: ["'self'", 'https://static.cloudflareinsights.com/beacon.min.js'],
      },
    },
  },
  integrations: [
    ...(site.indexeren
      ? [
          sitemap({
            filter: (pagina) => !nietInSitemap.includes(new URL(pagina).pathname),
            serialize: (regel) => ({ ...regel, lastmod: gewijzigd.get(regel.url) }),
          }),
        ]
      : []),
    controleerGegevens(),
    controleerSeo(),
  ],
});
