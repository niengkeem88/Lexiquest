# Google Play Store Readiness Checklist — LexiQuest

## Technical Requirements (Already Configured)
- **Target API Level**: `targetSdk = 35` (Android 15) and `compileSdk = 35`.
- **64-Bit & App Bundle Splits**: Configured `bundle` splits for language, density, and ABI; pure Kotlin/JVM code ensures full 64-bit (`arm64-v8a`, `x86_64`) compliance.
- **R8 Code Shrinking & Resource Shrinking**: Enabled in `release` build (`isMinifyEnabled = true`, `isShrinkResources = true`) with `SourceFile` and `LineNumberTable` preserved for Play Console crash symbolication.
- **Edge-to-Edge & Predictive Back**: `enableEdgeToEdge()`, `WindowInsets.safeDrawing`, and `android:enableOnBackInvokedCallback="true"` configured for Android 14/15.
- **Adaptive Icon & Splash Screen**: Vector adaptive launcher icons (`ic_launcher.xml` + monochrome themed icon) and Android 12+ `SplashScreen` API configured.

## Play Console Submission Steps
1. **App Signing**: Enroll in **Play App Signing** and upload your signed `.aab` (`app-release.aab`).
2. **Data Safety Form**: Declare **No data collected** and **No data shared** (game is 100% offline with zero permissions and zero analytics SDKs).
3. **Privacy Policy URL**: Host `PRIVACY_POLICY.md` on GitHub Pages (or your website) and paste the URL in **App content -> Privacy policy**.
4. **Store Listing Assets**:
   - App icon: 512x512 PNG
   - Feature graphic: 1024x500 PNG
   - At least 2 phone screenshots (1080x1920 or 16:9)
5. **Content Rating**: Complete the IARC questionnaire (no violence, no ads, no user-generated content -> Everyone / PEGI 3).
