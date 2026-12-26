import {ArrowRight, Check, Flame, Star, Trophy, X} from 'lucide-react';
import {TRANSLATIONS} from '../game/i18n';
import type {ChintuMood, Language, MathQuestion} from '../game/types';
import {ChintuCompanion} from './ChintuCompanion';

interface QuizScreenProps {
  language: Language;
  question: MathQuestion;
  questionIndex: number;
  totalQuestions: number;
  score: number;
  bestScore: number;
  streak: number;
  chintuMood: ChintuMood;
  chintuMoodKey: number;
  chintuMessage: string;
  isSolved: boolean;
  wrongSelectedValues: number[];
  solvedHistory: boolean[];
  pointsPopupKey: number;
  onSelectAnswer: (value: number) => void;
  onNextQuestion: () => void;
  onReplaySpeech: () => void;
}

const OPTION_PALETTES = [
  {
    base: 'bg-[#e0f2fe] text-[#0c4a6e] border-[#38bdf8] border-b-[6px] border-b-[#0284c7] hover:bg-[#bae6fd]',
    badge: 'bg-[#0284c7] text-white',
    letter: 'A',
  },
  {
    base: 'bg-[#fef3c7] text-[#78350f] border-[#fbbf24] border-b-[6px] border-b-[#d97706] hover:bg-[#fde68a]',
    badge: 'bg-[#d97706] text-white',
    letter: 'B',
  },
  {
    base: 'bg-[#fce7f3] text-[#831843] border-[#f472b6] border-b-[6px] border-b-[#db2777] hover:bg-[#fbcfe8]',
    badge: 'bg-[#db2777] text-white',
    letter: 'C',
  },
  {
    base: 'bg-[#ede9fe] text-[#4c1d95] border-[#a78bfa] border-b-[6px] border-b-[#7c3aed] hover:bg-[#ddd6fe]',
    badge: 'bg-[#7c3aed] text-white',
    letter: 'D',
  },
];

export function QuizScreen({
  language,
  question,
  questionIndex,
  totalQuestions,
  score,
  bestScore,
  streak,
  chintuMood,
  chintuMoodKey,
  chintuMessage,
  isSolved,
  wrongSelectedValues,
  solvedHistory,
  pointsPopupKey,
  onSelectAnswer,
  onNextQuestion,
  onReplaySpeech,
}: QuizScreenProps) {
  const t = TRANSLATIONS[language];
  const isLastQuestion = questionIndex >= totalQuestions - 1;
  const progressPercent = Math.round(((questionIndex + (isSolved ? 1 : 0)) / totalQuestions) * 100);

  return (
    <main className="mx-auto w-full max-w-5xl px-3 sm:px-6 pb-8 pt-1.5 sm:pt-3 flex flex-col gap-4">
      {/* Compact Score & Progress Strip */}
      <section className="toy-card rounded-3xl px-4 py-3 sm:px-5 sm:py-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-4 mb-2.5">
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="relative flex items-center gap-1.5">
              <Star className="h-5 w-5 fill-[#fbbf24] text-[#d97706] shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-[#35557a]">{t.scoreLabel}:</span>
              <span className="font-cartoon text-xl sm:text-2xl font-bold text-[#0f4c81] tabular-nums">
                {score}
              </span>
              {pointsPopupKey > 0 && (
                <span
                  key={pointsPopupKey}
                  aria-hidden="true"
                  className="animate-points-float pointer-events-none absolute -top-2 left-1/2 font-cartoon text-lg font-bold text-[#16a34a] whitespace-nowrap drop-shadow-[0_2px_0_#ffffff]"
                >
                  +10!
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              <Trophy className="h-4 w-4 sm:h-5 sm:w-5 text-[#f59e0b] shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-[#35557a]">{t.bestScoreLabel}:</span>
              <span className="font-cartoon text-lg sm:text-xl font-bold text-[#b45309] tabular-nums">
                {Math.max(bestScore, score)}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs sm:text-sm font-bold text-[#1e3a5f]">
            {streak >= 2 && (
              <span className="flex items-center gap-1 text-[#ea580c] tabular-nums">
                <Flame className="h-4 w-4 fill-[#fb923c] text-[#ea580c]" />
                {streak}
              </span>
            )}
            <span className="tabular-nums">
              {t.questionLabel} {questionIndex + 1} / {totalQuestions}
            </span>
          </div>
        </div>

        {/* Playful Progress Bar with Step Stones */}
        <div className="flex items-center gap-1.5" role="progressbar" aria-valuenow={progressPercent} aria-valuemin={0} aria-valuemax={100} aria-label={t.progressLabel}>
          {Array.from({length: totalQuestions}, (_, idx) => {
            const solved = solvedHistory[idx];
            const isCurrent = idx === questionIndex;
            return (
              <span
                key={idx}
                className={`h-3 flex-1 rounded-full transition-colors duration-200 ${
                  solved
                    ? 'bg-[#22c55e] shadow-[0_2px_0_#15803d]'
                    : isCurrent
                      ? 'bg-[#38bdf8] shadow-[0_2px_0_#0284c7]'
                      : 'bg-slate-200'
                }`}
              />
            );
          })}
        </div>
      </section>

      {/* Main Responsive Arena: Stacked on Android/Mobile, 2-Column on Desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(280px,0.88fr)_minmax(420px,1.22fr)] gap-4 lg:gap-6 items-stretch">
        {/* Chintu Reaction Area */}
        <section className="toy-card rounded-[32px] p-4 sm:p-5 lg:p-6 flex flex-col justify-center">
          <ChintuCompanion
            mood={chintuMood}
            moodKey={chintuMoodKey}
            name={t.chintuName}
            message={chintuMessage}
            listenLabel={t.listenAgain}
            onReplaySpeech={onReplaySpeech}
            size="play"
          />
        </section>

        {/* Question Card + 4 Big Multiple-Choice Options + Next Question */}
        <section className="toy-card rounded-[32px] p-4 sm:p-6 lg:p-7 flex flex-col justify-between gap-5">
          {/* Question Display */}
          <div
            key={question.id}
            className="animate-question-enter rounded-[26px] bg-gradient-to-b from-[#eff6ff] to-[#e0f2fe] border-[3px] border-[#93c5fd] px-4 py-6 sm:py-8 text-center shadow-inner"
          >
            <div className="text-xs sm:text-sm font-bold text-[#0369a1] mb-2">
              {t.operationWord[question.operation]}
              <span aria-hidden="true" className="mx-2 opacity-50">·</span>
              {t.pointsBadge}
            </div>

            <div className="font-cartoon text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#0f2f57] tabular-nums flex items-center justify-center gap-3 sm:gap-5 flex-wrap">
              <span>{question.operandA}</span>
              <span className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-[#fbbf24] text-[#78350f] border-b-[4px] border-[#d97706] shadow-sm leading-none">
                {question.symbol}
              </span>
              <span>{question.operandB}</span>
              <span className="text-[#0284c7]">=</span>
              <span
                className={`inline-flex items-center justify-center min-w-[64px] sm:min-w-[84px] h-14 sm:h-16 rounded-2xl px-3 border-[3px] ${
                  isSolved
                    ? 'bg-[#dcfce7] border-[#22c55e] text-[#15803d]'
                    : 'bg-white border-dashed border-[#0284c7] text-[#0284c7]'
                }`}
              >
                {isSolved ? question.correctAnswer : '?'}
              </span>
            </div>
          </div>

          {/* 4 Big Child-Friendly Answer Buttons */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {question.options.map((option, idx) => {
              const palette = OPTION_PALETTES[idx];
              const isCorrectOption = option === question.correctAnswer;
              const isWrongPicked = wrongSelectedValues.includes(option);
              const showAsCorrect = isSolved && isCorrectOption;
              const showAsWrong = isWrongPicked;
              const isDisabled = isSolved || isWrongPicked;

              let buttonClass = `${palette.base} border-2`;
              let badgeClass = palette.badge;

              if (showAsCorrect) {
                buttonClass =
                  'bg-[#22c55e] text-white border-2 border-[#16a34a] border-b-[6px] border-b-[#15803d] shadow-[0_8px_18px_rgba(22,163,74,0.35)]';
                badgeClass = 'bg-white text-[#15803d]';
              } else if (showAsWrong) {
                buttonClass =
                  'bg-[#fee2e2] text-[#991b1b] border-2 border-[#fca5a5] border-b-[4px] border-b-[#f87171] opacity-75 cursor-not-allowed';
                badgeClass = 'bg-[#ef4444] text-white';
              } else if (isSolved) {
                buttonClass =
                  'bg-slate-100 text-slate-400 border-2 border-slate-200 border-b-[4px] border-b-slate-300 opacity-65 cursor-not-allowed';
                badgeClass = 'bg-slate-300 text-slate-600';
              }

              return (
                <button
                  key={`${question.id}-opt-${idx}`}
                  type="button"
                  disabled={isDisabled}
                  onClick={() => onSelectAnswer(option)}
                  className={`touch-btn toy-btn-3d relative min-h-[72px] sm:min-h-[84px] rounded-[22px] px-3 sm:px-5 py-3 flex items-center justify-between gap-2 font-cartoon text-3xl sm:text-4xl font-bold tabular-nums ${buttonClass} ${
                    !isDisabled ? 'cursor-pointer' : ''
                  }`}
                >
                  <span
                    className={`h-8 w-8 sm:h-9 sm:w-9 rounded-xl text-sm sm:text-base font-bold flex items-center justify-center shrink-0 ${badgeClass}`}
                  >
                    {showAsCorrect ? (
                      <Check className="h-5 w-5 stroke-[3.5]" />
                    ) : showAsWrong ? (
                      <X className="h-5 w-5 stroke-[3.5]" />
                    ) : (
                      palette.letter
                    )}
                  </span>
                  <span className="flex-1 text-center leading-none">{option}</span>
                  <span className="w-4 sm:w-5 shrink-0" aria-hidden="true" />
                </button>
              );
            })}
          </div>

          {/* Solved hint + Always-accessible Next Question button */}
          <div className="flex flex-col gap-2.5">
            {isSolved && (
              <p className="text-center text-xs sm:text-sm font-bold text-[#15803d]">
                {t.alreadyScoredHint}
              </p>
            )}
            <button
              type="button"
              onClick={onNextQuestion}
              className={`touch-btn toy-btn-3d w-full min-h-[60px] sm:min-h-[64px] rounded-[22px] font-cartoon text-xl sm:text-2xl font-bold text-white flex items-center justify-center gap-2.5 cursor-pointer ${
                isSolved
                  ? 'animate-cta-ready bg-gradient-to-b from-[#0ea5e9] to-[#0284c7] border-b-[6px] border-[#0369a1] shadow-[0_8px_18px_rgba(2,132,199,0.36)]'
                  : 'bg-gradient-to-b from-[#64748b] to-[#475569] border-b-[6px] border-[#334155]'
              }`}
            >
              <span>{isLastQuestion ? t.finishRound : t.nextQuestion}</span>
              <ArrowRight className="h-6 w-6 stroke-[2.8]" />
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
