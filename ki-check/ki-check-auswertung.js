// Auswertung des KI-Reifegrad-Checks. Reine Funktion ohne Bezug zur Website:
// dieselbe Datei nutzen die Seite /wissen/ki-check/ und das Open-Source-Paket.
// Je Frage 0 bis 3 Punkte, höchstens 30. Texte stehen in src/data/ki-check.json.

/** Fragen in der Reihenfolge des Checks mit ihrer Dimension */
export const FRAGEN = [
  ['q1', 'strategie'], ['q2', 'strategie'], ['q3', 'daten'], ['q4', 'daten'],
  ['q5', 'sicherheit'], ['q6', 'sicherheit'], ['q7', 'sicherheit'], ['q8', 'menschen'],
  ['q9', 'technik'], ['q10', 'technik'],
];

/** Dimensionen in der Reihenfolge des Profils */
export const DIMENSIONEN = ['strategie', 'daten', 'sicherheit', 'menschen', 'technik'];

/** Unter diesem Anteil (Prozent) gilt eine Dimension als schwach */
export const SCHWACH_UNTER = 40;

/**
 * @param {Record<string, string|number>} a Antworten 0–3, Schlüssel q1 bis q10
 * @returns {{ punkte: number, stufe: number, schattenKi: boolean, profil: Record<string, number>,
 *             groessterHebel: string, zuerstRegeln: boolean, kompetenzHinweis: boolean } | null} null, wenn eine Frage fehlt
 */
export function auswerten(a) {
  const werte = FRAGEN.map(([id]) => a[id]);
  if (werte.some((v) => v === undefined || v === null || v === '' || !Number.isInteger(Number(v)) || Number(v) < 0 || Number(v) > 3)) return null;

  const summe = {}, max = {};
  let punkte = 0;
  FRAGEN.forEach(([id, dim]) => {
    const v = Number(a[id]);
    punkte += v;
    summe[dim] = (summe[dim] ?? 0) + v;
    max[dim] = (max[dim] ?? 0) + 3;
  });

  // Fehlende Regeln bei verbreiteter Nutzung auf eigene Faust: höchstens Stufe 3 und Warnhinweis
  const schattenKi = Number(a.q5) <= 1 && Number(a.q6) <= 1;
  let stufe;
  if (punkte <= 9) stufe = 1;
  else if (punkte <= 17) stufe = 2;
  else if (punkte <= 24 || schattenKi) stufe = 3;
  else stufe = 4;

  const profil = {};
  let groessterHebel = '', tiefster = 101;
  for (const dim of DIMENSIONEN) {
    profil[dim] = Math.round((summe[dim] / max[dim]) * 100);
    if (profil[dim] < tiefster) { tiefster = profil[dim]; groessterHebel = dim; }
  }

  return {
    punkte,
    stufe,
    schattenKi,
    profil,
    groessterHebel,
    // Punktzahl spräche für Stufe 4, Schatten-KI deckelt auf Stufe 3: dann zuerst Regeln als nächster Schritt
    zuerstRegeln: schattenKi && punkte > 24,
    // Hinweis auf die Pflicht nach Art. 4 KI-Verordnung, wenn er nicht schon als größter Hebel erscheint
    kompetenzHinweis: groessterHebel !== 'menschen' && Number(a.q8) <= 1,
  };
}
