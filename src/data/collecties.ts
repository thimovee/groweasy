import { getCollection } from 'astro:content';

/** Nieuwste artikel eerst. Bij gelijke datum telt `volgorde`. Concepten zie je alleen in dev. */
export const alleArtikelen = async () =>
  (await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.concept)).sort(
    (a, b) =>
      b.data.gepubliceerd.getTime() - a.data.gepubliceerd.getTime() ||
      a.data.volgorde - b.data.volgorde,
  );

export const alleProjecten = async () =>
  (await getCollection('portfolio')).sort((a, b) => a.data.volgorde - b.data.volgorde);
