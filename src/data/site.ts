// Bedrijfsgegevens. Dit zijn nog INVULGEGEVENS: vervang ze voordat je live gaat.
// Zolang dat niet is gebeurd, geeft `npm run build` een waarschuwing.
const domein = 'thimovee.github.io';
// De map waarin de site staat. Op een eigen domein is dat '/'.
const basis = '/groweasy/';

export const site = {
  /**
   * true = voorbeeldsite. Er staat dan een demobalk boven elke pagina en Google krijgt geen
   * bedrijfsgegevens. Zet dit pas op false als Grow Easy echt klanten aanneemt.
   */
  demo: true as boolean,
  /**
   * Mogen zoekmachines de site tonen? false = noindex op elke pagina en geen sitemap.
   * Met demo: false stopt de build zolang er invulgegevens staan of het formulier niet werkt.
   */
  indexeren: true as boolean,
  /** De code uit de metatag die Google Search Console geeft. Leeg = geen metatag. */
  googleVerificatie: '' as string,
  naam: 'Grow Easy',
  domein,
  basis,
  /** Het volledige adres van de homepage, met een schuine streep aan het eind. */
  url: `https://${domein}${basis}`,
  email: 'hallo@jouwdomein.nl',
  /** Zoals het nummer op de site staat. */
  telefoon: '085 000 00 00',
  /** Hetzelfde nummer, internationaal. Wordt gebruikt voor de bel-link en Google. */
  telefoonInternationaal: '+31 85 000 00 00',
  adres: {
    straat: 'Straatnaam 1',
    postcode: '1234 AB',
    plaats: 'Plaats',
  },
  kvk: '00000000',
  openingstijden: 'Maandag tot en met vrijdag, 9.00 tot 17.00 uur',
  omschrijving: 'Websites, hosting en onderhoud voor kleine en middelgrote ondernemers.',
} as const;

export const telLink = `tel:${site.telefoonInternationaal.replaceAll(' ', '')}`;
export const mailLink = `mailto:${site.email}`;
