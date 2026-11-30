import React, { useEffect, useState, useCallback } from 'react';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Delete,
  Filter,
  Heart,
  Info,
  Lightbulb,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  AnswerSlot,
  buildBoardForPuzzle,
  CATEGORY_LABELS,
  GameMode,
  getDailyPuzzle,
  getDeck,
  getTodayKey,
  LetterTile,
  PlayerStats,
  playFeedbackTone,
  TriviaCategory,
  TriviaPuzzle,
} from '../data/puzzles';

const STATS_STORAGE_KEY = 'lexiquest_android_preview_stats_v1';

const DEFAULT_STATS: PlayerStats = {
  highScore: 0,
  bestStreak: 0,
  totalSolved: 0,
  gamesPlayed: 0,
  lastDailyDate: '',
  dailySolvedCount: 0,
  soundEnabled: true,
};

function loadStats(): PlayerStats {
  try {
    const raw = localStorage.getItem(STATS_STORAGE_KEY);
    if (!raw) return DEFAULT_STATS;
    return { ...DEFAULT_STATS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_STATS;
  }
}

function saveStats(stats: PlayerStats): void {
  try {
    localStorage.setItem(STATS_STORAGE_KEY, JSON.stringify(stats));
  } catch {
    // Ignore storage quota errors
  }
}

type Screen = 'HOME' | 'PLAYING' | 'SUMMARY';
type RoundFeedback = 'NONE' | 'CORRECT' | 'INCORRECT';

export const AndroidGameSimulator: React.FC = () => {
  const [screen, setScreen] = useState<Screen>('HOME');
  const [mode, setMode] = useState<GameMode>('CLASSIC');
  const [selectedCategory, setSelectedCategory] = useState<TriviaCategory>('ALL');
  const [deck, setDeck] = useState<TriviaPuzzle[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [bankTiles, setBankTiles] = useState<LetterTile[]>([]);
  const [answerSlots, setAnswerSlots] = useState<AnswerSlot[]>([]);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestRunStreak, setBestRunStreak] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [hintsRemaining, setHintsRemaining] = useState(3);
  const [solvedCount, setSolvedCount] = useState(0);
  const [feedback, setFeedback] = useState<RoundFeedback>('NONE');
  const [isRoundComplete, setIsRoundComplete] = useState(false);
  const [stats, setStats] = useState<PlayerStats>(loadStats);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);

  const currentPuzzle = deck[currentIndex] ?? null;
  const todayKey = getTodayKey();
  const dailyDoneToday = stats.lastDailyDate === todayKey;

  const updateAndPersistStats = useCallback((updater: (prev: PlayerStats) => PlayerStats) => {
    setStats((prev) => {
      const next = updater(prev);
      saveStats(next);
      return next;
    });
  }, []);

  const startGame = useCallback(
    (chosenMode: GameMode) => {
      const newDeck =
        chosenMode === 'CLASSIC'
          ? getDeck(selectedCategory, 10)
          : chosenMode === 'SURVIVAL'
            ? getDeck(selectedCategory)
            : [getDailyPuzzle()];

      const first = newDeck[0];
      if (!first) return;
      const { tiles, slots } = buildBoardForPuzzle(first);

      playFeedbackTone('tap', stats.soundEnabled);
      setMode(chosenMode);
      setDeck(newDeck);
      setCurrentIndex(0);
      setBankTiles(tiles);
      setAnswerSlots(slots);
      setScore(0);
      setStreak(0);
      setBestRunStreak(0);
      setHearts(3);
      setHintsRemaining(chosenMode === 'DAILY' ? 2 : 3);
      setSolvedCount(0);
      setFeedback('NONE');
      setIsRoundComplete(false);
      setScreen('PLAYING');
    },
    [selectedCategory, stats.soundEnabled]
  );

  const finishRun = useCallback(
    (finalScore: number, finalBestStreak: number, heartsLeft: number) => {
      updateAndPersistStats((prev) => ({
        ...prev,
        gamesPlayed: prev.gamesPlayed + 1,
        highScore: Math.max(prev.highScore, finalScore),
        bestStreak: Math.max(prev.bestStreak, finalBestStreak),
      }));
      setHearts(heartsLeft);
      setScreen('SUMMARY');
    },
    [updateAndPersistStats]
  );

  const evaluateSlots = useCallback(
    (slotsToCheck: AnswerSlot[]) => {
      if (!currentPuzzle) return;
      const guess = slotsToCheck.map((s) => s.tile?.letter ?? '').join('');
      if (guess === currentPuzzle.answer) {
        const nextStreak = streak + 1;
        const points = 100 + currentPuzzle.difficulty * 25 + (nextStreak - 1) * 20;
        const nextScore = score + points;
        const nextBestRun = Math.max(bestRunStreak, nextStreak);

        playFeedbackTone('correct', stats.soundEnabled);
        setScore(nextScore);
        setStreak(nextStreak);
        setBestRunStreak(nextBestRun);
        setSolvedCount((c) => c + 1);
        setFeedback('CORRECT');
        setIsRoundComplete(true);

        updateAndPersistStats((prev) => {
          const isNewDaily = mode === 'DAILY' && prev.lastDailyDate !== todayKey;
          return {
            ...prev,
            highScore: Math.max(prev.highScore, nextScore),
            bestStreak: Math.max(prev.bestStreak, nextStreak),
            totalSolved: prev.totalSolved + 1,
            lastDailyDate: mode === 'DAILY' ? todayKey : prev.lastDailyDate,
            dailySolvedCount: isNewDaily ? prev.dailySolvedCount + 1 : prev.dailySolvedCount,
          };
        });
      } else {
        playFeedbackTone('wrong', stats.soundEnabled);
        const nextHearts = mode === 'SURVIVAL' ? hearts - 1 : hearts;
        setStreak(0);
        setHearts(nextHearts);
        setFeedback('INCORRECT');
        if (mode === 'SURVIVAL' && nextHearts <= 0) {
          setIsRoundComplete(true);
        }
      }
    },
    [
      bestRunStreak,
      currentPuzzle,
      hearts,
      mode,
      score,
      stats.soundEnabled,
      streak,
      todayKey,
      updateAndPersistStats,
    ]
  );

  const handleTapBankTile = useCallback(
    (tileId: number) => {
      if (isRoundComplete) return;
      const tile = bankTiles.find((t) => t.id === tileId);
      if (!tile || tile.isEliminated) return;
      if (answerSlots.some((s) => s.tile?.id === tileId)) return;

      const emptyIdx = answerSlots.findIndex((s) => s.tile === null);
      if (emptyIdx === -1) return;

      playFeedbackTone('tap', stats.soundEnabled);
      const nextSlots = answerSlots.map((s, idx) =>
        idx === emptyIdx ? { ...s, tile } : s
      );
      setAnswerSlots(nextSlots);
      setFeedback('NONE');

      if (nextSlots.every((s) => s.tile !== null)) {
        evaluateSlots(nextSlots);
      }
    },
    [answerSlots, bankTiles, evaluateSlots, isRoundComplete, stats.soundEnabled]
  );

  const handleTapAnswerSlot = useCallback(
    (slotIdx: number) => {
      if (isRoundComplete) return;
      const slot = answerSlots[slotIdx];
      if (!slot || slot.isLockedHint || !slot.tile) return;

      playFeedbackTone('tap', stats.soundEnabled);
      setAnswerSlots((prev) =>
        prev.map((s, idx) => (idx === slotIdx ? { ...s, tile: null } : s))
      );
      setFeedback('NONE');
    },
    [answerSlots, isRoundComplete, stats.soundEnabled]
  );

  const handleClearSlots = useCallback(() => {
    if (isRoundComplete) return;
    playFeedbackTone('tap', stats.soundEnabled);
    setAnswerSlots((prev) => prev.map((s) => (s.isLockedHint ? s : { ...s, tile: null })));
    setFeedback('NONE');
  }, [isRoundComplete, stats.soundEnabled]);

  const handleRevealHint = useCallback(() => {
    if (!currentPuzzle || isRoundComplete || hintsRemaining <= 0) return;
    const targetIdx = answerSlots.findIndex(
      (slot) => !slot.isLockedHint && slot.tile?.letter !== currentPuzzle.answer[slot.index]
    );
    if (targetIdx === -1) return;

    const targetChar = currentPuzzle.answer[targetIdx];
    const usedIds = new Set(answerSlots.map((s) => s.tile?.id).filter((id): id is number => id !== undefined));
    const matchingTile =
      bankTiles.find((t) => !t.isEliminated && t.letter === targetChar && !usedIds.has(t.id)) ??
      bankTiles.find((t) => !t.isEliminated && t.letter === targetChar);

    if (!matchingTile) return;

    playFeedbackTone('tap', stats.soundEnabled);
    const nextSlots = answerSlots.map((s, idx) => {
      if (idx === targetIdx) {
        return { index: idx, tile: matchingTile, isLockedHint: true };
      }
      if (s.tile?.id === matchingTile.id && !s.isLockedHint) {
        return { ...s, tile: null };
      }
      return s;
    });

    setAnswerSlots(nextSlots);
    setHintsRemaining((h) => h - 1);
    setFeedback('NONE');

    if (nextSlots.every((s) => s.tile !== null)) {
      evaluateSlots(nextSlots);
    }
  }, [answerSlots, bankTiles, currentPuzzle, evaluateSlots, hintsRemaining, isRoundComplete, stats.soundEnabled]);

  const handleTrimHint = useCallback(() => {
    if (!currentPuzzle || isRoundComplete || hintsRemaining <= 0) return;

    const neededCounts: Record<string, number> = {};
    for (const ch of currentPuzzle.answer) {
      neededCounts[ch] = (neededCounts[ch] ?? 0) + 1;
    }

    const keepIds = new Set<number>();
    for (const tile of bankTiles) {
      if ((neededCounts[tile.letter] ?? 0) > 0) {
        keepIds.add(tile.id);
        neededCounts[tile.letter] -= 1;
      }
    }

    const decoys = bankTiles.filter((t) => !keepIds.has(t.id) && !t.isEliminated);
    if (decoys.length === 0) return;

    const eliminateIds = new Set(decoys.slice(0, 2).map((d) => d.id));
    playFeedbackTone('tap', stats.soundEnabled);
    setBankTiles((prev) =>
      prev.map((t) => (eliminateIds.has(t.id) ? { ...t, isEliminated: true } : t))
    );
    setAnswerSlots((prev) =>
      prev.map((s) => (s.tile && eliminateIds.has(s.tile.id) ? { ...s, tile: null } : s))
    );
    setHintsRemaining((h) => h - 1);
    setFeedback('NONE');
  }, [bankTiles, currentPuzzle, hintsRemaining, isRoundComplete, stats.soundEnabled]);

  const handleSkip = useCallback(() => {
    if (isRoundComplete) return;
    playFeedbackTone('wrong', stats.soundEnabled);
    const nextHearts = mode === 'SURVIVAL' ? hearts - 1 : hearts;
    setStreak(0);
    setHearts(nextHearts);
    setFeedback('INCORRECT');
    setIsRoundComplete(true);
    if (mode === 'SURVIVAL' && nextHearts <= 0) {
      finishRun(score, bestRunStreak, 0);
    }
  }, [bestRunStreak, finishRun, hearts, isRoundComplete, mode, score, stats.soundEnabled]);

  const handleNextPuzzle = useCallback(() => {
    const nextIdx = currentIndex + 1;
    if (mode === 'SURVIVAL' && hearts <= 0) {
      finishRun(score, bestRunStreak, 0);
      return;
    }
    if (nextIdx >= deck.length) {
      finishRun(score, bestRunStreak, hearts);
      return;
    }
    const nextPuzzle = deck[nextIdx];
    const { tiles, slots } = buildBoardForPuzzle(nextPuzzle);
    playFeedbackTone('tap', stats.soundEnabled);
    setCurrentIndex(nextIdx);
    setBankTiles(tiles);
    setAnswerSlots(slots);
    setFeedback('NONE');
    setIsRoundComplete(false);
  }, [bestRunStreak, currentIndex, deck, finishRun, hearts, mode, score, stats.soundEnabled]);

  // Support desktop keyboard typing while playing
  useEffect(() => {
    if (screen !== 'PLAYING' || showPrivacyModal) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === 'Enter' && isRoundComplete) {
        e.preventDefault();
        handleNextPuzzle();
        return;
      }
      if (e.key === 'Backspace' && !isRoundComplete) {
        const lastFilledIdx = [...answerSlots]
          .reverse()
          .find((s) => s.tile !== null && !s.isLockedHint)?.index;
        if (lastFilledIdx !== undefined) {
          e.preventDefault();
          handleTapAnswerSlot(lastFilledIdx);
        }
        return;
      }
      if (/^[a-zA-Z]$/.test(e.key) && !isRoundComplete) {
        const letter = e.key.toUpperCase();
        const usedIds = new Set(answerSlots.map((s) => s.tile?.id).filter((id): id is number => id !== undefined));
        const availableTile = bankTiles.find(
          (t) => !t.isEliminated && !usedIds.has(t.id) && t.letter === letter
        );
        if (availableTile) {
          e.preventDefault();
          handleTapBankTile(availableTile.id);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    answerSlots,
    bankTiles,
    handleNextPuzzle,
    handleTapAnswerSlot,
    handleTapBankTile,
    isRoundComplete,
    screen,
    showPrivacyModal,
  ]);

  const usedTileIds = new Set(
    answerSlots.map((s) => s.tile?.id).filter((id): id is number => id !== undefined)
  );

  return (
    <div className="mx-auto w-full max-w-[390px] select-none">
      {/* Android Device Bezel */}
      <div className="relative overflow-hidden rounded-[2.5rem] border-[8px] border-slate-900 bg-[#F7F7F5] shadow-xl">
        {/* Status Bar / Camera Punch */}
        <div className="flex items-center justify-between bg-[#F7F7F5] px-6 pt-3 pb-2 text-xs font-medium text-slate-700">
          <span className="font-mono tabular-nums">9:41</span>
          <div className="h-3.5 w-3.5 rounded-full bg-slate-900" aria-hidden="true" />
          <span className="font-mono text-[11px] tabular-nums">API 36</span>
        </div>

        {/* Viewport Screen */}
        <div className="relative min-h-[640px] max-h-[680px] overflow-y-auto px-5 pb-6 pt-2">
          {screen === 'HOME' && (
            <div className="flex flex-col gap-5">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                    LexiQuest
                  </h3>
                  <p className="text-sm text-slate-600">Trivia Letter Puzzle</p>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() =>
                      updateAndPersistStats((prev) => ({
                        ...prev,
                        soundEnabled: !prev.soundEnabled,
                      }))
                    }
                    aria-label={stats.soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
                    className="flex h-11 w-11 items-center justify-center rounded-xl text-slate-600 transition-colors hover:bg-slate-200/70 focus-visible:outline-2 focus-visible:outline-[#0F4C3A]"
                  >
                    {stats.soundEnabled ? (
                      <Volume2 className="h-5 w-5 text-[#0F4C3A]" />
                    ) : (
                      <VolumeX className="h-5 w-5" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowPrivacyModal(true)}
                    aria-label="Privacy Policy and App Info"
                    className="flex h-11 w-11 items-center justify-center rounded-xl text-slate-600 transition-colors hover:bg-slate-200/70 focus-visible:outline-2 focus-visible:outline-[#0F4C3A]"
                  >
                    <Info className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Stats Strip */}
              <div className="grid grid-cols-3 rounded-2xl border border-slate-200 bg-white py-3.5 text-center">
                <div>
                  <div className="font-display text-xl font-bold text-slate-900 tabular-nums">
                    {stats.highScore}
                  </div>
                  <div className="text-xs text-slate-500">High Score</div>
                </div>
                <div className="border-x border-slate-100">
                  <div className="font-display text-xl font-bold text-slate-900 tabular-nums">
                    {stats.bestStreak}
                  </div>
                  <div className="text-xs text-slate-500">Best Streak</div>
                </div>
                <div>
                  <div className="font-display text-xl font-bold text-slate-900 tabular-nums">
                    {stats.totalSolved}
                  </div>
                  <div className="text-xs text-slate-500">Solved</div>
                </div>
              </div>

              {/* Daily Puzzle Card */}
              <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#D2EFE4] p-4">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 text-sm font-semibold text-[#06291F]">
                    <Calendar className="h-4 w-4 shrink-0" />
                    <span className="truncate">
                      {dailyDoneToday ? 'Daily Completed' : 'Daily Puzzle'}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#06291F]/80">
                    {dailyDoneToday
                      ? 'Solved today. Replay anytime for practice.'
                      : 'One curated clue shared every day.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => startGame('DAILY')}
                  className="shrink-0 whitespace-nowrap rounded-xl bg-[#0F4C3A] px-4 py-2.5 text-sm font-semibold text-white transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-[#0F4C3A]"
                >
                  {dailyDoneToday ? 'Replay' : 'Play'}
                </button>
              </div>

              {/* Topic Filter */}
              <div>
                <div className="mb-2.5 text-sm font-semibold text-slate-900">Topic Filter</div>
                <div className="flex flex-wrap gap-1.5">
                  {(Object.keys(CATEGORY_LABELS) as TriviaCategory[]).map((cat) => {
                    const active = selectedCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => {
                          playFeedbackTone('tap', stats.soundEnabled);
                          setSelectedCategory(cat);
                        }}
                        className={`whitespace-nowrap rounded-lg px-3 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[#0F4C3A] ${
                          active
                            ? 'bg-[#0F4C3A] text-white'
                            : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {CATEGORY_LABELS[cat]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Mode Launch Buttons */}
              <div className="flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => startGame('CLASSIC')}
                  className="flex h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#0F4C3A] px-4 text-sm font-semibold text-white transition-transform hover:bg-[#0c3f30] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[#0F4C3A]"
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>Classic Mode · 10 Puzzles</span>
                </button>

                <button
                  type="button"
                  onClick={() => startGame('SURVIVAL')}
                  className="flex h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-50 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[#0F4C3A]"
                >
                  <Heart className="h-4 w-4 text-red-600" />
                  <span>Survival Mode · 3 Hearts</span>
                </button>
              </div>

              <div className="flex items-center justify-between border-t border-slate-200 pt-3 text-xs text-slate-500">
                <span>Offline · Zero Tracking</span>
                <button
                  type="button"
                  onClick={() => setShowPrivacyModal(true)}
                  className="font-medium text-[#0F4C3A] hover:underline"
                >
                  Privacy Policy
                </button>
              </div>
            </div>
          )}

          {screen === 'PLAYING' && currentPuzzle && (
            <div className="flex flex-col gap-4">
              {/* Top HUD */}
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setScreen('HOME')}
                  aria-label="Back to Home"
                  className="flex h-11 w-11 items-center justify-center rounded-xl text-slate-700 hover:bg-slate-200/70 focus-visible:outline-2 focus-visible:outline-[#0F4C3A]"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>

                <div className="text-center">
                  <div className="text-xs font-medium text-slate-500 tabular-nums">
                    {currentIndex + 1} / {deck.length}
                  </div>
                  <div className="text-sm font-semibold text-slate-900 tabular-nums">
                    Score {score} · Streak {streak}
                  </div>
                </div>

                {mode === 'SURVIVAL' ? (
                  <div className="flex items-center gap-0.5 pr-1" aria-label={`${hearts} hearts left`}>
                    {[0, 1, 2].map((idx) => (
                      <Heart
                        key={idx}
                        className={`h-4 w-4 ${
                          idx < hearts ? 'fill-red-600 text-red-600' : 'text-slate-300'
                        }`}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="pr-2 text-xs font-semibold text-[#0F4C3A] tabular-nums">
                    Hints {hintsRemaining}
                  </div>
                )}
              </div>

              {/* Progress */}
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full bg-[#0F4C3A] transition-all duration-200"
                  style={{ width: `${((currentIndex + 1) / deck.length) * 100}%` }}
                />
              </div>

              {/* Clue Card */}
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <div className="text-xs font-medium text-[#0F4C3A]">
                  {CATEGORY_LABELS[currentPuzzle.category]} · {currentPuzzle.answer.length} Letters
                </div>
                <p className="mt-2 font-display text-lg font-semibold leading-snug text-slate-900">
                  {currentPuzzle.clue}
                </p>
              </div>

              {/* Answer Slots */}
              <div className="flex flex-wrap justify-center gap-1.5 py-1">
                {answerSlots.map((slot) => {
                  const borderClass =
                    feedback === 'CORRECT'
                      ? 'border-[#0F4C3A] bg-[#D2EFE4]'
                      : feedback === 'INCORRECT'
                        ? 'border-red-500 bg-red-50'
                        : slot.isLockedHint
                          ? 'border-amber-500 bg-amber-50'
                          : slot.tile
                            ? 'border-[#0F4C3A] bg-white'
                            : 'border-slate-300 bg-slate-100';

                  return (
                    <button
                      key={slot.index}
                      type="button"
                      disabled={!slot.tile || slot.isLockedHint || isRoundComplete}
                      onClick={() => handleTapAnswerSlot(slot.index)}
                      aria-label={`Answer slot ${slot.index + 1}${slot.tile ? `, letter ${slot.tile.letter}` : ''}`}
                      className={`flex h-11 w-9 items-center justify-center rounded-xl border-[1.5px] font-display text-lg font-bold text-slate-900 transition-transform active:scale-95 disabled:cursor-default ${borderClass}`}
                    >
                      {slot.tile?.letter ?? ''}
                    </button>
                  );
                })}
              </div>

              {/* Feedback or Tile Bank */}
              {isRoundComplete ? (
                <div
                  className={`rounded-2xl p-4 ${
                    feedback === 'CORRECT' ? 'bg-[#D2EFE4]' : 'bg-slate-200/80'
                  }`}
                >
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                    <CheckCircle2 className="h-5 w-5 text-[#0F4C3A]" />
                    <span>
                      {feedback === 'CORRECT'
                        ? `Solved: ${currentPuzzle.answer}`
                        : `Answer: ${currentPuzzle.answer}`}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700">
                    {currentPuzzle.fact}
                  </p>
                  <button
                    type="button"
                    onClick={handleNextPuzzle}
                    className="mt-4 flex h-11 w-full items-center justify-center rounded-xl bg-[#0F4C3A] text-sm font-semibold text-white transition-transform active:scale-[0.98]"
                  >
                    {currentIndex + 1 >= deck.length || (mode === 'SURVIVAL' && hearts <= 0)
                      ? 'View Summary'
                      : 'Next Puzzle'}
                  </button>
                </div>
              ) : (
                <>
                  {feedback === 'INCORRECT' && (
                    <p className="text-center text-xs font-medium text-red-600">
                      Not quite — tap a placed letter to remove it or use a hint.
                    </p>
                  )}

                  {/* Scrambled Letter Bank */}
                  <div className="flex flex-wrap justify-center gap-2 py-1">
                    {bankTiles.map((tile) => {
                      const isUsed = usedTileIds.has(tile.id);
                      const disabled = isUsed || tile.isEliminated;
                      return (
                        <button
                          key={tile.id}
                          type="button"
                          disabled={disabled}
                          onClick={() => handleTapBankTile(tile.id)}
                          aria-label={disabled ? 'Empty tile' : `Letter ${tile.letter}`}
                          className={`flex h-12 w-11 items-center justify-center rounded-xl border font-display text-lg font-bold transition-transform active:scale-95 ${
                            disabled
                              ? 'border-slate-200/60 bg-slate-200/40 text-transparent'
                              : 'border-slate-300 bg-white text-slate-900 shadow-xs hover:border-[#0F4C3A]'
                          }`}
                        >
                          {disabled ? '' : tile.letter}
                        </button>
                      );
                    })}
                  </div>

                  {/* Power-up Controls */}
                  <div className="grid grid-cols-3 gap-2 pt-1">
                    <button
                      type="button"
                      disabled={hintsRemaining <= 0}
                      onClick={handleRevealHint}
                      className="flex h-11 items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-40"
                    >
                      <Lightbulb className="h-4 w-4 text-amber-600" />
                      <span>Reveal</span>
                    </button>
                    <button
                      type="button"
                      disabled={hintsRemaining <= 0}
                      onClick={handleTrimHint}
                      className="flex h-11 items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-40"
                    >
                      <Filter className="h-4 w-4 text-[#0F4C3A]" />
                      <span>Trim 2</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleClearSlots}
                      className="flex h-11 items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                    >
                      <Delete className="h-4 w-4 text-slate-600" />
                      <span>Clear</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleSkip}
                    className="mx-auto py-2 text-xs font-medium text-slate-500 hover:text-slate-900"
                  >
                    Reveal Answer &amp; Skip
                  </button>
                </>
              )}
            </div>
          )}

          {screen === 'SUMMARY' && (
            <div className="flex min-h-[560px] flex-col justify-center gap-6">
              <div className="text-center">
                <h3 className="font-display text-2xl font-bold text-slate-900">Round Complete</h3>
                <p className="mt-1 text-sm text-slate-600">
                  {mode === 'CLASSIC'
                    ? 'Classic 10'
                    : mode === 'SURVIVAL'
                      ? 'Survival Run'
                      : 'Daily Puzzle'}
                </p>
              </div>

              <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white px-5">
                <div className="flex items-center justify-between py-3.5 text-sm">
                  <span className="text-slate-600">Final Score</span>
                  <span className="font-display font-bold text-slate-900 tabular-nums">{score}</span>
                </div>
                <div className="flex items-center justify-between py-3.5 text-sm">
                  <span className="text-slate-600">Puzzles Solved</span>
                  <span className="font-display font-bold text-slate-900 tabular-nums">
                    {solvedCount} / {deck.length}
                  </span>
                </div>
                <div className="flex items-center justify-between py-3.5 text-sm">
                  <span className="text-slate-600">Best Run Streak</span>
                  <span className="font-display font-bold text-slate-900 tabular-nums">
                    {bestRunStreak}
                  </span>
                </div>
                <div className="flex items-center justify-between py-3.5 text-sm">
                  <span className="text-slate-600">All-Time High Score</span>
                  <span className="font-display font-bold text-[#0F4C3A] tabular-nums">
                    {stats.highScore}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => startGame(mode)}
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#0F4C3A] text-sm font-semibold text-white transition-transform active:scale-[0.98]"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Play Again</span>
                </button>
                <button
                  type="button"
                  onClick={() => setScreen('HOME')}
                  className="flex h-12 w-full items-center justify-center rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-900"
                >
                  Back to Home
                </button>
              </div>
            </div>
          )}

          {/* Privacy Modal inside Android frame */}
          {showPrivacyModal && (
            <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/45 p-5 backdrop-blur-xs">
              <div className="w-full rounded-2xl bg-white p-5 shadow-lg">
                <div className="flex items-center justify-between">
                  <h4 className="font-display text-lg font-bold text-slate-900">
                    Privacy Policy
                  </h4>
                  <button
                    type="button"
                    onClick={() => setShowPrivacyModal(false)}
                    aria-label="Close privacy dialog"
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-slate-600">
                  LexiQuest runs 100% offline on your device. It requests zero sensitive
                  permissions, includes no ad SDKs, and transmits no analytics or personal
                  data.
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                  Scores and streaks are saved locally in Android SharedPreferences.
                </p>
                <button
                  type="button"
                  onClick={() => setShowPrivacyModal(false)}
                  className="mt-4 h-10 w-full rounded-xl bg-[#0F4C3A] text-xs font-semibold text-white"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Android Gesture Pill */}
        <div className="flex justify-center bg-[#F7F7F5] pb-2.5 pt-1">
          <div className="h-1 w-28 rounded-full bg-slate-300" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
};
