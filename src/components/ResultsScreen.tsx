import {Home, RotateCcw, Star, Trophy} from 'lucide-react';
import {TRANSLATIONS} from '../game/i18n';
import type {Language, RoundStats} from '../game/types';
import {ChintuCompanion} from './ChintuCompanion';
import {ConfettiBurst} from './ConfettiBurst';

interface ResultsScreenProps {
  language: Language;
  stats: RoundStats;
  celebrateKey: number;
  onPlayAgain: () => void;
  onGoHome: () => void;
  onReplaySpeech: () => void;
}

export function ResultsScreen({
  language,
  stats,
  celebrateKey,
  onPlayAgain,
  onGoHome,
  onReplaySpeech,
}: ResultsScreenProps) {
  const t = TRANSLATIONS[language];
  const maxScore = stats.totalQuestions * 10;
  const ratio = maxScore > 0 ? stats.score / maxScore : 0;
  const stars = ratio >= 0.8 ? 3 : ratio >= 0.5 ? 2 : 1;
  const isGreat = ratio >= 0.7;

  return (
    <main className="mx-auto w-full max-w-2xl px-3 sm:px-6 pb-8 pt-2 sm:pt-5">
      <section className="relative toy-card rounded-[34px] p-5 sm:p-8 overflow-hidden">
        {isGreat && <ConfettiBurst triggerKey={celebrateKey} intensity="high" />}

        <div className="relative z-10 flex flex-col items-center gap-5 text-center">
          <div>
            <h1 className="font-cartoon text-3xl sm:text-4xl font-bold text-[#0f4c81]">
              {t.resultsTitle}
            </h1>
            {stats.isNewBest && (
              <p className="mt-1 font-cartoon text-lg sm:text-xl font-bold text-[#d97706] flex items-center justify-center gap-2">
                <Trophy className="h-5 w-5 text-[#f59e0b]" />
                {t.newBestLabel}
              </p>
            )}
          </div>

          {/* 3 Earned Stars */}
          <div className="flex items-center justify-center gap-3">
            {[1, 2, 3].map((idx) => (
              <Star
                key={idx}
                className={`h-11 w-11 sm:h-14 sm:w-14 transition-transform ${
                  idx <= stars
                    ? 'fill-[#fbbf24] text-[#d97706] drop-shadow-[0_4px_0_rgba(180,83,9,0.28)]'
                    : 'fill-slate-200 text-slate-300'
                }`}
              />
            ))}
          </div>

          <ChintuCompanion
            mood={isGreat ? 'happy' : 'encourage'}
            moodKey={celebrateKey}
            name={t.chintuName}
            message={isGreat ? t.chintuFinishHigh : t.chintuFinishMid}
            listenLabel={t.listenAgain}
            onReplaySpeech={onReplaySpeech}
            size="compact"
          />

          {/* Clean Score & Stats Row */}
          <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="rounded-2xl bg-[#eff6ff] border-2 border-[#bfdbfe] p-3">
              <div className="text-xs font-semibold text-[#35557a]">{t.scoreLabel}</div>
              <div className="font-cartoon text-2xl sm:text-3xl font-bold text-[#0284c7] tabular-nums">
                {stats.score}
              </div>
            </div>
            <div className="rounded-2xl bg-[#fffbeb] border-2 border-[#fde68a] p-3">
              <div className="text-xs font-semibold text-[#78350f]">{t.bestScoreLabel}</div>
              <div className="font-cartoon text-2xl sm:text-3xl font-bold text-[#d97706] tabular-nums">
                {stats.bestScoreForDifficulty}
              </div>
            </div>
            <div className="rounded-2xl bg-[#ecfdf5] border-2 border-[#a7f3d0] p-3">
              <div className="text-xs font-semibold text-[#065f46]">{t.solvedLabel}</div>
              <div className="font-cartoon text-2xl sm:text-3xl font-bold text-[#16a34a] tabular-nums">
                {stats.solvedCount}/{stats.totalQuestions}
              </div>
            </div>
            <div className="rounded-2xl bg-[#f5f3ff] border-2 border-[#ddd6fe] p-3">
              <div className="text-xs font-semibold text-[#4c1d95]">{t.firstTryLabel}</div>
              <div className="font-cartoon text-2xl sm:text-3xl font-bold text-[#7c3aed] tabular-nums">
                {stats.firstTryCorrectCount}/{stats.totalQuestions}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <button
              type="button"
              onClick={onPlayAgain}
              className="touch-btn toy-btn-3d min-h-[62px] rounded-[22px] bg-gradient-to-b from-[#22c55e] to-[#16a34a] border-b-[6px] border-[#15803d] text-white font-cartoon text-xl sm:text-2xl font-bold flex items-center justify-center gap-2.5 shadow-[0_8px_18px_rgba(22,163,74,0.34)] cursor-pointer"
            >
              <RotateCcw className="h-6 w-6 stroke-[2.6]" />
              <span>{t.playAgain}</span>
            </button>
            <button
              type="button"
              onClick={onGoHome}
              className="touch-btn toy-btn-3d min-h-[62px] rounded-[22px] bg-gradient-to-b from-[#0ea5e9] to-[#0284c7] border-b-[6px] border-[#0369a1] text-white font-cartoon text-xl sm:text-2xl font-bold flex items-center justify-center gap-2.5 shadow-[0_8px_18px_rgba(2,132,199,0.3)] cursor-pointer"
            >
              <Home className="h-6 w-6 stroke-[2.6]" />
              <span>{t.homeButton}</span>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
