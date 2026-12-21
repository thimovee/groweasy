// Maakt van elke website in projecten/ een schermafbeelding voor het portfolio, plus die in de hero.
// Gebruik: npm run schermafbeeldingen            (alles)
//          npm run schermafbeeldingen -- salon-lok   (alleen dit project)
// Google Chrome moet op je computer staan.
import { readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const HERO = 'groenrand';
const bron = new URL('../projecten/', import.meta.url);
const assets = new URL('../src/assets/', import.meta.url);
const gekozen = process.argv.slice(2);
const mappen = (await readdir(bron, { withFileTypes: true }))
  .filter((m) => m.isDirectory() && (gekozen.length === 0 || gekozen.includes(m.name)))
  .map((m) => m.name);

const browser = await chromium.launch({ channel: 'chrome' });

async function maak(map, uit, viewport, deviceScaleFactor, css) {
  const pagina = await browser.newPage({ viewport, deviceScaleFactor });
  await pagina.goto(new URL(`${map}/index.html`, bron).href, { waitUntil: 'load' });
  if (css) await pagina.addStyleTag({ content: css });
  await pagina.evaluate(() => document.fonts.ready);
  await pagina.screenshot({ path: fileURLToPath(new URL(uit, assets)) });
  console.log(`${uit} gemaakt`);
}

try {
  await Promise.all([
    // Verhouding 16:11, dezelfde als het schermkader op de site.
    ...mappen.map((map) => maak(map, `projecten/${map}.png`, { width: 1200, height: 825 }, 1.5)),
    // Het venster in de hero is klein. Daarom een smaller scherm, met leesbare letters.
    ...(mappen.includes(HERO)
      ? [maak(HERO, 'hero/scherm.png', { width: 820, height: 392 }, 2, '.hero>img{height:304px!important}.hero h1{font-size:3.2rem!important}.hero .bord{width:470px!important;padding-top:26px!important}')]
      : []),
  ]);
} finally {
  await browser.close();
}
