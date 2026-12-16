// Auswertung des Fördermittel-Checks. Reine Funktion ohne Bezug zur Website:
// dieselbe Datei nutzen die Seite /wissen/foerdermittel-check/ und das Open-Source-Paket.
// Programme: src/data/foerderprogramme.json (gepflegt vom Förder-Radar), Texte: src/data/foerdermittel-check.json.

/** Pflichtangaben; „vorhaben“ ist eine Liste mit mindestens einem Eintrag */
export const FRAGEN = ['land', 'ma', 'taet', 'vorhaben', 'begonnen', 'dm'];

/**
 * @param {{ land: string, ma: string|number, taet: string, vorhaben: string[], begonnen: string, dm: string }} a
 * @param {{ programme: any[], kostenlos: any[] }} daten Inhalt von foerderprogramme.json
 * @returns {{ programme: any[], kostenlos: any[], titel: 'eins'|'mehrere'|'gross'|'sonstig'|'keins',
 *             begonnen: boolean, deMinimis: boolean } | null} null, wenn eine Angabe fehlt
 */
export function auswerten(a, daten) {
  const vorhaben = Array.isArray(a.vorhaben) ? a.vorhaben : [];
  if (!a.land || !a.ma || !a.taet || !a.begonnen || !a.dm || vorhaben.length === 0) return null;
  const ma = Number(a.ma);

  // Landesprogramme vor Bundesprogrammen
  const programme = daten.programme.filter((p) =>
    (p.laender.includes('*') || p.laender.includes(a.land)) &&
    ma <= p.maxBeschaeftigte &&
    p.taetigkeit.includes(a.taet) &&
    p.vorhaben.some((v) => vorhaben.includes(v))
  ).sort((x, y) => Number(x.laender.includes('*')) - Number(y.laender.includes('*')));

  const kostenlos = daten.kostenlos.filter((k) => k.vorhaben.some((v) => vorhaben.includes(v)));

  let titel;
  if (programme.length === 1) titel = 'eins';
  else if (programme.length > 1) titel = 'mehrere';
  else if (ma > 249) titel = 'gross';
  else if (a.taet === 'sonstig') titel = 'sonstig';
  else titel = 'keins';

  return {
    programme,
    kostenlos,
    titel,
    begonnen: a.begonnen === 'ja',
    // De-minimis betrifft wirtschaftlich tätige Unternehmen, nicht Vereine und öffentliche Einrichtungen
    deMinimis: a.dm !== 'nein' && a.taet !== 'sonstig',
  };
}
