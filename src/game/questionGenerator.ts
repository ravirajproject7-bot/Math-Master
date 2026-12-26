import type {Difficulty, MathOperation, MathQuestion, OperationFilter} from './types';

export const ROUND_QUESTION_COUNT = 10;
export const POINTS_PER_CORRECT = 10;

const ALL_OPERATIONS: MathOperation[] = ['add', 'sub', 'mul', 'div'];

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function getSymbol(operation: MathOperation): '+' | '−' | '×' | '÷' {
  switch (operation) {
    case 'add':
      return '+';
    case 'sub':
      return '−';
    case 'mul':
      return '×';
    case 'div':
      return '÷';
  }
}

function generateOperands(operation: MathOperation, difficulty: Difficulty): {a: number; b: number; answer: number} {
  if (difficulty === 'easy') {
    switch (operation) {
      case 'add': {
        const a = randomInt(1, 10);
        const b = randomInt(1, 10);
        return {a, b, answer: a + b};
      }
      case 'sub': {
        const b = randomInt(1, 9);
        const answer = randomInt(1, 10);
        return {a: b + answer, b, answer};
      }
      case 'mul': {
        const a = randomInt(1, 5);
        const b = randomInt(1, 5);
        return {a, b, answer: a * b};
      }
      case 'div': {
        const b = randomInt(1, 5);
        const answer = randomInt(1, 5);
        return {a: b * answer, b, answer};
      }
    }
  }

  if (difficulty === 'medium') {
    switch (operation) {
      case 'add': {
        const a = randomInt(8, 35);
        const b = randomInt(6, 30);
        return {a, b, answer: a + b};
      }
      case 'sub': {
        const b = randomInt(6, 28);
        const answer = randomInt(4, 32);
        return {a: b + answer, b, answer};
      }
      case 'mul': {
        const a = randomInt(2, 9);
        const b = randomInt(2, 9);
        return {a, b, answer: a * b};
      }
      case 'div': {
        const b = randomInt(2, 9);
        const answer = randomInt(2, 9);
        return {a: b * answer, b, answer};
      }
    }
  }

  // Hard difficulty
  switch (operation) {
    case 'add': {
      const a = randomInt(24, 99);
      const b = randomInt(18, 85);
      return {a, b, answer: a + b};
    }
    case 'sub': {
      const b = randomInt(19, 68);
      const answer = randomInt(14, 72);
      return {a: b + answer, b, answer};
    }
    case 'mul': {
      const a = randomInt(4, 12);
      const b = randomInt(4, 12);
      return {a, b, answer: a * b};
    }
    case 'div': {
      const b = randomInt(3, 12);
      const answer = randomInt(3, 12);
      return {a: b * answer, b, answer};
    }
  }
}

function buildOptions(correct: number, operation: MathOperation, b: number, difficulty: Difficulty): number[] {
  const candidates = new Set<number>([correct]);
  const spread =
    difficulty === 'easy'
      ? [1, 2, 3, 4, 5]
      : difficulty === 'medium'
        ? [1, 2, 3, 4, 5, 6, 8, 10]
        : [1, 2, 3, 4, 5, 6, 9, 10, 12, 15];

  // Add smart distractors for multiplication/division
  if (operation === 'mul') {
    if (correct + b > 0) candidates.add(correct + b);
    if (correct - b > 0) candidates.add(correct - b);
  } else if (operation === 'div') {
    candidates.add(correct + 1);
    if (correct > 1) candidates.add(correct - 1);
    candidates.add(correct + 2);
  }

  let guard = 0;
  while (candidates.size < 4 && guard < 80) {
    guard += 1;
    const delta = spread[randomInt(0, spread.length - 1)] * (Math.random() < 0.5 ? 1 : -1);
    const candidate = correct + delta;
    if (candidate >= 0 && candidate !== correct) {
      candidates.add(candidate);
    }
  }

  // Fallback guarantee for 4 unique non-negative answers
  let fallback = 1;
  while (candidates.size < 4) {
    const val = correct + fallback;
    if (!candidates.has(val)) {
      candidates.add(val);
    }
    fallback += 1;
  }

  return shuffle(Array.from(candidates).slice(0, 4));
}

export function generateQuestion(
  difficulty: Difficulty,
  operationFilter: OperationFilter,
  forcedOperation?: MathOperation,
  index = 0
): MathQuestion {
  const operation =
    forcedOperation ??
    (operationFilter === 'mixed'
      ? ALL_OPERATIONS[randomInt(0, ALL_OPERATIONS.length - 1)]
      : operationFilter);

  const {a, b, answer} = generateOperands(operation, difficulty);
  const options = buildOptions(answer, operation, b, difficulty);

  return {
    id: `q-${Date.now()}-${index}-${Math.random().toString(36).slice(2, 7)}`,
    operandA: a,
    operandB: b,
    operation,
    symbol: getSymbol(operation),
    correctAnswer: answer,
    options,
  };
}

export function generateRoundQuestions(
  difficulty: Difficulty,
  operationFilter: OperationFilter,
  count = ROUND_QUESTION_COUNT
): MathQuestion[] {
  const questions: MathQuestion[] = [];
  const mixedPlan =
    operationFilter === 'mixed'
      ? shuffle([
          ...ALL_OPERATIONS,
          ...ALL_OPERATIONS,
          ALL_OPERATIONS[randomInt(0, 1)],
          ALL_OPERATIONS[randomInt(2, 3)],
        ]).slice(0, count)
      : [];

  for (let i = 0; i < count; i += 1) {
    const op = operationFilter === 'mixed' ? mixedPlan[i] : operationFilter;
    let q = generateQuestion(difficulty, operationFilter, op, i);
    // Avoid immediate duplicate equation
    let retries = 0;
    while (
      retries < 5 &&
      questions.some(
        (prev) => prev.operation === q.operation && prev.operandA === q.operandA && prev.operandB === q.operandB
      )
    ) {
      q = generateQuestion(difficulty, operationFilter, op, i);
      retries += 1;
    }
    questions.push(q);
  }

  return questions;
}
