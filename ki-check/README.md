# KI-Reifegrad-Check

Selbsttest in zehn Fragen: Wo steht eine Organisation bei der Einführung von künstlicher Intelligenz, und welcher Schritt ist als Nächstes sinnvoll? Bewertet werden fünf Bereiche: Strategie & Verantwortung, Daten, Sicherheit & Regeln, Menschen & Kompetenz, Technik & Erfahrung. Die Auswertung läuft vollständig im Browser. Es werden keine Daten übertragen, es gibt keine Cookies, kein Tracking und keine externen Skripte.

Gepflegte Fassung: https://www.buxtenet.de/wissen/ki-check/

## Verwenden

`index.html` ist eine einzelne, eigenständige Datei. Sie können sie

- direkt im Browser öffnen,
- auf Ihrer eigenen Website ablegen oder per Link einbinden,
- für Workshops, Schulungen und Beratungen nutzen.

Die Daten (Fragen, Bereiche, Stufen, Hinweise, Quellen) stehen zusätzlich in `ki-check.json`, die Auswertung als ES-Modul in `ki-check-auswertung.js`.

## So wird ausgewertet

- Jede Frage hat vier Antworten mit 0 bis 3 Punkten, zusammen höchstens 30 Punkte.
- Stufe 1 bis 9 Punkte, Stufe 2 bis 17, Stufe 3 bis 24, Stufe 4 ab 25 Punkten.
- Fehlen Regeln für KI-Dienste und nutzen Mitarbeitende KI bereits auf eigene Faust (Fragen 5 und 6 mit höchstens 1 Punkt), zeigt der Check höchstens Stufe 3 und einen Warnhinweis.
- Der Bereich mit dem niedrigsten Anteil gilt als größter Hebel. Bei Gleichstand zählt die Reihenfolge der Bereiche.
- Ist die KI-Kompetenz der Mitarbeitenden gering (Frage 8 mit höchstens 1 Punkt), weist der Check auf die Pflicht nach Art. 4 der KI-Verordnung (EU) 2024/1689 hin.

## Wichtiger Hinweis

Der Check ist eine vereinfachte Orientierung und ersetzt keine Bestandsaufnahme. Er ist bewusst kurz gehalten und bewertet keine einzelnen KI-Systeme.

## Stand

Stand der Daten: 16.12.2026. Das Paket wird automatisch aus der gepflegten Fassung auf buxtenet.de erzeugt.

## Lizenz und Quellenangabe

- Inhalte (Fragen, Bereiche, Stufen und Hinweise): [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.de)
- Code: MIT-Lizenz, siehe `LICENSE`

Bei Weitergabe oder Einbindung nennen Sie bitte die Quelle, etwa so: „KI-Reifegrad-Check von Buxtenet Systemhaus, buxtenet.de, CC BY 4.0“. Haben Sie Inhalte verändert, weisen Sie bitte darauf hin. Der Hinweis im Fußbereich von `index.html` erfüllt die Quellenangabe, wenn Sie ihn stehen lassen.

## Zitieren

Dieses Werkzeug gehört zu den offenen Werkzeugen von buxtenet.de. Jede Monatsversion ist bei Zenodo dauerhaft archiviert und unter einer gemeinsamen DOI für alle vier Werkzeuge zitierfähig: https://doi.org/10.5281/zenodo.25282489

## Rückmeldungen

Fehler oder Vorschläge gerne per E-Mail an kontakt@buxtenet.de.
