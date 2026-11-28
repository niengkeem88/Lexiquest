import JSZip from 'jszip';

import androidGitignore from '../../android/.gitignore?raw';
import keystoreExample from '../../android/keystore.properties.example?raw';
import gradleProperties from '../../android/gradle.properties?raw';
import settingsGradle from '../../android/settings.gradle.kts?raw';
import rootBuildGradle from '../../android/build.gradle.kts?raw';
import libsVersionsToml from '../../android/gradle/libs.versions.toml?raw';
import gradleWrapperProps from '../../android/gradle/wrapper/gradle-wrapper.properties?raw';
import appBuildGradle from '../../android/app/build.gradle.kts?raw';
import proguardRules from '../../android/app/proguard-rules.pro?raw';
import androidManifest from '../../android/app/src/main/AndroidManifest.xml?raw';
import icLauncherXml from '../../android/app/src/main/res/mipmap-anydpi-v26/ic_launcher.xml?raw';
import icLauncherRoundXml from '../../android/app/src/main/res/mipmap-anydpi-v26/ic_launcher_round.xml?raw';
import icLauncherBg from '../../android/app/src/main/res/drawable/ic_launcher_background.xml?raw';
import icLauncherFg from '../../android/app/src/main/res/drawable/ic_launcher_foreground.xml?raw';
import stringsXml from '../../android/app/src/main/res/values/strings.xml?raw';
import themesXml from '../../android/app/src/main/res/values/themes.xml?raw';
import backupRulesXml from '../../android/app/src/main/res/xml/backup_rules.xml?raw';
import dataExtractionXml from '../../android/app/src/main/res/xml/data_extraction_rules.xml?raw';
import mainActivityKt from '../../android/app/src/main/java/com/lexiquest/triviapuzzle/MainActivity.kt?raw';
import triviaModelsKt from '../../android/app/src/main/java/com/lexiquest/triviapuzzle/model/TriviaModels.kt?raw';
import puzzleBankKt from '../../android/app/src/main/java/com/lexiquest/triviapuzzle/data/PuzzleBank.kt?raw';
import statsRepoKt from '../../android/app/src/main/java/com/lexiquest/triviapuzzle/data/StatsRepository.kt?raw';
import themeKt from '../../android/app/src/main/java/com/lexiquest/triviapuzzle/ui/theme/Theme.kt?raw';
import triviaViewModelKt from '../../android/app/src/main/java/com/lexiquest/triviapuzzle/ui/TriviaViewModel.kt?raw';
import homeScreenKt from '../../android/app/src/main/java/com/lexiquest/triviapuzzle/ui/screens/HomeScreen.kt?raw';
import gameScreenKt from '../../android/app/src/main/java/com/lexiquest/triviapuzzle/ui/screens/GameScreen.kt?raw';
import summaryScreenKt from '../../android/app/src/main/java/com/lexiquest/triviapuzzle/ui/screens/SummaryScreen.kt?raw';
import privacyDialogKt from '../../android/app/src/main/java/com/lexiquest/triviapuzzle/ui/screens/PrivacyDialog.kt?raw';
import puzzleBankTestKt from '../../android/app/src/test/java/com/lexiquest/triviapuzzle/PuzzleBankTest.kt?raw';
import githubWorkflowYml from '../../.github/workflows/android-build.yml?raw';
import readmeMd from '../../README.md?raw';
import checklistMd from '../../PLAY_STORE_CHECKLIST.md?raw';
import privacyMd from '../../PRIVACY_POLICY.md?raw';

export interface ProjectFileEntry {
  path: string;
  label: string;
  group: 'Kotlin Source' | 'Gradle & Signing' | 'Manifest & Resources' | 'Tests & GitHub CI';
  language: 'kotlin' | 'xml' | 'gradle' | 'yaml' | 'markdown' | 'properties';
  content: string;
}

export const ANDROID_PROJECT_FILES: ProjectFileEntry[] = [
  {
    path: 'android/app/src/main/java/com/lexiquest/triviapuzzle/MainActivity.kt',
    label: 'MainActivity.kt',
    group: 'Kotlin Source',
    language: 'kotlin',
    content: mainActivityKt,
  },
  {
    path: 'android/app/src/main/java/com/lexiquest/triviapuzzle/ui/TriviaViewModel.kt',
    label: 'TriviaViewModel.kt',
    group: 'Kotlin Source',
    language: 'kotlin',
    content: triviaViewModelKt,
  },
  {
    path: 'android/app/src/main/java/com/lexiquest/triviapuzzle/model/TriviaModels.kt',
    label: 'TriviaModels.kt',
    group: 'Kotlin Source',
    language: 'kotlin',
    content: triviaModelsKt,
  },
  {
    path: 'android/app/src/main/java/com/lexiquest/triviapuzzle/data/PuzzleBank.kt',
    label: 'PuzzleBank.kt',
    group: 'Kotlin Source',
    language: 'kotlin',
    content: puzzleBankKt,
  },
  {
    path: 'android/app/src/main/java/com/lexiquest/triviapuzzle/data/StatsRepository.kt',
    label: 'StatsRepository.kt',
    group: 'Kotlin Source',
    language: 'kotlin',
    content: statsRepoKt,
  },
  {
    path: 'android/app/src/main/java/com/lexiquest/triviapuzzle/ui/screens/HomeScreen.kt',
    label: 'HomeScreen.kt',
    group: 'Kotlin Source',
    language: 'kotlin',
    content: homeScreenKt,
  },
  {
    path: 'android/app/src/main/java/com/lexiquest/triviapuzzle/ui/screens/GameScreen.kt',
    label: 'GameScreen.kt',
    group: 'Kotlin Source',
    language: 'kotlin',
    content: gameScreenKt,
  },
  {
    path: 'android/app/src/main/java/com/lexiquest/triviapuzzle/ui/screens/SummaryScreen.kt',
    label: 'SummaryScreen.kt',
    group: 'Kotlin Source',
    language: 'kotlin',
    content: summaryScreenKt,
  },
  {
    path: 'android/app/src/main/java/com/lexiquest/triviapuzzle/ui/screens/PrivacyDialog.kt',
    label: 'PrivacyDialog.kt',
    group: 'Kotlin Source',
    language: 'kotlin',
    content: privacyDialogKt,
  },
  {
    path: 'android/app/src/main/java/com/lexiquest/triviapuzzle/ui/theme/Theme.kt',
    label: 'Theme.kt',
    group: 'Kotlin Source',
    language: 'kotlin',
    content: themeKt,
  },
  {
    path: 'android/app/build.gradle.kts',
    label: 'app/build.gradle.kts',
    group: 'Gradle & Signing',
    language: 'gradle',
    content: appBuildGradle,
  },
  {
    path: 'android/gradle/libs.versions.toml',
    label: 'libs.versions.toml',
    group: 'Gradle & Signing',
    language: 'properties',
    content: libsVersionsToml,
  },
  {
    path: 'android/build.gradle.kts',
    label: 'build.gradle.kts',
    group: 'Gradle & Signing',
    language: 'gradle',
    content: rootBuildGradle,
  },
  {
    path: 'android/settings.gradle.kts',
    label: 'settings.gradle.kts',
    group: 'Gradle & Signing',
    language: 'gradle',
    content: settingsGradle,
  },
  {
    path: 'android/gradle.properties',
    label: 'gradle.properties',
    group: 'Gradle & Signing',
    language: 'properties',
    content: gradleProperties,
  },
  {
    path: 'android/gradle/wrapper/gradle-wrapper.properties',
    label: 'gradle-wrapper.properties',
    group: 'Gradle & Signing',
    language: 'properties',
    content: gradleWrapperProps,
  },
  {
    path: 'android/keystore.properties.example',
    label: 'keystore.properties.example',
    group: 'Gradle & Signing',
    language: 'properties',
    content: keystoreExample,
  },
  {
    path: 'android/app/proguard-rules.pro',
    label: 'proguard-rules.pro',
    group: 'Gradle & Signing',
    language: 'properties',
    content: proguardRules,
  },
  {
    path: 'android/.gitignore',
    label: 'android/.gitignore',
    group: 'Gradle & Signing',
    language: 'properties',
    content: androidGitignore,
  },
  {
    path: 'android/app/src/main/AndroidManifest.xml',
    label: 'AndroidManifest.xml',
    group: 'Manifest & Resources',
    language: 'xml',
    content: androidManifest,
  },
  {
    path: 'android/app/src/main/res/mipmap-anydpi-v26/ic_launcher.xml',
    label: 'ic_launcher.xml',
    group: 'Manifest & Resources',
    language: 'xml',
    content: icLauncherXml,
  },
  {
    path: 'android/app/src/main/res/mipmap-anydpi-v26/ic_launcher_round.xml',
    label: 'ic_launcher_round.xml',
    group: 'Manifest & Resources',
    language: 'xml',
    content: icLauncherRoundXml,
  },
  {
    path: 'android/app/src/main/res/drawable/ic_launcher_background.xml',
    label: 'ic_launcher_background.xml',
    group: 'Manifest & Resources',
    language: 'xml',
    content: icLauncherBg,
  },
  {
    path: 'android/app/src/main/res/drawable/ic_launcher_foreground.xml',
    label: 'ic_launcher_foreground.xml',
    group: 'Manifest & Resources',
    language: 'xml',
    content: icLauncherFg,
  },
  {
    path: 'android/app/src/main/res/values/strings.xml',
    label: 'strings.xml',
    group: 'Manifest & Resources',
    language: 'xml',
    content: stringsXml,
  },
  {
    path: 'android/app/src/main/res/values/themes.xml',
    label: 'themes.xml',
    group: 'Manifest & Resources',
    language: 'xml',
    content: themesXml,
  },
  {
    path: 'android/app/src/main/res/xml/backup_rules.xml',
    label: 'backup_rules.xml',
    group: 'Manifest & Resources',
    language: 'xml',
    content: backupRulesXml,
  },
  {
    path: 'android/app/src/main/res/xml/data_extraction_rules.xml',
    label: 'data_extraction_rules.xml',
    group: 'Manifest & Resources',
    language: 'xml',
    content: dataExtractionXml,
  },
  {
    path: 'android/app/src/test/java/com/lexiquest/triviapuzzle/PuzzleBankTest.kt',
    label: 'PuzzleBankTest.kt',
    group: 'Tests & GitHub CI',
    language: 'kotlin',
    content: puzzleBankTestKt,
  },
  {
    path: '.github/workflows/android-build.yml',
    label: 'android-build.yml',
    group: 'Tests & GitHub CI',
    language: 'yaml',
    content: githubWorkflowYml,
  },
  {
    path: 'README.md',
    label: 'README.md',
    group: 'Tests & GitHub CI',
    language: 'markdown',
    content: readmeMd,
  },
  {
    path: 'PLAY_STORE_CHECKLIST.md',
    label: 'PLAY_STORE_CHECKLIST.md',
    group: 'Tests & GitHub CI',
    language: 'markdown',
    content: checklistMd,
  },
  {
    path: 'PRIVACY_POLICY.md',
    label: 'PRIVACY_POLICY.md',
    group: 'Tests & GitHub CI',
    language: 'markdown',
    content: privacyMd,
  },
];

export async function downloadAndroidProjectZip(): Promise<void> {
  const zip = new JSZip();
  for (const entry of ANDROID_PROJECT_FILES) {
    zip.file(entry.path, entry.content);
  }
  const blob = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'lexiquest-android-kotlin.zip';
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}
