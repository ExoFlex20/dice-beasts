#!/usr/bin/env bash
# Mac / Linux: builds DiceBeasts.apk (needs Node.js and Android Studio installed)
set -e
cd "$(dirname "$0")"
if [ -z "$ANDROID_HOME" ]; then
  for d in "$HOME/Library/Android/sdk" "$HOME/Android/Sdk"; do [ -d "$d" ] && export ANDROID_HOME="$d"; done
fi
if [ -z "$JAVA_HOME" ] && [ -d "/Applications/Android Studio.app/Contents/jbr/Contents/Home" ]; then
  export JAVA_HOME="/Applications/Android Studio.app/Contents/jbr/Contents/Home"
fi
npm install
[ -d android ] || npx cap add android
npx @capacitor/assets generate --android --iconBackgroundColor "#120a1e" --splashBackgroundColor "#120a1e" || true
node scripts/patch-android.js
npx cap sync android
(cd android && chmod +x gradlew && ./gradlew assembleDebug)
cp android/app/build/outputs/apk/debug/app-debug.apk DiceBeasts.apk
echo "Done! DiceBeasts.apk is in this folder."
