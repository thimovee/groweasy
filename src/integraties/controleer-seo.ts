import { fileURLToPath } from 'node:url';
import type { AstroIntegration } from 'astro';
import { zoekFouten } from '../../scripts/seo-check.mjs';

/** Stopt de build, en daarmee ook het online zetten, als er iets mis is met de vindbaarheid. */
export function controleerSeo(): AstroIntegration {
  return {
    name: 'controleer-seo',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const { fouten, aantal } = zoekFouten(fileURLToPath(dir));
        if (fouten.length > 0) throw new Error(`SEO-controle:\n  - ${fouten.join('\n  - ')}`);
        logger.info(`${aantal} pagina's in orde`);
      },
    },
  };
}
