import { compleet, euro, prijzen } from './prijzen';

export interface Vraag {
  vraag: string;
  antwoord: string;
}

/** Staan op de homepage en op de prijzenpagina. */
export const algemeneVragen: Vraag[] = [
  {
    vraag: `Is ${euro(prijzen.website)} echt de hele prijs?`,
    antwoord:
      'Voor de bouw wel. Daarvoor krijg je een website van vijf pagina’s, ontworpen, gebouwd en online gezet. Hosting en onderhoud zijn aparte maandbedragen, omdat je zelf kiest of je die bij ons afneemt. Heb je nog geen domeinnaam, dan komen de registratiekosten erbij. Alle bedragen zijn exclusief btw.',
  },
  {
    vraag: 'Waarom is het zo voordelig?',
    antwoord:
      'We bouwen kleine websites volgens een vaste werkwijze. Het ontwerp is van jou, de aanpak is steeds dezelfde. Daarnaast verdienen we aan hosting en onderhoud. We hebben er dus zelf belang bij dat je site jaren goed blijft werken.',
  },
  {
    vraag: 'Moet ik hosting en onderhoud bij jullie afnemen?',
    antwoord: `Nee. Heb je al hosting, dan zetten we de site daar neer. Wil je er geen omkijken naar hebben, dan regelen wij het voor ${euro(compleet.maand)} per maand samen. Beide zijn per maand opzegbaar.`,
  },
  {
    vraag: 'Wat moet ik zelf aanleveren?',
    antwoord:
      'Je logo als je dat hebt, foto’s van je werk en in je eigen woorden wat je doet en voor wie. Je krijgt van ons een lijst met vragen. Wij zetten je antwoorden in een logische volgorde en maken er goed leesbare pagina’s van.',
  },
  {
    vraag: 'Wat als ik het ontwerp niet mooi vind?',
    antwoord:
      'Dan zeg je dat. Je ziet eerst de homepage en vertelt wat er anders moet. Pas daarna werken we de rest uit. Er zitten twee correctierondes in de prijs.',
  },
  {
    vraag: 'Is de website van mij?',
    antwoord:
      'Ja. Na betaling zijn de website, je teksten en je domeinnaam van jou. Vertrek je, dan krijg je de bestanden mee.',
  },
];

/** Staan op de prijzenpagina, en daarmee ook in de FAQPage-gegevens voor Google. */
export const prijsVragen: Vraag[] = [
  ...algemeneVragen,
  {
    vraag: 'Wat als ik meer dan vijf pagina’s nodig heb?',
    antwoord:
      'Dat kan. Je krijgt dan vooraf een vaste prijs. Hetzelfde geldt voor een webshop, een boekingssysteem of een tweede taal.',
  },
];
