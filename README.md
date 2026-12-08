# Dice Beasts

A pixel dice roguelike written in plain **HTML, CSS and JavaScript**. No framework, no build step: the whole game lives in one file, `www/index.html`.

## Look at the code in VS Code

1. Unzip this folder and open it in VS Code (**File → Open Folder…**).
2. Open `www/index.html`.
3. To play while you edit, install the **Live Server** extension (VS Code will suggest it), right-click `www/index.html`, and choose **Open with Live Server**. Each save reloads the game in your browser.

### Where things are in `www/index.html`

| Lines (approx.) | What it is |
|---|---|
| 1 – 455 | Look and layout: CSS `<style>` blocks mixed with the HTML they style (top bar, menu, arena, dice tray, panels, tower, dungeon) |
| 456 – 555 | Game data: upgrades, faces, colors, paths, bosses, save/load |
| 556 – 578 | Pixel icons (inline SVG) |
| 579 – 647 | Beast generator (slimes, pumpkins, minotaurs, troll, myth beasts) |
| 648 – 696 | Scoring: how a roll turns into coins (`compute`) |
| 697 – 750 | Dice combos and the Bestiary |
| 751 – 805 | Special dice (`CARDS`) and boxes |
| 806 – 853 | Drawing dice and beasts |
| 854 – 965 | Game flow: rolling, settling, boss fights, rebirth |
| 966 – 1128 | Menus and panels (Upgrades, Dice lab, Boxes, Bestiary, History, Settings) |
| search `music:` | The soundtrack: every track is written as notes in `TRACKS` and played live by the code |
| search `prologue` | The story prologue (The Dice Gambit vs The House) |
| search `ascension` | Ascension and the Skill Tree |
| ~1140 – end | Tutorial and discovery hints (search `tutorial`), then the Tower: map, battles, d20 rolls, dodge, gear, shop, loot |

Tip: press **Ctrl+F** and search a section title like `the tower` or `scoring`.

## Get the APK (Android)

### Option A: build it in the cloud (no installs)
1. Make a free GitHub account and create a new repository.
2. Upload everything in this folder, including the hidden `.github` folder. (Easiest: install GitHub Desktop, or drag the files onto the repo page with "Add file > Upload files".)
3. Open the repo's **Actions** tab. The **Build APK** workflow runs automatically, taking about 5 minutes. You can also start it by hand with **Run workflow**.
4. When it shows a green check, open the run and download **DiceBeasts-apk** at the bottom. Unzip it to get `DiceBeasts.apk`.

### Option B: build it on your PC
1. Install **Node.js** (nodejs.org, LTS) and **Android Studio** (developer.android.com/studio). Open Android Studio once so it downloads the Android SDK.
2. Double-click **`build-apk.bat`** (Windows) or run `./build-apk.sh` (Mac/Linux).
3. When it finishes, `DiceBeasts.apk` is in this folder.

### Install it on your phone
Send the APK to your phone (Google Drive, Messenger, USB...). Tap it, and allow "Install unknown apps" for that app when Android asks. Dice Beasts then appears on your home screen with its dice icon. It opens fullscreen and stays in landscape.

**After changing the game code:** run the build again. The new APK installs over the old one, and your saves are kept.

**Publishing on Google Play** needs a signed release build (an AAB) and a Google Play developer account ($25, one-time). Ask when you get there.

## iPhone (iOS)

You need a Mac with Xcode. Run `npx cap add ios` and then `npx cap open ios`, and press Run in Xcode. Publishing to the App Store needs an Apple Developer account ($99/year).

## No-install option: web app

Upload the `www/` folder to any free static host, such as GitHub Pages or Netlify Drop. Open the link on your phone, then choose **Add to Home Screen**. It installs with its own icon, opens fullscreen in landscape and works offline.

## Notes

- Saves are kept in the device's local storage. Use **Save Files → Export / Import** in the game to move a save between devices.
- The pixel font (Pixelify Sans) loads from Google Fonts the first time. Without internet the game falls back to a system font.
