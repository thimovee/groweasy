import type { APIRoute } from 'astro';
import { site } from '../data/site';

// Op thimovee.github.io/groweasy/ heeft dit bestand geen effect: zoekmachines lezen alleen
// robots.txt in de hoofdmap van een domein. Op een eigen domein werkt het wel.
const sitemap = site.indexeren ? `Sitemap: ${site.url}sitemap-index.xml\n` : '';

export const GET: APIRoute = () =>
  new Response(`User-agent: *\nAllow: /\n${sitemap}`);
