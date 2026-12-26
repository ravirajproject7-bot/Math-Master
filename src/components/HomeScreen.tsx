import {Divide, Minus, Play, Plus, Shuffle, Trophy, X} from 'lucide-react';
import {LANGUAGE_OPTIONS, TRANSLATIONS} from '../game/i18n';
import type {BestScoresMap, Difficulty, Language, OperationFilter} from '../game/types';
import {ChintuCompanion} from './ChintuCompanion';

interface HomeScreenProps {
  language: Language;
  difficulty: Difficulty;
  operationFilter: OperationFilter;
  bestScores: BestScoresMap;
  onSelectLanguage: (lang: Language) => void;
  onSelectDifficulty: (diff: Difficulty) => void;
  onSelectOperation: (op: OperationFilter) => void;
  onStartGame: () => void;
  onReplayGreeting: () => void;
}

const DIFFICULTY_STYLES: Record<Difficulty, {active: string; inactive: string}> = {
  easy: {
    active: 'bg-[#10b981] text-white border-b-[5px] border-[#047857] shadow-[0_6px_14px_rgba(16,185,129,0.35)]',
    inactive: 'bg-[#ecfdf5] text-[#065f46] border-b-[5px] border-[#a7f3d0] hover:bg-[#d1fae5]',
  },
  medium: {
    active: 'bg-[#f59e0b] text-white border-b-[5px] border-[#b45309] shadow-[0_6px_14px_rgba(245,158,11,0.35)]',
    inactive: 'bg-[#fffbeb] text-[#92400e] border-b-[5px] border-[#fde68a] hover:bg-[#fef3c7]',
  },
  hard: {
    active: 'bg-[#f43f5e] text-white border-b-[5px] border-[#be123c] shadow-[0_6px_14px_rgba(244,63,94,0.35)]',
    inactive: 'bg-[#fff1f2] text-[#9f1239] border-b-[5px] border-[#fecdd3] hover:bg-[#ffe4e6]',
  },
};

export function HomeScreen({
  language,
  difficulty,
  operationFilter,
  bestScores,
  onSelectLanguage,
  onSelectDifficulty,
  onSelectOperation,
  onStartGame,
  onReplayGreeting,
}: HomeScreenProps) {
  const t = TRANSLATIONS[language];
  const overallBest = Math.max(bestScores.easy, bestScores.medium, bestScores.hard);

  const operations: {id: OperationFilter; icon: React.ReactNode}[] = [
    {id: 'mixed', icon: <Shuffle className="h-5 w-5" />},
    {id: 'add', icon: <Plus className="h-5 w-5 stroke-[2.8]" />},
    {id: 'sub', icon: <Minus className="h-5 w-5 stroke-[2.8]" />},
    {id: 'mul', icon: <X className="h-5 w-5 stroke-[2.8]" />},
    {id: 'div', icon: <Divide className="h-5 w-5 stroke-[2.8]" />},
  ];

  return (
    <main className="mx-auto w-full max-w-5xl px-3 sm:px-6 pb-8 pt-2 sm:pt-4">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(300px,0.92fr)_minmax(420px,1.18fr)] gap-5 lg:gap-7 items-stretch">
        {/* Left Hero Column: Title & Chintu */}
        <section className="toy-card rounded-[32px] p-5 sm:p-7 flex flex-col justify-between gap-5">
          <div className="text-center lg:text-left">
            <h1 className="font-cartoon text-4xl sm:text-5xl font-bold tracking-tight text-[#0284c7] leading-tight">
              <span className="inline-block text-[#f59e0b] drop-shadow-[0_3px_0_#92400e]">MATH</span>{' '}
              <span className="inline-block text-[#0284c7] drop-shadow-[0_3px_0_#075985]">MASTER</span>
            </h1>
            {language !== 'en' && (
              <p className="font-cartoon text-xl sm:text-2xl font-bold text-[#0f4c81] mt-1">
                {t.localizedSubtitle}
              </p>
            )}
            <p className="text-sm sm:text-base font-medium text-[#35557a] mt-2">
              {t.tagline}
            </p>
          </div>

          <ChintuCompanion
            mood="idle"
            moodKey={1}
            name={t.chintuName}
            message={t.chintuWelcome}
            listenLabel={t.listenAgain}
            onReplaySpeech={onReplayGreeting}
            size="hero"
          />

          {/* Clean unboxed best score summary */}
          <div className="flex items-center justify-center lg:justify-start gap-2.5 pt-2 border-t border-slate-200/80 text-sm sm:text-base font-semibold text-[#1e3a5f]">
            <Trophy className="h-5 w-5 text-[#f59e0b] shrink-0" />
            <span>{t.bestScoreLabel}:</span>
            <span className="font-cartoon text-xl font-bold text-[#d97706] tabular-nums">
              {overallBest}
            </span>
          </div>
        </section>

        {/* Right Setup Column: Language, Difficulty, Operation & Play */}
        <section className="toy-card rounded-[32px] p-5 sm:p-7 flex flex-col justify-between gap-5">
          {/* Language Selector */}
          <div>
            <h2 className="font-cartoon text-base sm:text-lg font-bold text-[#17304d] mb-2.5">
              {t.selectLanguage}
            </h2>
            <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
              {LANGUAGE_OPTIONS.map((opt) => {
                const isActive = opt.code === language;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => onSelectLanguage(opt.code)}
                    className={`touch-btn toy-btn-3d min-h-[54px] rounded-2xl px-2 py-2.5 font-cartoon text-base sm:text-lg font-bold flex flex-col items-center justify-center leading-tight ${
                      isActive
                        ? 'bg-[#0284c7] text-white border-b-[5px] border-[#0369a1] shadow-[0_6px_14px_rgba(2,132,199,0.35)]'
                        : 'bg-[#f0f9ff] text-[#0c4a6e] border-b-[5px] border-[#bae6fd] hover:bg-[#e0f2fe]'
                    }`}
                  >
                    <span className="whitespace-nowrap">{opt.nativeLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Difficulty Selector */}
          <div>
            <h2 className="font-cartoon text-base sm:text-lg font-bold text-[#17304d] mb-2.5">
              {t.selectDifficulty}
            </h2>
            <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
              {(['easy', 'medium', 'hard'] as Difficulty[]).map((level) => {
                const isActive = level === difficulty;
                const styles = DIFFICULTY_STYLES[level];
                return (
                  <button
                    key={level}
                    type="button"
                    onClick={() => onSelectDifficulty(level)}
                    className={`touch-btn toy-btn-3d min-h-[64px] rounded-2xl px-2 py-2.5 flex flex-col items-center justify-center gap-0.5 ${
                      isActive ? styles.active : styles.inactive
                    }`}
                  >
                    <span className="font-cartoon text-base sm:text-lg font-bold whitespace-nowrap">
                      {t.difficulties[level]}
                    </span>
                    <span className="text-xs font-semibold opacity-90 tabular-nums">
                      {t.scoreLabel}: {bestScores[level]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Operation Selector */}
          <div>
            <h2 className="font-cartoon text-base sm:text-lg font-bold text-[#17304d] mb-2.5">
              {t.selectOperation}
            </h2>
            <div className="grid grid-cols-5 gap-2">
              {operations.map((op) => {
                const isActive = op.id === operationFilter;
                return (
                  <button
                    key={op.id}
                    type="button"
                    onClick={() => onSelectOperation(op.id)}
                    aria-label={t.operations[op.id]}
                    className={`touch-btn toy-btn-3d min-h-[60px] rounded-2xl px-1.5 py-2 flex flex-col items-center justify-center gap-1 ${
                      isActive
                        ? 'bg-[#8b5cf6] text-white border-b-[5px] border-[#6d28d9] shadow-[0_6px_14px_rgba(139,92,246,0.32)]'
                        : 'bg-[#f5f3ff] text-[#4c1d95] border-b-[5px] border-[#ddd6fe] hover:bg-[#ede9fe]'
                    }`}
                  >
                    {op.icon}
                    <span className="text-[11px] sm:text-xs font-bold leading-none truncate max-w-full">
                      {t.operations[op.id]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Primary Start Button */}
          <button
            type="button"
            onClick={onStartGame}
            className="touch-btn toy-btn-3d w-full min-h-[68px] rounded-[24px] bg-gradient-to-b from-[#22c55e] to-[#16a34a] border-b-[7px] border-[#15803d] text-white font-cartoon text-2xl sm:text-3xl font-bold tracking-wide shadow-[0_10px_22px_rgba(22,163,74,0.38)] flex items-center justify-center gap-3 hover:brightness-105 cursor-pointer"
          >
            <Play className="h-7 w-7 fill-white stroke-white" />
            <span>{t.startGame}</span>
          </button>
        </section>
      </div>
    </main>
  );
}
