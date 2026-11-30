# LexiQuest — Kotlin Trivia Puzzle for Android

A Play-Store-ready **Kotlin & Jetpack Compose** trivia letter-puzzle game inside `/android`, paired with an interactive browser preview and project exporter.

## Project Structure

- `android/` — Complete Android Studio Gradle project (Kotlin 2.0.21, Compose BOM, Material 3, Target SDK 36)
- `.github/workflows/android-build.yml` — Automated GitHub Actions workflow that runs JUnit tests and builds `.apk` and `.aab` artifacts
- `PRIVACY_POLICY.md` — Offline privacy policy ready for Google Play Console
- `PLAY_STORE_CHECKLIST.md` — Step-by-step release checklist for Google Play submission

## Opening in Android Studio

1. Clone this repository (or extract the downloaded Android project ZIP).
2. Open **Android Studio** -> **File** -> **Open** -> select the `android/` folder.
3. Wait for Gradle Sync (requires JDK 17 and Android SDK Platform 36).
4. Click **Run** to test on an emulator or physical Android device.

## Building Signed `.aab` and `.apk` for Google Play

1. In `android/`, copy `keystore.properties.example` to `keystore.properties`.
2. Generate your upload keystore in Android Studio (**Build -> Generate Signed App Bundle / APK -> Create new...**) or via CLI:
   ```bash
   keytool -genkey -v -keystore android/release-keystore.jks -keyalg RSA -keysize 2048 -validity 10000 -alias lexiquest
   ```
3. Update `android/keystore.properties` with your passwords and alias (this file is gitignored).
4. Build the Play Store App Bundle (`.aab`) and APK (`.apk`):
   - **Android Studio GUI**: `Build -> Generate Signed App Bundle / APK...`
   - **CLI (from `android/`):**
     - `gradle bundleRelease` -> `android/app/build/outputs/bundle/release/app-release.aab`
     - `gradle assembleRelease` -> `android/app/build/outputs/apk/release/app-release.apk`
