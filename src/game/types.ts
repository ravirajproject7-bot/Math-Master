export type Language = 'gu' | 'hi' | 'en';

export type Difficulty = 'easy' | 'medium' | 'hard';

export type MathOperation = 'add' | 'sub' | 'mul' | 'div';

export type OperationFilter = 'mixed' | MathOperation;

export type ScreenMode = 'HOME' | 'PLAYING' | 'RESULTS';

export type ChintuMood = 'idle' | 'happy' | 'encourage';

export interface MathQuestion {
  id: string;
  operandA: number;
  operandB: number;
  operation: MathOperation;
  symbol: '+' | '−' | '×' | '÷';
  correctAnswer: number;
  options: number[];
}

export interface RoundStats {
  totalQuestions: number;
  score: number;
  bestScoreForDifficulty: number;
  overallBestScore: number;
  isNewBest: boolean;
  solvedCount: number;
  firstTryCorrectCount: number;
  wrongAttempts: number;
  maxStreak: number;
  difficulty: Difficulty;
  operationFilter: OperationFilter;
}

export interface BestScoresMap {
  easy: number;
  medium: number;
  hard: number;
}
