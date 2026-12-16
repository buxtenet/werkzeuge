// Passung eines offenen KI-Modells auf eine Hardwareklasse. Reine Funktion ohne Bezug zur Website:
// dieselbe Datei nutzen die Seite /wissen/ki-modelle/ und das Open-Source-Paket.
// Speicherbedarf (Richtwert, 4 Bit) im Verhältnis zum Speicherbudget der Klasse,
// mit 20 % Reserve für den Arbeitsspeicher, den lange Eingaben zusätzlich brauchen.

/** Bis zu diesem Anteil des Budgets „passt“ ein Modell */
export const PASST_BIS = 0.8;
/** Bis zu diesem Anteil wird es „knapp“ */
export const KNAPP_BIS = 1;

/**
 * @param {{ bedarfGb: number }} modell
 * @param {{ id: string, budgetGb: number }} klasse
 * @returns {{ stufe: 'passt'|'knapp'|'verteilt'|'nein', text: string, zeichen: string }}
 */
export function passung(modell, klasse) {
  const anteil = modell.bedarfGb / klasse.budgetGb;
  if (anteil <= PASST_BIS) return { stufe: 'passt', text: 'passt', zeichen: '✓' };
  if (anteil <= KNAPP_BIS) return { stufe: 'knapp', text: 'knapp', zeichen: '~' };
  if (klasse.id === 'rechenzentrum') return { stufe: 'verteilt', text: 'nur auf mehrere Server verteilt', zeichen: '⇄' };
  return { stufe: 'nein', text: 'passt nicht', zeichen: '✕' };
}
