import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      titel: z.string().min(1),
      /** Titel voor Google, als de gewone titel langer is dan ongeveer 60 tekens. */
      seoTitel: z.string().max(65).optional(),
      /** Tekst onder de titel in Google, ongeveer 150 tekens. */
      omschrijving: z.string().min(70).max(165),
      /** Het antwoord op de hoofdvraag in twee of drie zinnen. Staat bovenaan het artikel. */
      samenvatting: z.string().min(80),
      gepubliceerd: z.coerce.date(),
      /** Alleen invullen als de inhoud echt is veranderd. */
      bijgewerkt: z.coerce.date().optional(),
      auteur: z.string().default('Grow Easy'),
      cluster: z.enum(['kosten', 'kiezen', 'inhoud', 'regels']),
      /** Deelafbeelding van 1200 bij 630. Maak hem met `npm run artikelafbeeldingen`. */
      afbeelding: image(),
      afbeeldingAlt: z.string().min(1),
      gerelateerd: z.array(reference('blog')).length(3),
      bronnen: z
        .array(z.object({ titel: z.string(), url: z.url(), gecontroleerd: z.coerce.date() }))
        .default([]),
      /** true = alleen te zien met `npm run dev`, niet op de echte site. */
      concept: z.boolean().default(false),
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
