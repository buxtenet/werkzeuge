# Übersicht offener KI-Modelle

Offene KI-Modelle, die ein Unternehmen herunterladen und selbst betreiben darf: Herkunft, Lizenz, Speicherbedarf, Deutschkenntnisse und Passung auf drei Hardwareklassen (Arbeitsplatz rund 96 GB, Serverschrank rund 320 GB, Rechenzentrum rund 1.000 GB). Dazu Spezialmodelle für einzelne Aufgaben. Jeder Eintrag nennt seine Quellen und das Datum der letzten Prüfung.

Gepflegte Fassung: https://www.buxtenet.de/wissen/ki-modelle/

## Stand der Daten: 30.12.2026

Auf buxtenet.de werden die Angaben regelmäßig auf neue Versionen, geänderte Lizenzen und neue Modelle geprüft. Dieses Paket gibt den Stand des letzten Abgleichs wieder.

## Inhalt

- `index.html`: die Übersicht als eigenständige Seite, ohne Skripte
- `ki-modelle.json`: die Daten (Klassen, 13 allgemeine Modelle, 8 Spezialmodelle)
- `ki-modelle-passung.js`: die Passungsregel als ES-Modul

Der Gerätevergleich der Website mit Preisspannen ist nicht enthalten, weil Preise schnell veralten.

## Regeln

- Aufgenommen werden nur Modelle mit offenen, herunterladbaren Gewichten, je Modellfamilie die aktuelle Version, höchstens 16 allgemeine Modelle und höchstens drei Spezialmodelle je Aufgabe.
- Speicherbedarf: 4-Bit-Fassung laut Anbieter, sonst 0,55 GB je Milliarde Parameter. Spezialmodelle: Dateigröße laut Repository, sonst 2 GB je Milliarde Parameter.
- Passung: höchstens 80 % des Speicherbudgets „passt“, bis 100 % „knapp“, darüber „passt nicht“ (im Rechenzentrum „nur auf mehrere Server verteilt“).
- „Deutsch: genannt“ nur, wenn eine Quelle Deutsch ausdrücklich nennt.
- Keine Leistungsbewertung, keine Rangliste, keine Bewertung „DSGVO-konform“ je Modell.

## Lizenz und Quellenangabe

- Inhalte (Zusammenstellung, Beschreibungen und Einordnung): [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.de)
- Code: MIT-Lizenz, siehe `LICENSE`

Bei Weitergabe oder Einbindung nennen Sie bitte die Quelle, etwa so: „Übersicht offener KI-Modelle von Buxtenet Systemhaus, buxtenet.de, CC BY 4.0“. Haben Sie Inhalte verändert, weisen Sie bitte darauf hin. Der Hinweis im Fußbereich von `index.html` erfüllt die Quellenangabe, wenn Sie ihn stehen lassen.

## Zitieren

Dieses Werkzeug gehört zu den offenen Werkzeugen von buxtenet.de. Jede Monatsversion ist bei Zenodo dauerhaft archiviert und unter einer gemeinsamen DOI für alle vier Werkzeuge zitierfähig: https://doi.org/10.5281/zenodo.25282489

## Rückmeldungen

Fehler oder Vorschläge gerne per E-Mail an kontakt@buxtenet.de.
