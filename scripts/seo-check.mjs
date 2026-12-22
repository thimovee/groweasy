// Controleert de gebouwde site in dist/ op fouten die de vindbaarheid schaden.
// Draait bij elke build. Los te gebruiken met: npm run seo:check
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { site } from '../src/data/site.ts';

const NOOIT_INDEXEREN = ['404.html', 'bedankt/', 'verzendfout/'];
const blogmap = fileURLToPath(new URL('../src/content/blog/', import.meta.url));

const tekst = (html) => html.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').trim();
const eerste = (html, patroon) => tekst(patroon.exec(html)?.[1] ?? '');

/**
 * @param {string} dist
 * @returns {{ fouten: string[], aantal: number }}
 */
export function zoekFouten(dist) {
  const fouten = [];
  const paginas = new Map();
  for (const bestand of readdirSync(dist, { recursive: true, encoding: 'utf8' })) {
    if (!bestand.endsWith('.html')) continue;
    const naam = relative(dist, join(dist, bestand)).split(sep).join('/').replace(/index\.html$/, '');
    paginas.set(naam, readFileSync(join(dist, bestand), 'utf8'));
  }

  const titels = new Map();
  const omschrijvingen = new Map();
  const inkomend = new Map([...paginas.keys()].map((naam) => [naam, new Set()]));
  const uitArtikelen = new Map([...paginas.keys()].map((naam) => [naam, new Set()]));
  const uitgaand = new Map();
  const indexeerbaar = [];

  for (const [naam, html] of paginas) {
    const fout = (melding) => fouten.push(`/${naam}: ${melding}`);
    const adres = site.url + naam;
    const verborgen = NOOIT_INDEXEREN.includes(naam) || !site.indexeren;
    const noindex = /<meta name="robots" content="noindex"/.test(html);
    if (verborgen !== noindex) fout(noindex ? 'heeft onterecht noindex' : 'mist noindex');
    if (!noindex) indexeerbaar.push(adres);

    const titel = eerste(html, /<title>([^<]*)<\/title>/);
    const omschrijving = eerste(html, /<meta name="description" content="([^"]*)"/);
    if (!titel) fout('mist een titel');
    if (!omschrijving) fout('mist een omschrijving');
    const h1 = html.match(/<h1[\s>]/g)?.length ?? 0;
    if (h1 !== 1) fout(`heeft ${h1} keer een h1`);

    if (!NOOIT_INDEXEREN.includes(naam)) {
      if (titels.has(titel)) fout(`zelfde titel als /${titels.get(titel)}`);
      if (omschrijvingen.has(omschrijving)) fout(`zelfde omschrijving als /${omschrijvingen.get(omschrijving)}`);
      titels.set(titel, naam);
      omschrijvingen.set(omschrijving, naam);
      const canonical = eerste(html, /<link rel="canonical" href="([^"]*)"/);
      if (canonical !== adres) fout(`canonical is "${canonical}"`);
    }

    for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      try {
        const data = JSON.parse(json);
        if (!data['@context'] || !data['@type']) fout('JSON-LD zonder @context of @type');
      } catch {
        fout('JSON-LD is geen geldige JSON');
      }
    }

    const hoofd = /<main[\s\S]*<\/main>/.exec(html)?.[0] ?? '';
    const links = new Set();
    for (const [stuk, , ruw] of html.matchAll(/(href|src|content)="([^"]*)"/g)) {
      if (stuk.startsWith('content') && !ruw.startsWith(site.url)) continue;
      if (/^(mailto|tel|data):/.test(ruw)) continue;
      const doel = new URL(tekst(ruw), adres);
      if (doel.origin !== new URL(site.url).origin) continue;
      const pad = decodeURIComponent(doel.pathname);
      if (!pad.startsWith(site.basis)) {
        fout(`link buiten de site: ${ruw}`);
        continue;
      }
      const rest = pad.slice(site.basis.length);
      const isPagina = paginas.has(rest);
      if (!isPagina && !(rest && existsSync(join(dist, rest)) && statSync(join(dist, rest)).isFile())) {
        // Het formulier gaat naar een PHP-bestand en staat in action, dus niet in deze lijst.
        fout(`dode link: ${ruw}`);
        continue;
      }
      if (isPagina && doel.hash && !paginas.get(rest).includes(`id="${decodeURIComponent(doel.hash.slice(1))}"`)) {
        fout(`anker bestaat niet: ${ruw}`);
      }
      if (isPagina && rest !== naam && stuk.startsWith('href')) {
        inkomend.get(rest).add(naam);
        if (hoofd.includes(stuk)) links.add(rest);
      }
    }
    uitgaand.set(naam, links);
  }

  const artikelen = [...paginas.keys()].filter((naam) => /^blog\/.+/.test(naam));
  for (const naam of artikelen) for (const doel of uitgaand.get(naam)) uitArtikelen.get(doel).add(naam);
  for (const naam of artikelen) {
    const links = uitgaand.get(naam);
    if (!links.has('prijzen/')) fouten.push(`/${naam}: geen link naar /prijzen/`);
    if (!links.has('diensten/') && !links.has('portfolio/')) fouten.push(`/${naam}: geen link naar een dienst`);
    if ([...links].filter((doel) => artikelen.includes(doel)).length < 2) fouten.push(`/${naam}: minder dan twee links naar artikelen`);
    if (uitArtikelen.get(naam).size < 2) fouten.push(`/${naam}: minder dan twee artikelen verwijzen hierheen`);
  }

  for (const [naam, van] of inkomend) {
    if (naam && !NOOIT_INDEXEREN.includes(naam) && van.size === 0) fouten.push(`/${naam}: geen enkele pagina linkt hierheen`);
  }

  const sitemap = join(dist, 'sitemap-0.xml');
  const inSitemap = existsSync(sitemap)
    ? [...readFileSync(sitemap, 'utf8').matchAll(/<loc>([^<]*)<\/loc>/g)].map(([, adres]) => adres)
    : [];
  for (const adres of indexeerbaar) if (!inSitemap.includes(adres)) fouten.push(`${adres} ontbreekt in de sitemap`);
  for (const adres of inSitemap) if (!indexeerbaar.includes(adres)) fouten.push(`${adres} hoort niet in de sitemap`);

  for (const bestand of readdirSync(blogmap)) {
    const slug = bestand.replace(/\.md$/, '');
    if (/^concept: true/m.test(readFileSync(join(blogmap, bestand), 'utf8')) && paginas.has(`blog/${slug}/`)) {
      fouten.push(`/blog/${slug}/: is een concept en hoort niet online`);
    }
  }
  return { fouten, aantal: paginas.size };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { fouten, aantal } = zoekFouten(fileURLToPath(new URL('../dist/', import.meta.url)));
  for (const fout of fouten) console.error(`FOUT ${fout}`);
  console.log(fouten.length === 0 ? `${aantal} pagina's in orde` : `${fouten.length} fouten`);
  process.exitCode = fouten.length === 0 ? 0 : 1;
}
