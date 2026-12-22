import { readFile } from 'node:fs/promises';
import type { AstroIntegration } from 'astro';
import { site } from '../data/site';

const isInvulgegeven: [veld: string, waarde: string, patroon: RegExp][] = [
  ['domein', site.domein, /jouwdomein/],
  ['email', site.email, /jouwdomein/],
  ['telefoon', site.telefoon, /000 00 00/],
  ['telefoonInternationaal', site.telefoonInternationaal, /000 00 00/],
  ['adres.straat', site.adres.straat, /^Straatnaam/],
  ['adres.postcode', site.adres.postcode, /^1234 AB$/],
  ['adres.plaats', site.adres.plaats, /^Plaats$/],
  ['kvk', site.kvk, /^0+$/],
];

/**
 * Waarschuwt bij het bouwen zolang er nog invulgegevens op de site staan. Is de site bedoeld
 * als echt, vindbaar bedrijf (demo: false, indexeren: true), dan stopt de build.
 */
export function controleerGegevens(): AstroIntegration {
  return {
    name: 'controleer-gegevens',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const open = isInvulgegeven
          .filter(([, waarde, patroon]) => patroon.test(waarde))
          .map(([veld, waarde]) => `src/data/site.ts: ${veld} is nog "${waarde}"`);

        const php = await readFile(new URL('verstuur.php', dir), 'utf8');
        for (const [, naam, adres] of php.matchAll(/^\$(ontvanger|afzender)\s*=\s*'([^']*)'/gm)) {
          if (adres?.includes('jouwdomein')) {
            open.push(`public/verstuur.php: $${naam} is nog "${adres}"`);
          }
        }

        if (site.domein.endsWith('.github.io')) {
          open.push('het offerteformulier werkt niet: GitHub Pages voert verstuur.php niet uit');
        }

        if (open.length > 0) {
          if (!site.demo && site.indexeren) {
            throw new Error(`De site kan nog niet live als echt bedrijf:\n  - ${open.join('\n  - ')}`);
          }
          logger.warn(
            `Nog niet klaar om live te gaan. Los dit eerst op:\n  - ${open.join('\n  - ')}`,
          );
        }
      },
    },
  };
}
