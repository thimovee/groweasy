// Maakt public/og.png (de afbeelding bij gedeelde links) van de hero in dist/.
// Gebruik: npm run build, dan npm run deelafbeelding, dan nog een keer npm run build.
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { site } from '../src/data/site.ts';

const { basis } = site;

const dist = new URL('../dist/', import.meta.url);
const browser = await chromium.launch({ channel: 'chrome' });
try {
  const pagina = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await pagina.route('https://site.test/**', async (route) => {
    const pad = decodeURIComponent(new URL(route.request().url()).pathname).slice(basis.length) || 'index.html';
    const type = { html: 'text/html', svg: 'image/svg+xml', webp: 'image/webp', woff2: 'font/woff2' }[pad.split('.').pop()];
    await route.fulfill({ body: await readFile(new URL(pad, dist)), contentType: type });
  });
  await pagina.goto(`https://site.test${basis}`, { waitUntil: 'networkidle' });
  await pagina.addStyleTag({ content: '.menu,.top .knop,.hero .knoppen,.gerust{display:none!important}' });
  await pagina.screenshot({ path: fileURLToPath(new URL('../public/og.png', import.meta.url)) });
  console.log('public/og.png gemaakt');
} finally {
  await browser.close();
}
