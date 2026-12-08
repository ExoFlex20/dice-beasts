// Locks the Android app to landscape and makes it fullscreen.
const fs = require('fs');
const man = 'android/app/src/main/AndroidManifest.xml';
let m = fs.readFileSync(man, 'utf8');
if (!m.includes('screenOrientation')) m = m.replace('<activity', '<activity android:screenOrientation="sensorLandscape"');
fs.writeFileSync(man, m);
const sty = 'android/app/src/main/res/values/styles.xml';
let s = fs.readFileSync(sty, 'utf8');
if (!s.includes('windowFullscreen')) s = s.replace(/(<style name="AppTheme\.NoActionBar"[^>]*>)/,
  '$1\n        <item name="android:windowFullscreen">true</item>\n        <item name="android:windowLayoutInDisplayCutoutMode">shortEdges</item>');
fs.writeFileSync(sty, s);
console.log('Android project patched: landscape + fullscreen.');
