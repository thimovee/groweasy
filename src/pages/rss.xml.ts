import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { alleArtikelen } from '../data/collecties';
import { site } from '../data/site';

export const GET: APIRoute = async () =>
  rss({
    title: `Blog van ${site.naam}`,
    description: 'Uitleg over websites voor ondernemers.',
    site: site.url,
    customData: '<language>nl</language>',
    items: (await alleArtikelen()).map(({ id, data }) => ({
      title: data.titel,
      description: data.omschrijving,
      pubDate: data.gepubliceerd,
      link: `${site.url}blog/${id}/`,
    })),
  });
