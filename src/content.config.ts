import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    titel: z.string(),
    omschrijving: z.string(),
    datum: z.coerce.date(),
    /** Alleen nodig om artikelen met dezelfde datum te ordenen. */
    volgorde: z.number().default(0),
  }),
});

const portfolio = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/portfolio' }),
  schema: ({ image }) =>
    z.object({
      naam: z.string(),
      volgorde: z.number(),
      /** true = fictief bedrijf. Zolang er zo'n project op de site staat, blijft de melding zichtbaar. */
      voorbeeld: z.boolean(),
      /** Schermafbeelding van de homepage, verhouding 16:11. */
      afbeelding: image(),
      /** Korte zin voor de homepage. De eerste drie projecten met een samenvatting staan daar. */
      samenvatting: z.string().optional(),
      vraag: z.string(),
      keuze: z.string(),
      paginas: z.array(z.string()).min(1),
    }),
});

export const collections = { blog, portfolio };
