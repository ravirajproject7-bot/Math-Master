import {useCallback, useEffect, useRef, useState} from 'react';
import {Home, Volume2, VolumeX} from 'lucide-react';
import mathWorldBg from './assets/images/math_world_bg.jpg';
import {HomeScreen} from './components/HomeScreen';
import {QuizScreen} from './components/QuizScreen';
import {ResultsScreen} from './components/ResultsScreen';
import {mathAudio} from './game/audio';
import {LANGUAGE_OPTIONS, TRANSLATIONS} from './game/i18n';
import {
  generateRoundQuestions,
  POINTS_PER_CORRECT,
  ROUND_QUESTION_COUNT,
} from './game/questionGenerator';
import {
  loadBestScores,
  loadDifficulty,
  loadLanguage,
  loadMuted,
  saveBestScores,
  saveDifficulty,
  saveLanguage,
  saveMuted,
} from './game/storage';
import type {
  BestScoresMap,
  ChintuMood,
  Difficulty,
  Language,
  MathQuestion,
  OperationFilter,
  RoundStats,
  ScreenMode,
} from './game/types';

export default function App() {
  const [screen, setScreen] = useState<ScreenMode>('HOME');
  const [language, setLanguage] = useState<Language>(() => loadLanguage());
  const [difficulty, setDifficulty] = useState<Difficulty>(() => loadDifficulty());
  const [operationFilter, setOperationFilter] = useState<OperationFilter>('mixed');
  const [bestScores, setBestScores] = useState<BestScoresMap>(() => loadBestScores());
  const [muted, setMuted] = useState<boolean>(() => {
    const initial = loadMuted();
    mathAudio.setMuted(initial);
    return initial;
  });

  // Round state
  const [questions, setQuestions] = useState<MathQuestion[]>([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [solvedHistory, setSolvedHistory] = useState<boolean[]>([]);
  const [wrongSelectedValues, setWrongSelectedValues] = useState<number[]>([]);
  const [firstTryCorrectCount, setFirstTryCorrectCount] = useState(0);
  const [wrongAttempts, setWrongAttempts] = useState(0);
  const [chintuMood, setChintuMood] = useState<ChintuMood>('idle');
  const [chintuMoodKey, setChintuMoodKey] = useState(1);
  const [pointsPopupKey, setPointsPopupKey] = useState(0);
  const [roundStats, setRoundStats] = useState<RoundStats | null>(null);
  const [resultsCelebrateKey, setResultsCelebrateKey] = useState(1);

  // Strict ref guard to prevent duplicate scoring on rapid multi-taps for the same question
  const scoredQuestionIdsRef = useRef<Set<string>>(new Set());
  const scoreRef = useRef(0);
  const streakRef = useRef(0);
  const maxStreakRef = useRef(0);
  const solvedCountRef = useRef(0);
  const firstTryRef = useRef(0);
  const wrongAttemptsRef = useRef(0);

  const t = TRANSLATIONS[language];
  const currentQuestion = questions[questionIndex] ?? null;
  const isCurrentSolved = currentQuestion ? scoredQuestionIdsRef.current.has(currentQuestion.id) || Boolean(solvedHistory[questionIndex]) : false;

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const handleToggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      mathAudio.setMuted(next);
      saveMuted(next);
      if (!next) {
        mathAudio.playButtonPop();
      }
      return next;
    });
  }, []);

  const handleSelectLanguage = useCallback((lang: Language) => {
    setLanguage(lang);
    saveLanguage(lang);
    mathAudio.playButtonPop();
  }, []);

  const handleSelectDifficulty = useCallback((diff: Difficulty) => {
    setDifficulty(diff);
    saveDifficulty(diff);
    mathAudio.playButtonPop();
  }, []);

  const handleSelectOperation = useCallback((op: OperationFilter) => {
    setOperationFilter(op);
    mathAudio.playButtonPop();
  }, []);

  const handleStartGame = useCallback(() => {
    const newQuestions = generateRoundQuestions(difficulty, operationFilter, ROUND_QUESTION_COUNT);
    scoredQuestionIdsRef.current = new Set();
    scoreRef.current = 0;
    streakRef.current = 0;
    maxStreakRef.current = 0;
    solvedCountRef.current = 0;
    firstTryRef.current = 0;
    wrongAttemptsRef.current = 0;

    setQuestions(newQuestions);
    setQuestionIndex(0);
    setScore(0);
    setStreak(0);
    setMaxStreak(0);
    setSolvedHistory(new Array(newQuestions.length).fill(false));
    setWrongSelectedValues([]);
    setFirstTryCorrectCount(0);
    setWrongAttempts(0);
    setChintuMood('idle');
    setChintuMoodKey((k) => k + 1);
    setPointsPopupKey(0);
    setRoundStats(null);
    setScreen('PLAYING');
    mathAudio.playButtonPop();
  }, [difficulty, operationFilter]);

  const handleGoHome = useCallback(() => {
    mathAudio.stopSpeech();
    mathAudio.playButtonPop();
    setScreen('HOME');
  }, []);

  const handleSelectAnswer = useCallback(
    (selectedValue: number) => {
      if (!currentQuestion) return;

      // Hard lock: prevent any duplicate scoring or changes once the question is solved
      if (scoredQuestionIdsRef.current.has(currentQuestion.id)) {
        return;
      }

      if (selectedValue === currentQuestion.correctAnswer) {
        scoredQuestionIdsRef.current.add(currentQuestion.id);

        const nextScore = scoreRef.current + POINTS_PER_CORRECT;
        scoreRef.current = nextScore;
        setScore(nextScore);

        const nextStreak = streakRef.current + 1;
        streakRef.current = nextStreak;
        setStreak(nextStreak);

        if (nextStreak > maxStreakRef.current) {
          maxStreakRef.current = nextStreak;
          setMaxStreak(nextStreak);
        }

        solvedCountRef.current += 1;
        if (wrongSelectedValues.length === 0) {
          firstTryRef.current += 1;
          setFirstTryCorrectCount(firstTryRef.current);
        }

        setSolvedHistory((prev) => {
          const updated = [...prev];
          updated[questionIndex] = true;
          return updated;
        });

        // Persist best score immediately if surpassed
        setBestScores((prev) => {
          if (nextScore > prev[difficulty]) {
            const updated = {...prev, [difficulty]: nextScore};
            saveBestScores(updated);
            return updated;
          }
          return prev;
        });

        setChintuMood('happy');
        setChintuMoodKey((k) => k + 1);
        setPointsPopupKey((k) => k + 1);

        // Clapping sound effect + encouraging happy voice
        mathAudio.playClapCelebration();
        mathAudio.speak(t.chintuCorrect, language);
      } else {
        if (wrongSelectedValues.includes(selectedValue)) return;

        wrongAttemptsRef.current += 1;
        setWrongAttempts(wrongAttemptsRef.current);
        streakRef.current = 0;
        setStreak(0);
        setWrongSelectedValues((prev) => [...prev, selectedValue]);

        setChintuMood('encourage');
        setChintuMoodKey((k) => k + 1);

        mathAudio.playGentleEncourage();
        mathAudio.speak(t.chintuWrong, language);
      }
    },
    [currentQuestion, wrongSelectedValues, questionIndex, difficulty, t.chintuCorrect, t.chintuWrong, language]
  );

  const handleNextQuestion = useCallback(() => {
    mathAudio.stopSpeech();
    if (questionIndex < questions.length - 1) {
      mathAudio.playButtonPop();
      setQuestionIndex((idx) => idx + 1);
      setWrongSelectedValues([]);
      setChintuMood('idle');
      setChintuMoodKey((k) => k + 1);
    } else {
      const finalScore = scoreRef.current;
      const previousBest = bestScores[difficulty];
      const isNewBest = finalScore > previousBest && finalScore > 0;
      const nextBestForDiff = Math.max(previousBest, finalScore);
      const nextMap: BestScoresMap = {
        ...bestScores,
        [difficulty]: nextBestForDiff,
      };
      if (isNewBest) {
        setBestScores(nextMap);
        saveBestScores(nextMap);
      }

      const summary: RoundStats = {
        totalQuestions: questions.length,
        score: finalScore,
        bestScoreForDifficulty: nextBestForDiff,
        overallBestScore: Math.max(nextMap.easy, nextMap.medium, nextMap.hard),
        isNewBest,
        solvedCount: solvedCountRef.current,
        firstTryCorrectCount: firstTryRef.current,
        wrongAttempts: wrongAttemptsRef.current,
        maxStreak: maxStreakRef.current,
        difficulty,
        operationFilter,
      };

      setRoundStats(summary);
      setResultsCelebrateKey((k) => k + 1);
      setScreen('RESULTS');

      if (finalScore >= questions.length * 5) {
        mathAudio.playRoundVictory();
        mathAudio.speak(t.chintuFinishHigh, language);
      } else {
        mathAudio.playButtonPop();
        mathAudio.speak(t.chintuFinishMid, language);
      }
    }
  }, [questionIndex, questions.length, bestScores, difficulty, operationFilter, t.chintuFinishHigh, t.chintuFinishMid, language]);

  const activeChintuMessage =
    chintuMood === 'happy'
      ? t.chintuCorrect
      : chintuMood === 'encourage'
        ? t.chintuWrong
        : t.chintuPrompt;

  const handleReplaySpeech = useCallback(() => {
    const line =
      screen === 'HOME'
        ? t.chintuWelcome
        : screen === 'RESULTS' && roundStats
          ? roundStats.score >= roundStats.totalQuestions * 7
            ? t.chintuFinishHigh
            : t.chintuFinishMid
          : activeChintuMessage;
    mathAudio.speak(line, language);
  }, [screen, roundStats, activeChintuMessage, t.chintuWelcome, t.chintuFinishHigh, t.chintuFinishMid, language]);

  return (
    <div className="relative min-h-[100dvh] w-full flex flex-col overflow-x-hidden">
      {/* Cheerful Storybook Backdrop */}
      <div className="fixed inset-0 -z-10 overflow-hidden bg-[#d8f1ff]" aria-hidden="true">
        <img
          src={mathWorldBg}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-bottom opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#bae6fd]/60 via-[#e0f2fe]/35 to-[#ecfdf5]/30" />
      </div>

      {/* Compact Top Utility Header */}
      <header className="safe-top safe-x mx-auto w-full max-w-5xl flex items-center justify-between gap-3 py-2.5 sm:py-3.5">
        <div className="flex items-center gap-2.5 min-w-0">
          {screen !== 'HOME' && (
            <button
              type="button"
              onClick={handleGoHome}
              aria-label={t.homeButton}
              className="touch-btn toy-btn-3d inline-flex items-center gap-1.5 min-h-[44px] min-w-[44px] px-3 rounded-2xl bg-white/95 border-2 border-white border-b-[4px] border-b-[#cbd5e1] text-[#0f4c81] font-cartoon text-sm sm:text-base font-bold shadow-sm cursor-pointer whitespace-nowrap shrink-0"
            >
              <Home className="h-5 w-5" />
              <span className="hidden sm:inline">{t.homeButton}</span>
            </button>
          )}
          <span className="font-cartoon text-lg sm:text-xl font-bold text-[#0f4c81] whitespace-nowrap truncate">
            {screen === 'HOME' ? 'MATH MASTER' : t.brandTitle}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {/* Quick Language Switcher during Play / Results */}
          {screen !== 'HOME' && (
            <div className="flex items-center rounded-2xl bg-white/90 border-2 border-white p-1 shadow-sm">
              {LANGUAGE_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => handleSelectLanguage(opt.code)}
                  className={`touch-btn min-h-[36px] min-w-[36px] px-2 rounded-xl font-cartoon text-xs font-bold transition-colors cursor-pointer ${
                    language === opt.code
                      ? 'bg-[#0284c7] text-white'
                      : 'text-[#35557a] hover:bg-sky-50'
                  }`}
                >
                  {opt.shortLabel}
                </button>
              ))}
            </div>
          )}

          {/* Mute / Sound Toggle */}
          <button
            type="button"
            onClick={handleToggleMute}
            aria-label={muted ? t.soundOff : t.soundOn}
            title={muted ? t.soundOff : t.soundOn}
            className={`touch-btn toy-btn-3d inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-2xl border-2 border-b-[4px] shadow-sm cursor-pointer ${
              muted
                ? 'bg-[#fee2e2] border-[#fca5a5] border-b-[#ef4444] text-[#991b1b]'
                : 'bg-white/95 border-white border-b-[#cbd5e1] text-[#0284c7]'
            }`}
          >
            {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col justify-center safe-bottom">
        {screen === 'HOME' && (
          <HomeScreen
            language={language}
            difficulty={difficulty}
            operationFilter={operationFilter}
            bestScores={bestScores}
            onSelectLanguage={handleSelectLanguage}
            onSelectDifficulty={handleSelectDifficulty}
            onSelectOperation={handleSelectOperation}
            onStartGame={handleStartGame}
            onReplayGreeting={handleReplaySpeech}
          />
        )}

        {screen === 'PLAYING' && currentQuestion && (
          <QuizScreen
            language={language}
            question={currentQuestion}
            questionIndex={questionIndex}
            totalQuestions={questions.length}
            score={score}
            bestScore={bestScores[difficulty]}
            streak={streak}
            chintuMood={chintuMood}
            chintuMoodKey={chintuMoodKey}
            chintuMessage={activeChintuMessage}
            isSolved={isCurrentSolved}
            wrongSelectedValues={wrongSelectedValues}
            solvedHistory={solvedHistory}
            pointsPopupKey={pointsPopupKey}
            onSelectAnswer={handleSelectAnswer}
            onNextQuestion={handleNextQuestion}
            onReplaySpeech={handleReplaySpeech}
          />
        )}

        {screen === 'RESULTS' && roundStats && (
          <ResultsScreen
            language={language}
            stats={roundStats}
            celebrateKey={resultsCelebrateKey}
            onPlayAgain={handleStartGame}
            onGoHome={handleGoHome}
            onReplaySpeech={handleReplaySpeech}
          />
        )}
      </div>
    </div>
  );
}
