import type { ImageMetadata } from 'astro';
import tijme from '../assets/robert1.png';

// Echt bewijs overtuigt het best. Zolang hier niets staat, toont de site dit blok niet.
// Vul alleen echte gegevens in, en plaats een review pas als de klant dat goed vindt.

interface Maker {
  naam: string;
  /** Eén of twee zinnen in je eigen woorden. */
  tekst: string;
  /** Een echte foto. Zet hem in src/assets/ en importeer hem bovenaan dit bestand. */
  foto: ImageMetadata;
}

interface Review {
  tekst: string;
  naam: string;
  bedrijf: string;
  /** Link naar de review op Google of naar de website van de klant. */
  link?: string;
}

export const maker: Maker | undefined = {
  naam: 'Robert Polman',
  tekst: 'Ik ben Robert, de maker van Grow Easy. Ik maak websites voor ondernemers, voor een vaste prijs die je vooraf weet.',
  foto: tijme,
};

export const reviews: Review[] = [];
