import type {BestScoresMap, Difficulty, Language} from './types';

const BEST_SCORES_KEY = 'math_master_best_scores_v1';
const LANGUAGE_KEY = 'math_master_language_v1';
const DIFFICULTY_KEY = 'math_master_difficulty_v1';
const MUTE_KEY = 'math_master_muted_v1';

const DEFAULT_BEST_SCORES: BestScoresMap = {
  easy: 0,
  medium: 0,
  hard: 0,
};

export function loadBestScores(): BestScoresMap {
  try {
    const raw = window.localStorage.getItem(BEST_SCORES_KEY);
    if (!raw) return {...DEFAULT_BEST_SCORES};
    const parsed = JSON.parse(raw) as Partial<BestScoresMap>;
    return {
      easy: typeof parsed.easy === 'number' && parsed.easy >= 0 ? Math.floor(parsed.easy) : 0,
      medium: typeof parsed.medium === 'number' && parsed.medium >= 0 ? Math.floor(parsed.medium) : 0,
      hard: typeof parsed.hard === 'number' && parsed.hard >= 0 ? Math.floor(parsed.hard) : 0,
    };
  } catch {
    return {...DEFAULT_BEST_SCORES};
  }
}

export function saveBestScores(scores: BestScoresMap) {
  try {
    window.localStorage.setItem(BEST_SCORES_KEY, JSON.stringify(scores));
  } catch {
    // Ignore private mode / quota errors
  }
}

export function loadLanguage(): Language {
  try {
    const value = window.localStorage.getItem(LANGUAGE_KEY);
    if (value === 'gu' || value === 'hi' || value === 'en') {
      return value;
    }
    return 'en';
  } catch {
    return 'en';
  }
}

export function saveLanguage(language: Language) {
  try {
    window.localStorage.setItem(LANGUAGE_KEY, language);
  } catch {
    // Ignore storage errors
  }
}

export function loadDifficulty(): Difficulty {
  try {
    const value = window.localStorage.getItem(DIFFICULTY_KEY);
    if (value === 'easy' || value === 'medium' || value === 'hard') {
      return value;
    }
    return 'easy';
  } catch {
    return 'easy';
  }
}

export function saveDifficulty(difficulty: Difficulty) {
  try {
    window.localStorage.setItem(DIFFICULTY_KEY, difficulty);
  } catch {
    // Ignore storage errors
  }
}

export function loadMuted(): boolean {
  try {
    return window.localStorage.getItem(MUTE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function saveMuted(muted: boolean) {
  try {
    window.localStorage.setItem(MUTE_KEY, String(muted));
  } catch {
    // Ignore storage errors
  }
}
