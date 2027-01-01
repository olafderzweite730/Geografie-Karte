# 🌍 Geografie lernen: Asien & Australien

Lern-App für die Geografie-Prüfung (Asien 1 & Asien 2) – mit der **Original-Karte aus dem Unterricht**
(`karte.png`, exakt gleiche Projektion/Verzerrung wie das Arbeitsblatt).

## Was ist drin?

| Datei | Inhalt |
|---|---|
| `index.html` | Startseite mit Auswahl |
| `asien.html` | Die Lern-App (Entdecken, Quizze, Prüfung) |
| `daten.js` | Alle 108 Orte mit Pixel-Koordinaten auf der Original-Karte |
| `karte.png` | Die Original-Karte (812 × 901 px) |
| `AsienLernen.apk` | Fertige Android-App (WebView-Wrapper) |
| `apk/` | Quelldateien + Build-Skript für den APK |

## Lernmodi

- **🗺️ Entdecken** – Marker antippen für Infos, Kategorien ein/aus, Namen einblenden, Suche
- **📍 Orte finden** – „Wo liegt X?" → auf die Karte tippen, mit Abstandsauswertung
- **❓ Namen raten** – markierter Ort, 4 Antwortoptionen
- **🎓 Prüfung** – 10 gemischte Fragen, Ergebnis mit Auswertung aller Fragen
- **📊 Fortschritt** – wird lokal gespeichert (localStorage); schwache Orte werden häufiger abgefragt

## Inhalt (aus den Original-Legenden)

- **Asien 1:** 38 Länder (inkl. Dubai als Nr. 37), 30 Hauptstädte & wichtige Städte (mit Australien)
- **Asien 2:** 6 Grossräume, 13 Gewässer (Seen & Flüsse mit Verläufen), 10 Meeresteile, 11 Gebirge (mit Flächen)

Die Ortspositionen wurden georeferenziert: Küstenlinien der Karte wurden per
Chamfer-Matching + Thin-Plate-Spline an Natural-Earth-Daten angepasst
(Genauigkeit: Median ≈ 0,5 px, 90 %-Perzentil ≈ 1,4 px auf der 812-px-Karte).

## Benutzen

**Im Browser:** `index.html` öffnen (oder via GitHub Pages, falls aktiviert).

**Als Android-App:** `AsienLernen.apk` aufs Handy übertragen und installieren
(Installation aus „unbekannten Quellen" erlauben). Getestet ab Android 6 (minSdk 23).

## APK neu bauen

Voraussetzungen: JDK, `zip`, Android Build-Tools 35 + Platform android-35
(z. B. nach `/tmp/android-sdk/` entpacken, Pfade in `apk/build.sh` anpassen).

```bash
cd apk
# Web-Dateien aktualisieren:
cp ../index.html ../asien.html ../daten.js ../karte.png assets/www/ 2>/dev/null || \
  (mkdir -p assets/www && cp ../index.html ../asien.html ../daten.js ../karte.png assets/www/)
bash build.sh
# Ergebnis: apk/AsienLernen.apk
```

## Hinweis zu einzelnen Orten

- **Sankt Petersburg** liegt auf der Original-Karte knapp am westlichen Kartenrand
  (Marker am Rand platziert).
- **Pazifik** ist als Label im sichtbaren Pazifik-Bereich östlich der Philippinen platziert
  (der offene Pazifik liegt grösstenteils ausserhalb des Kartenausschnitts).
