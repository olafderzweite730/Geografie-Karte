#!/bin/bash
# Baut AsienLernen.apk aus den Web-Dateien (../index.html, ../asien.html, ../daten.js, ../karte.png)
# Voraussetzungen: JDK, zip, Android Build-Tools + Platform (Pfade unten anpassen)
set -e
BT=${BT:-/tmp/android-sdk/android-15}          # Build-Tools (aapt2, d8, apksigner, zipalign)
PLATFORM=${PLATFORM:-/tmp/android-sdk/android-35/android.jar}
APKDIR="$(cd "$(dirname "$0")" && pwd)"
cd "$APKDIR"

echo "== 0. Web-Assets aktualisieren =="
mkdir -p assets/www
cp ../index.html ../asien.html ../daten.js ../karte.png assets/www/

echo "== 1. Java kompilieren =="
rm -rf classes && mkdir -p classes
javac -source 8 -target 8 -bootclasspath "$PLATFORM" -cp "$PLATFORM" \
  -d classes src/ch/olaf/geo/MainActivity.java 2>&1 | grep -v "bootstrap class path" || true

echo "== 2. DEX erzeugen =="
rm -f classes.dex
bash "$BT/d8" --lib "$PLATFORM" --release --output . classes/ch/olaf/geo/MainActivity.class

echo "== 3. Resources kompilieren =="
rm -rf compiled && mkdir -p compiled
"$BT/aapt2" compile --dir res -o compiled/res.zip

echo "== 4. APK linken =="
rm -f base.apk
"$BT/aapt2" link -o base.apk -I "$PLATFORM" \
  --manifest AndroidManifest.xml \
  --min-sdk-version 23 --target-sdk-version 35 \
  --version-code 1 --version-name 1.0 \
  --auto-add-overlay \
  compiled/res.zip

echo "== 5. Assets + DEX hinzufuegen =="
zip -q -r base.apk assets/www
zip -q -j base.apk classes.dex

echo "== 6. Zipalign =="
rm -f aligned.apk
"$BT/zipalign" -f 4 base.apk aligned.apk

echo "== 7. Signieren =="
if [ ! -f debug.keystore ]; then
  keytool -genkeypair -keystore debug.keystore -storepass android -keypass android \
    -alias androiddebugkey -dname "CN=Olaf, OU=Privat, O=Privat, L=Basel, C=CH" \
    -keyalg RSA -keysize 2048 -validity 10000 2>/dev/null
fi
rm -f AsienLernen.apk
bash "$BT/apksigner" sign --ks debug.keystore --ks-pass pass:android --key-pass pass:android \
  --out AsienLernen.apk aligned.apk

echo "== 8. Verifizieren =="
bash "$BT/apksigner" verify AsienLernen.apk && echo "SIGNATUR OK"
ls -la AsienLernen.apk
echo "FERTIG: $APKDIR/AsienLernen.apk"
