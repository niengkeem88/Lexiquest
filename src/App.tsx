/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Download } from 'lucide-react';
import { AndroidGameSimulator } from './components/AndroidGameSimulator';
import { KotlinSourceExplorer } from './components/KotlinSourceExplorer';
import { PlayStoreChecklistSection } from './components/PlayStoreChecklistSection';
import { downloadAndroidProjectZip } from './data/androidProjectFiles';

export default function App() {
  const [exporting, setExporting] = useState(false);

  const handleExportZip = async () => {
    setExporting(true);
    try {
      await downloadAndroidProjectZip();
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F7F5] text-slate-900">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-[#F7F7F5]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
          <a
            href="#playable-demo"
            className="font-display text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            LexiQuest
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a
              href="#playable-demo"
              className="hover:text-slate-900 hover:underline whitespace-nowrap shrink-0"
            >
              Playable Demo
            </a>
            <a
              href="#kotlin-source"
              className="hover:text-slate-900 hover:underline whitespace-nowrap shrink-0"
            >
              Kotlin Source
            </a>
            <a
              href="#play-store"
              className="hover:text-slate-900 hover:underline whitespace-nowrap shrink-0"
            >
              Play Store Readiness
            </a>
            <a
              href="#github-build"
              className="hover:text-slate-900 hover:underline whitespace-nowrap shrink-0"
            >
              GitHub &amp; Build
            </a>
          </nav>

          <button
            type="button"
            onClick={handleExportZip}
            disabled={exporting}
            className="inline-flex h-10 items-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-[#0F4C3A] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#0c3f30] disabled:opacity-60"
          >
            <Download className="h-4 w-4" />
            <span>{exporting ? 'Preparing...' : 'Export Android ZIP'}</span>
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6">
        {/* Hero + Interactive Android Preview */}
        <section id="playable-demo" className="py-12 lg:py-16">
          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="max-w-xl">
              <div className="text-sm font-medium text-slate-500">
                Kotlin 2.0 · Jetpack Compose · Material 3 · Target SDK 35
              </div>

              <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl text-balance">
                A Play-Store-ready trivia puzzle game built in Kotlin.
              </h1>

              <p className="mt-5 text-lg leading-relaxed text-slate-600">
                LexiQuest pairs general-knowledge clues with a tactile letter-tile unscrambler.
                Players solve 40 curated puzzles across five topics in Classic, Survival, and Daily
                modes — with zero ads, zero trackers, and full Android 15 compliance.
              </p>

              {/* Key Technical Specs Strip */}
              <div className="mt-8 grid grid-cols-2 gap-6 border-y border-slate-200 py-6 sm:grid-cols-4">
                <div>
                  <div className="font-display text-2xl font-bold text-slate-900 tabular-nums">
                    API 35
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500">Target SDK</div>
                </div>
                <div>
                  <div className="font-display text-2xl font-bold text-slate-900 tabular-nums">
                    40
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500">Curated Puzzles</div>
                </div>
                <div>
                  <div className="font-display text-2xl font-bold text-slate-900 tabular-nums">
                    0
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500">Sensitive Permissions</div>
                </div>
                <div>
                  <div className="font-display text-2xl font-bold text-slate-900 tabular-nums">
                    AAB / APK
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500">R8 Release Ready</div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={handleExportZip}
                  disabled={exporting}
                  className="inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-xl bg-[#0F4C3A] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0c3f30]"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Android Studio Project</span>
                </button>
                <a
                  href="#kotlin-source"
                  className="inline-flex h-12 items-center whitespace-nowrap rounded-xl border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
                >
                  Inspect Kotlin Source
                </a>
              </div>

              <p className="mt-4 text-xs text-slate-500">
                Try the live game inside the Android preview frame — tap letter tiles or type on
                your keyboard.
              </p>
            </div>

            <div>
              <AndroidGameSimulator />
            </div>
          </div>
        </section>

        <KotlinSourceExplorer />
        <PlayStoreChecklistSection />
      </main>

      <footer className="border-t border-slate-200 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-xs text-slate-500 sm:flex-row">
          <span>LexiQuest · Kotlin &amp; Jetpack Compose Trivia Puzzle</span>
          <div className="flex items-center gap-5">
            <a href="#kotlin-source" className="hover:text-slate-900">
              Source Files
            </a>
            <a href="#play-store" className="hover:text-slate-900">
              Play Store Checklist
            </a>
            <a href="#github-build" className="hover:text-slate-900">
              Build Guide
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
