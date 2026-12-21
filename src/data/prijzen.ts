// De enige plek waar de prijzen staan, in hele euro's exclusief btw.
// Uitzonderingen die je zelf bijwerkt: twee blogartikelen en de deelafbeelding public/og.png (zie README).
export const prijzen = {
  /** Website van vijf pagina's, eenmalig */
  website: 699,
  /** Per maand */
  hosting: 10,
  /** Per maand */
  onderhoud: 25,
} as const;

/** 1119 wordt €1.119 */
export const euro = (bedrag: number): string => `€${bedrag.toLocaleString('nl-NL')}`;

/** Rekent de totalen uit voor een combinatie van hosting en onderhoud. */
export function bereken(keuze: { hosting: boolean; onderhoud: boolean }) {
  const maand =
    (keuze.hosting ? prijzen.hosting : 0) + (keuze.onderhoud ? prijzen.onderhoud : 0);
  return { maand, eersteJaar: prijzen.website + maand * 12, later: maand * 12 };
}

/** Alles samen: website, hosting en onderhoud. */
export const compleet = bereken({ hosting: true, onderhoud: true });
