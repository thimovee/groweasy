// Maakt per artikel een deelafbeelding in src/assets/blog/.
// Gebruik: npm run artikelafbeeldingen            (alles)
//          npm run artikelafbeeldingen -- <slug>  (alleen dit artikel)
// Google Chrome moet op je computer staan.
import { mkdir, readdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const bron = new URL('../src/content/blog/', import.meta.url);
const uit = new URL('../src/assets/blog/', import.meta.url);
const gekozen = process.argv.slice(2);
await mkdir(uit, { recursive: true });

const letter = (await readFile(new URL('../src/assets/fonts/gabarito.woff2', import.meta.url))).toString('base64');
const radijs = await readFile(new URL('../public/favicon.svg', import.meta.url), 'utf8');
const css = `@font-face{font-family:G;src:url(data:font/woff2;base64,${letter});font-weight:400 900}
body{margin:0;width:1200px;height:630px;box-sizing:border-box;padding:70px 80px;background:#ffe1e6;color:#35091f;font-family:G;display:grid;grid-template-columns:1fr 250px;gap:50px;align-items:center;border-bottom:36px solid #35091f}
h1{font-size:74px;line-height:1.05;letter-spacing:-.02em;margin:0 0 36px;text-wrap:balance}p{font-size:36px;font-weight:700;margin:0;color:#a90b39}svg{width:250px;height:auto}`;

const browser = await chromium.launch({ channel: 'chrome' });
try {
  const pagina = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  for (const bestand of await readdir(bron)) {
    const slug = bestand.replace(/\.md$/, '');
    if (gekozen.length > 0 && !gekozen.includes(slug)) continue;
    const titel = /^titel: "(.*)"$/m.exec(await readFile(new URL(bestand, bron), 'utf8'))?.[1];
    if (!titel) throw new Error(`${bestand}: geen titel tussen aanhalingstekens gevonden`);
    await pagina.setContent(`<style>${css}</style><div><h1></h1><p>Grow Easy</p></div>${radijs}`);
    await pagina.locator('h1').evaluate((h1, t) => { h1.textContent = t; }, titel);
    await pagina.evaluate(() => document.fonts.ready);
    await pagina.screenshot({ path: fileURLToPath(new URL(`${slug}.png`, uit)) });
    console.log(`${slug}.png gemaakt`);
  }
} finally {
  await browser.close();
}
