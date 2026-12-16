// Auswertung des NIS2-Checks. Reine Funktion ohne Bezug zur Website:
// dieselbe Datei nutzen die Seite /wissen/nis2-check/ und das Open-Source-Paket.
// Größenklassen nach Empfehlung 2003/361/EG: Beschäftigte ODER (Umsatz UND Bilanzsumme).

/** Pflichtfragen in der Reihenfolge des Checks */
export const FRAGEN = ['sektor', 'sonder', 'ma', 'umsatz', 'bilanz', 'liefer'];

/**
 * @param {Record<string, string>} a Antworten, Schlüssel wie FRAGEN
 * @returns {{ ergebnis: string, gross: boolean, mittel: boolean, zulieferer: boolean } | null}
 *          null, wenn eine Frage fehlt
 */
export function auswerten(a) {
  if (FRAGEN.some((k) => !a[k])) return null;
  const ma = Number(a.ma), um = Number(a.umsatz), bi = Number(a.bilanz);
  const gross = ma >= 2 || (um >= 2 && bi >= 2);
  const mittel = !gross && (ma >= 1 || (um >= 1 && bi >= 1));

  let ergebnis;
  if (a.sonder === 'ja') ergebnis = 'sonderfall';
  else if (a.sektor === 'unsicher' || a.sonder === 'unsicher') ergebnis = 'unsicher';
  else if (a.sektor === 'hoch' && gross) ergebnis = 'besondersWichtig';
  else if ((a.sektor === 'hoch' && mittel) || (a.sektor === 'sonstig' && (gross || mittel))) ergebnis = 'wichtig';
  else if (a.sektor === 'nein') ergebnis = 'keinSektor';
  else ergebnis = 'unterSchwelle';

  return { ergebnis, gross, mittel, zulieferer: a.liefer === 'ja' };
}
