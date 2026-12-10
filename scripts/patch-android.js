// Patches the generated Android project: landscape, fullscreen, vibration, version, text size.
const fs = require('fs');
const man = 'android/app/src/main/AndroidManifest.xml';
let m = fs.readFileSync(man, 'utf8');
if (!m.includes('screenOrientation')) m = m.replace('<activity', '<activity android:screenOrientation="sensorLandscape"');
if (!m.includes('android.permission.VIBRATE')) m = m.replace('<application', '<uses-permission android:name="android.permission.VIBRATE" />\n    <application');
fs.writeFileSync(man, m);
const sty = 'android/app/src/main/res/values/styles.xml';
let s = fs.readFileSync(sty, 'utf8');
if (!s.includes('windowFullscreen')) s = s.replace(/(<style name="AppTheme\.NoActionBar"[^>]*>)/,
  '$1\n        <item name="android:windowFullscreen">true</item>\n        <item name="android:windowLayoutInDisplayCutoutMode">shortEdges</item>');
fs.writeFileSync(sty, s);
console.log('Android project patched: landscape + fullscreen + vibration.');

// Version: versionCode goes up with every GitHub build, versionName comes from GAME_V in the game.
const gr = 'android/app/build.gradle';
let g = fs.readFileSync(gr, 'utf8');
const code = parseInt(process.env.GITHUB_RUN_NUMBER || '1', 10);
const vm = fs.readFileSync('www/index.html', 'utf8').match(/GAME_V='([^']+)'/);
g = g.replace(/versionCode \d+/, 'versionCode ' + code);
if (vm) g = g.replace(/versionName "[^"]*"/, 'versionName "' + vm[1] + '"');
fs.writeFileSync(gr, g);
console.log('Version set: ' + (vm ? vm[1] : '?') + ' (build ' + code + ').');

// MainActivity: ignore the phone's font-size setting (so the layout fits) and hide the system bars (true fullscreen).
const path = require('path');
const findMain = d => { for (const f of fs.readdirSync(d)) { const p = path.join(d, f);
  if (fs.statSync(p).isDirectory()) { const r = findMain(p); if (r) return r; } else if (f === 'MainActivity.java') return p; } return null; };
const ma = findMain('android/app/src/main/java');
if (ma) {
  const pkg = (fs.readFileSync(ma, 'utf8').match(/package\s+([\w.]+);/) || [])[1] || 'com.arvin.dicebeasts';
  fs.writeFileSync(ma, `package ${pkg};

import android.os.Build;
import android.os.Bundle;
import android.view.WindowManager;
import android.webkit.WebView;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    private int cutLeft = 0, cutRight = 0;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // Ignore the phone's font-size setting so the layout always fits.
        if (getBridge() != null && getBridge().getWebView() != null) {
            getBridge().getWebView().getSettings().setTextZoom(100);
        }
        // Draw the game under the camera notch and where the system bars were.
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            WindowManager.LayoutParams lp = getWindow().getAttributes();
            lp.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            getWindow().setAttributes(lp);
        }
        // Tell the game how wide the camera notch is, so buttons stay clear of it.
        ViewCompat.setOnApplyWindowInsetsListener(getWindow().getDecorView(), (v, insets) -> {
            Insets cut = insets.getInsets(WindowInsetsCompat.Type.displayCutout());
            float d = getResources().getDisplayMetrics().density;
            cutLeft = Math.round(cut.left / d);
            cutRight = Math.round(cut.right / d);
            sendNotchToGame();
            return ViewCompat.onApplyWindowInsets(v, insets);
        });
        hideSystemBars();
        sendNotchToGame();
    }

    @Override
    public void onResume() {
        super.onResume();
        hideSystemBars();
        sendNotchToGame();
    }

    private void sendNotchToGame() {
        if (getBridge() == null) return;
        final WebView w = getBridge().getWebView();
        if (w == null) return;
        final String js = "document.documentElement.style.setProperty('--sal','" + cutLeft + "px');"
            + "document.documentElement.style.setProperty('--sar','" + cutRight + "px');";
        w.post(() -> w.evaluateJavascript(js, null));
        w.postDelayed(() -> w.evaluateJavascript(js, null), 1500);
        w.postDelayed(() -> w.evaluateJavascript(js, null), 4000);
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) hideSystemBars();
    }

    // Hide the back / home / recent-apps bar and the status bar.
    // A swipe from the screen edge shows them for a moment, then they hide again.
    private void hideSystemBars() {
        WindowInsetsControllerCompat c = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        c.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
        c.hide(WindowInsetsCompat.Type.systemBars());
    }
}
`);
  console.log('MainActivity patched: fixed text size, edge-to-edge, system bars hidden until swiped.');
}
