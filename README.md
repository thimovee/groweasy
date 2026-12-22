# Grow Easy

De website van Grow Easy, gemaakt met [Astro](https://astro.build). Je hebt Node 22.23.4 of nieuwer nodig.

## Starten en bouwen

```sh
npm install        # eenmalig
npm run dev        # bekijken op http://localhost:4321
npm run check      # controleert de code
npm run build      # maakt de site in dist/
npm run preview    # bekijkt de gebouwde site
```

Het formulier verstuurt pas op een hosting met PHP, niet met `npm run dev`.

## Voordat je live gaat

`npm run build` waarschuwt zolang deze gegevens niet zijn ingevuld:

- `src/data/site.ts`: domein, e-mail, telefoon (twee keer), adres en KVK
- `public/verstuur.php`: bovenaan `$ontvanger` en `$afzender`

Controleer ook of je deze beloften kunt waarmaken:

- online binnen vier weken nadat teksten en foto's binnen zijn
- antwoord binnen één werkdag
- twee correctierondes
- hosting en onderhoud per maand opzegbaar
- dagelijkse back-ups
- kleine wijzigingen tot een half uur per maand
- aanvragen na uiterlijk een jaar verwijderd

## Vindbaar in Google

In `src/data/site.ts` staan twee schakelaars:

- `demo: true`: demobalk op elke pagina en geen bedrijfsgegevens voor Google.
- `indexeren: true`: zoekmachines mogen de site tonen en er komt een sitemap.

Met `demo: false` en `indexeren: true` stopt de build zolang er invulgegevens staan of het formulier niet werkt.

Elke build controleert de vindbaarheid: titels, omschrijvingen, canonicals, links, sitemap en gestructureerde gegevens. Bij een fout stopt de build en gaat er niets online. Los draaien kan met `npm run seo:check`.

De code van Google Search Console zet je in `googleVerificatie` in `src/data/site.ts`.

## Prijzen wijzigen

Pas `src/data/prijzen.ts` aan. Pagina's, rekenhulp, totalen, metateksten en Google-gegevens volgen vanzelf.

De artikelen in `src/content/blog/` pas je zelf aan. Zoek daar op `€699`, `€10`, `€25`, `€35`, `€360`, `€420`, `€1.059`, `€1.119` en `€1.959`. In `zelf-website-maken-of-laten-maken.md` reken je ook de verschillen en omslagpunten opnieuw uit.

In de afbeelding bij gedeelde links staan de prijzen ook. Die maak je opnieuw met `npm run build`, `npm run deelafbeelding` en nog een keer `npm run build` (Google Chrome is nodig).

## Reviews en jezelf laten zien

Vul `src/data/bewijs.ts` in met je naam, een echte foto en echte reviews. Het blok verschijnt dan vanzelf op de homepage en bij Over ons. Zolang het leeg is, zie je niets.

De afspraken onder "Dit spreken we met je af" staan in `src/components/Afspraken.astro`.

## Een artikel toevoegen

Maak `src/content/blog/adres-van-het-artikel.md`. De bestandsnaam wordt het adres.

```md
---
titel: "Titel van het artikel"
omschrijving: "Tekst voor Google en het overzicht, ongeveer 150 tekens."
samenvatting: "Het antwoord op de hoofdvraag in twee of drie zinnen."
gepubliceerd: 2027-01-15
cluster: kosten
afbeelding: ../../assets/blog/adres-van-het-artikel.png
afbeeldingAlt: "Titel van het artikel"
gerelateerd: [artikel-een, artikel-twee, artikel-drie]
bronnen:
  - titel: "Naam van de bron"
    url: https://voorbeeld.nl/
    gecontroleerd: 2027-01-14
---

## Een tussenkop
```

- `cluster` is `kosten`, `kiezen`, `inhoud` of `regels` en bepaalt de groep op de blogpagina.
- De afbeelding maak je met `npm run artikelafbeeldingen -- adres-van-het-artikel` (Google Chrome is nodig).
- `bijgewerkt: 2027-02-01` voeg je toe als de inhoud echt is veranderd.
- Met `concept: true` zie je het artikel alleen bij `npm run dev`.
- Schrijf links als `../ander-artikel/` en `../../prijzen/`.
- Elk artikel verwijst naar `/prijzen/`, naar diensten of portfolio, en naar twee andere artikelen. Zorg ook dat twee artikelen naar het nieuwe verwijzen, anders stopt de build.

Het nieuwste artikel staat bovenaan in zijn groep. De footer toont de nieuwste vier. `/seo-maand` in Claude Code helpt met onderwerpen kiezen en bijwerken.

## Een project toevoegen

1. Zet een schermafbeelding (verhouding 16:11, minstens 1600 pixels breed) in `src/assets/projecten/`.
2. Kopieer een bestand in `src/content/portfolio/` en vul het in.
3. Zet `voorbeeld: false` bij een echte klant. De melding over fictieve bedrijven verdwijnt zodra er geen voorbeelden meer zijn.

De eerste drie projecten met een `samenvatting` staan op de homepage. De titel en omschrijving voor Google staan in `src/pages/portfolio.astro`. Pas die ook aan als de lijst verandert.

De zes voorbeeldwebsites staan in `projecten/`. Na een wijziging daar maak je de afbeeldingen opnieuw met `npm run schermafbeeldingen` (Google Chrome is nodig).

## Online zetten op GitHub Pages

De site komt op https://thimovee.github.io/groweasy/. Elke push naar `main` bouwt de site en zet hem online (`.github/workflows/deploy.yml`). Zet eenmalig in GitHub bij Settings > Pages de bron op "GitHub Actions".

GitHub Pages draait geen PHP. Het offerteformulier werkt daar dus niet.

Schrijf links op de site als `pad('/contact/')`, uit `src/data/pad.ts`. Dan kloppen ze ook in de map `/groweasy/`.

## Statistieken

De bezoekcijfers komen van Cloudflare Web Analytics. De token staat in GitHub bij Settings > Secrets and variables > Actions, als `CLOUDFLARE_ANALYTICS_TOKEN`. Lokaal staat hij in `.env`, dat niet in de repo komt. Zonder token werkt de site gewoon, maar wordt er niets gemeten.

## Online zetten op een eigen domein

Zet eerst in `src/data/site.ts` het `domein` op je eigen domein en `basis` op `/`.

1. Draai `npm run build`.
2. Zet de hele inhoud van `dist/` in de hoofdmap van je hosting, ook het verborgen bestand `.htaccess`. De hosting heeft PHP 7.4 of nieuwer nodig, met `mbstring`.
3. Vul het formulier zelf in en controleer of de mail aankomt. Laat ook één keer een fout ontstaan en bekijk de foutpagina.
4. Meld `sitemap-index.xml` aan in Google Search Console.

`verstuur.php` gebruikt de gebouwde pagina `/verzendfout/` als foutpagina. Laat die map dus staan.
