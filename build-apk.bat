@echo off
setlocal
cd /d "%~dp0"
echo === Building Dice Beasts APK ===
where node >nul 2>nul || (echo Node.js is not installed. Get it from https://nodejs.org & pause & exit /b 1)
if not defined JAVA_HOME if exist "C:\Program Files\Android\Android Studio\jbr" set "JAVA_HOME=C:\Program Files\Android\Android Studio\jbr"
if not defined ANDROID_HOME if exist "%LOCALAPPDATA%\Android\Sdk" set "ANDROID_HOME=%LOCALAPPDATA%\Android\Sdk"
if not defined ANDROID_HOME (echo Android SDK not found. Install Android Studio and open it once first. & pause & exit /b 1)
call npm install || goto :fail
if not exist android (call npx cap add android || goto :fail)
call npx @capacitor/assets generate --android --iconBackgroundColor "#120a1e" --splashBackgroundColor "#120a1e"
call node scripts\patch-android.js || goto :fail
call npx cap sync android || goto :fail
cd android
call gradlew.bat assembleDebug || goto :fail
cd ..
copy /y android\app\build\outputs\apk\debug\app-debug.apk DiceBeasts.apk >nul
echo.
echo Done! DiceBeasts.apk is in this folder. Send it to your phone and open it to install.
pause
exit /b 0
:fail
echo.
echo Build failed. Scroll up to see the error.
pause
exit /b 1
