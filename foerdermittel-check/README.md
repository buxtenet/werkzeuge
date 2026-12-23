# Fördermittel-Check

Welche Programme von Bund und Ländern bezuschussen Beratung, IT-Sicherheit, Digitalisierung, KI und Schulungen in kleinen und mittleren Unternehmen? Sechs Fragen, die Auswertung läuft vollständig im Browser. Es werden keine Daten übertragen, es gibt keine Cookies, kein Tracking und keine externen Skripte.

Gepflegte Fassung: https://www.buxtenet.de/wissen/foerdermittel-check/

## Stand der Daten: 06.12.2026

Förderprogramme ändern sich häufig. Auf buxtenet.de werden die Programmdaten regelmäßig an den amtlichen Quellen geprüft (Richtlinie, Förderbank, Ministerium, Förderdatenbank des Bundes). Dieses Paket gibt den Stand des letzten Abgleichs wieder. `index.html` zeigt den Stand oben an und warnt, sobald er älter als drei Monate ist.

## Verwenden

`index.html` ist eine einzelne, eigenständige Datei. Sie können sie direkt im Browser öffnen, auf Ihrer Website ablegen oder in Beratungen nutzen. Bitte entfernen Sie dabei weder die Standangabe noch die Warnung bei veralteten Daten.

Die Daten stehen zusätzlich als JSON bereit:

- `foerderprogramme.json`: Programme (Gebiet, Größe, Tätigkeit, Vorhaben, Förderhöhe, Bedingungen, Status, amtliche Quelle, Prüfdatum) und kostenlose öffentliche Anlaufstellen
- `foerdermittel-check.json`: Fragen und Texte
- `foerder-auswertung.js`: Auswertung als ES-Modul

## So wird ausgewertet

Ein Programm erscheint, wenn es im gewählten Bundesland oder bundesweit gilt, die Beschäftigtenzahl nicht über seiner Grenze liegt, die Tätigkeit passt und es mindestens eines der gewählten Vorhaben fördert. Landesprogramme stehen vor Bundesprogrammen. Status: offen, nur zu festen Terminen, eingeschränkt (etwa ein regionaler Antragsstopp) oder endet bald (Ende in weniger als drei Monaten oder angekündigt).

## Wichtiger Hinweis

Der Check ist eine unverbindliche Orientierung und keine Förderzusage. Er berücksichtigt nur ausgewählte Programme zu Beratung, IT-Sicherheit, Digitalisierung und KI. Verbindlich sind allein die Richtlinien und die Entscheidung der Förderstelle; Mittel sind oft begrenzt, und Programme können kurzfristig schließen. Den Antrag stellen Sie in der Regel vor der Auftragsvergabe.

## Lizenz und Quellenangabe

- Inhalte (Fragen, Texte und Programmübersicht): [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.de)
- Code: MIT-Lizenz, siehe `LICENSE`

Bei Weitergabe oder Einbindung nennen Sie bitte die Quelle, etwa so: „Fördermittel-Check von Buxtenet Systemhaus, buxtenet.de, CC BY 4.0“. Haben Sie Inhalte verändert, weisen Sie bitte darauf hin. Der Hinweis im Fußbereich von `index.html` erfüllt die Quellenangabe, wenn Sie ihn stehen lassen.

## Zitieren

Dieses Werkzeug gehört zu den offenen Werkzeugen von buxtenet.de. Jede Monatsversion ist bei Zenodo dauerhaft archiviert und unter einer gemeinsamen DOI für alle vier Werkzeuge zitierfähig: https://doi.org/10.5281/zenodo.25282489

## Rückmeldungen

Fehler oder Vorschläge gerne per E-Mail an kontakt@buxtenet.de.
