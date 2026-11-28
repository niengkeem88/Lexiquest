import React, { useMemo, useState } from 'react';
import { Check, Copy, Download, FileCode2 } from 'lucide-react';
import {
  ANDROID_PROJECT_FILES,
  downloadAndroidProjectZip,
  ProjectFileEntry,
} from '../data/androidProjectFiles';

type FilterGroup = 'All Files' | ProjectFileEntry['group'];

const GROUPS: FilterGroup[] = [
  'All Files',
  'Kotlin Source',
  'Gradle & Signing',
  'Manifest & Resources',
  'Tests & GitHub CI',
];

export const KotlinSourceExplorer: React.FC = () => {
  const [activeGroup, setActiveGroup] = useState<FilterGroup>('Kotlin Source');
  const [selectedPath, setSelectedPath] = useState<string>(ANDROID_PROJECT_FILES[0].path);
  const [copied, setCopied] = useState(false);

  const filteredFiles = useMemo(() => {
    if (activeGroup === 'All Files') return ANDROID_PROJECT_FILES;
    return ANDROID_PROJECT_FILES.filter((f) => f.group === activeGroup);
  }, [activeGroup]);

  const activeFile = useMemo(() => {
    return (
      ANDROID_PROJECT_FILES.find((f) => f.path === selectedPath) ?? ANDROID_PROJECT_FILES[0]
    );
  }, [selectedPath]);

  const handleGroupChange = (group: FilterGroup) => {
    setActiveGroup(group);
    const firstInGroup =
      group === 'All Files'
        ? ANDROID_PROJECT_FILES[0]
        : ANDROID_PROJECT_FILES.find((f) => f.group === group);
    if (firstInGroup) {
      setSelectedPath(firstInGroup.path);
    }
  };

  const handleCopyFile = async () => {
    try {
      await navigator.clipboard.writeText(activeFile.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  const lineCount = activeFile.content.split('\n').length;

  return (
    <section id="kotlin-source" className="border-t border-slate-200 py-16">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900">
            Android Kotlin &amp; Gradle Project
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Every file below lives directly in the repository under{' '}
            <code className="rounded bg-slate-200/70 px-1.5 py-0.5 font-mono text-sm text-slate-800">
              android/
            </code>{' '}
            and{' '}
            <code className="rounded bg-slate-200/70 px-1.5 py-0.5 font-mono text-sm text-slate-800">
              .github/workflows/
            </code>
            . Inspect the Kotlin code or export the complete Android Studio archive.
          </p>
        </div>
        <button
          type="button"
          onClick={() => downloadAndroidProjectZip()}
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-50"
        >
          <Download className="h-4 w-4 text-[#0F4C3A]" />
          <span>Download ZIP ({ANDROID_PROJECT_FILES.length} files)</span>
        </button>
      </div>

      {/* Interactive Filter Tabs */}
      <div className="mt-8 flex flex-wrap gap-1.5">
        {GROUPS.map((group) => {
          const isActive = activeGroup === group;
          return (
            <button
              key={group}
              type="button"
              onClick={() => handleGroupChange(group)}
              className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-slate-900 text-white'
                  : 'border border-slate-200 bg-white text-slate-600 hover:text-slate-900'
              }`}
            >
              {group}
            </button>
          );
        })}
      </div>

      {/* Split Explorer & Code Pane */}
      <div className="mt-4 grid overflow-hidden rounded-2xl border border-slate-200 bg-white lg:grid-cols-[290px_1fr]">
        {/* File List */}
        <div className="max-h-[540px] overflow-y-auto border-b border-slate-200 bg-slate-50/70 p-2 lg:border-b-0 lg:border-r">
          <div className="flex flex-col gap-0.5">
            {filteredFiles.map((file) => {
              const selected = file.path === activeFile.path;
              return (
                <button
                  key={file.path}
                  type="button"
                  onClick={() => setSelectedPath(file.path)}
                  className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                    selected
                      ? 'bg-[#0F4C3A] font-medium text-white'
                      : 'text-slate-700 hover:bg-slate-200/60'
                  }`}
                >
                  <FileCode2
                    className={`h-4 w-4 shrink-0 ${selected ? 'text-white/90' : 'text-slate-400'}`}
                  />
                  <span className="truncate font-mono text-xs">{file.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Code Viewer */}
        <div className="flex min-w-0 flex-col bg-[#0F172A] text-slate-100">
          <div className="flex items-center justify-between gap-4 border-b border-slate-800 px-4 py-3">
            <div className="min-w-0">
              <div className="truncate font-mono text-xs text-slate-200">{activeFile.path}</div>
              <div className="mt-0.5 text-[11px] text-slate-400 tabular-nums">
                {activeFile.group} · {lineCount} lines
              </div>
            </div>
            <button
              type="button"
              onClick={handleCopyFile}
              className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-700 bg-slate-800 px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy File</span>
                </>
              )}
            </button>
          </div>

          <div className="max-h-[480px] overflow-auto p-4 font-mono text-[13px] leading-relaxed">
            <pre className="m-0">
              <code>{activeFile.content}</code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
};
