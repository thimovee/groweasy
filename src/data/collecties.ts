import { getCollection } from 'astro:content';

/** Nieuwste artikel eerst. Bij gelijke datum telt `volgorde`. */
export const alleArtikelen = async () =>
  (await getCollection('blog')).sort(
    (a, b) =>
      b.data.datum.getTime() - a.data.datum.getTime() || a.data.volgorde - b.data.volgorde,
  );

export const alleProjecten = async () =>
  (await getCollection('portfolio')).sort((a, b) => a.data.volgorde - b.data.volgorde);
