import React, { useState } from 'react';
import { Check, CheckSquare, Copy, Square } from 'lucide-react';

interface ChecklistItem {
  id: string;
  title: string;
  detail: string;
  scope: 'Configured in Code' | 'Play Console Step';
}

const CHECKLIST_ITEMS: ChecklistItem[] = [
  {
    id: 'sdk35',
    title: 'Target SDK 35 (Android 15) & Compile SDK 35',
    detail: 'Meets Google Play Store mandatory target API level requirement in app/build.gradle.kts.',
    scope: 'Configured in Code',
  },
  {
    id: 'aab_splits',
    title: 'Play App Bundle (.aab) Density, Language & ABI Splits',
    detail: 'Configured in android.bundle so Google Play delivers compact downloads per device.',
    scope: 'Configured in Code',
  },
  {
    id: 'r8_shrink',
    title: 'R8 Minification, Resource Shrinking & Crash Line Numbers',
    detail: 'isMinifyEnabled = true & isShrinkResources = true with SourceFile kept in proguard-rules.pro.',
    scope: 'Configured in Code',
  },
  {
    id: 'edge_to_edge',
    title: 'Edge-to-Edge Safe Insets & Predictive Back Gesture',
    detail: 'enableEdgeToEdge(), WindowInsets.safeDrawing, and enableOnBackInvokedCallback="true".',
    scope: 'Configured in Code',
  },
  {
    id: 'adaptive_icon',
    title: 'Adaptive Vector Launcher Icon & Android 12+ Splash Screen',
    detail: 'ic_launcher.xml with monochrome layer for themed icons and SplashScreen API theme.',
    scope: 'Configured in Code',
  },
  {
    id: 'zero_perms',
    title: 'Zero Sensitive Permissions & In-App Privacy Policy',
    detail: 'Offline SharedPreferences storage with zero trackers, ads, or network calls.',
    scope: 'Configured in Code',
  },
  {
    id: 'keystore',
    title: 'Generate Upload Keystore (.jks) & Create keystore.properties',
    detail: 'Copy keystore.properties.example to keystore.properties before building signed AAB/APK.',
    scope: 'Play Console Step',
  },
  {
    id: 'console_listing',
    title: 'Upload Signed .aab, Store Graphics & Privacy Policy URL',
    detail: 'Submit 512px icon, 1024x500 feature graphic, 2+ phone screenshots, and Data Safety form.',
    scope: 'Play Console Step',
  },
];

interface CommandBlockProps {
  label: string;
  command: string;
}

const CommandBlock: React.FC<CommandBlockProps> = ({ label, command }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex items-center justify-between gap-4">
        <span className="text-xs font-semibold text-slate-700">{label}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-[#0F4C3A] hover:bg-slate-100"
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <pre className="mt-2 overflow-x-auto rounded-lg bg-slate-950 p-3 font-mono text-xs text-slate-100">
        <code>{command}</code>
      </pre>
    </div>
  );
};

export const PlayStoreChecklistSection: React.FC = () => {
  const [checkedIds, setCheckedIds] = useState<Set<string>>(
    () => new Set(['sdk35', 'aab_splits', 'r8_shrink', 'edge_to_edge', 'adaptive_icon', 'zero_perms'])
  );

  const toggleItem = (id: string) => {
    setCheckedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <>
      {/* Play Store Readiness */}
      <section id="play-store" className="border-t border-slate-200 py-16">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900">
              Google Play Store Readiness
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Six technical compliance requirements are pre-configured in the Gradle and Kotlin
              project. Check off the final signing and Play Console steps as you publish.
            </p>
          </div>
          <div className="text-sm font-medium text-slate-700 tabular-nums">
            {checkedIds.size} of {CHECKLIST_ITEMS.length} verified
          </div>
        </div>

        <div className="mt-8 grid gap-3 md:grid-cols-2">
          {CHECKLIST_ITEMS.map((item) => {
            const isChecked = checkedIds.has(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleItem(item.id)}
                className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-slate-300"
              >
                {isChecked ? (
                  <CheckSquare className="mt-0.5 h-5 w-5 shrink-0 text-[#0F4C3A]" />
                ) : (
                  <Square className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" />
                )}
                <div className="min-w-0">
                  <div className="text-xs font-medium text-slate-500">{item.scope}</div>
                  <div className="mt-0.5 font-display text-base font-semibold text-slate-900">
                    {item.title}
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.detail}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* GitHub & Android Studio Build Workflow */}
      <section id="github-build" className="border-t border-slate-200 py-16">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900">
            GitHub Transfer &amp; Android Studio AAB / APK Build
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Push this workspace directly to GitHub (CI builds are pre-wired in{' '}
            <code className="rounded bg-slate-200/70 px-1.5 py-0.5 font-mono text-sm text-slate-800">
              .github/workflows/android-build.yml
            </code>
            ), or open the <code className="font-mono text-sm">android/</code> directory in
            Android Studio to generate your signed <code className="font-mono text-sm">.aab</code>{' '}
            and <code className="font-mono text-sm">.apk</code>.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <CommandBlock
            label="01. Push Project to GitHub"
            command={`git init\ngit add .\ngit commit -m "Initial LexiQuest Kotlin Android game"\ngit branch -M main\ngit remote add origin https://github.com/<your-username>/lexiquest-android.git\ngit push -u origin main`}
          />
          <CommandBlock
            label="02. Generate Play Store Upload Keystore"
            command={`cd android\ncp keystore.properties.example keystore.properties\nkeytool -genkey -v -keystore release-keystore.jks \\\n  -keyalg RSA -keysize 2048 -validity 10000 -alias lexiquest`}
          />
          <CommandBlock
            label="03. Build Signed Play Store App Bundle (.aab)"
            command={`cd android\ngradle bundleRelease\n# Output: android/app/build/outputs/bundle/release/app-release.aab`}
          />
          <CommandBlock
            label="04. Build Signed Standalone APK (.apk) & Run Tests"
            command={`cd android\ngradle testDebugUnitTest\ngradle assembleRelease\n# Output: android/app/build/outputs/apk/release/app-release.apk`}
          />
        </div>
      </section>
    </>
  );
};
