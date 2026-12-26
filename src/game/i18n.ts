import type {Difficulty, Language, MathOperation, OperationFilter} from './types';

export interface LanguageOption {
  code: Language;
  nativeLabel: string;
  shortLabel: string;
  speechLocale: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  {code: 'gu', nativeLabel: 'ગુજરાતી', shortLabel: 'GU', speechLocale: 'gu-IN'},
  {code: 'hi', nativeLabel: 'हिन्दी', shortLabel: 'HI', speechLocale: 'hi-IN'},
  {code: 'en', nativeLabel: 'English', shortLabel: 'EN', speechLocale: 'en-IN'},
];

export interface TranslationBundle {
  brandTitle: string;
  localizedSubtitle: string;
  tagline: string;
  chintuName: string;
  chintuWelcome: string;
  chintuCorrect: string;
  chintuWrong: string;
  chintuPrompt: string;
  chintuFinishHigh: string;
  chintuFinishMid: string;
  selectLanguage: string;
  selectDifficulty: string;
  selectOperation: string;
  startGame: string;
  playAgain: string;
  homeButton: string;
  nextQuestion: string;
  finishRound: string;
  scoreLabel: string;
  bestScoreLabel: string;
  progressLabel: string;
  questionLabel: string;
  streakLabel: string;
  pointsBadge: string;
  alreadyScoredHint: string;
  resultsTitle: string;
  newBestLabel: string;
  solvedLabel: string;
  firstTryLabel: string;
  soundOn: string;
  soundOff: string;
  listenAgain: string;
  difficulties: Record<Difficulty, string>;
  operations: Record<OperationFilter, string>;
  operationWord: Record<MathOperation, string>;
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  gu: {
    brandTitle: 'MATH MASTER',
    localizedSubtitle: 'મેથ માસ્ટર',
    tagline: 'ચિન્ટુ સાથે રમતાં-રમતાં ગણિત શીખો!',
    chintuName: 'ચિન્ટુ',
    chintuWelcome: 'નમસ્તે મિત્રો! હું ચિન્ટુ છું. ચાલો ગણિતની મજા માણીએ!',
    chintuCorrect: 'વાહ! શાબાશ! એકદમ સાચો જવાબ!',
    chintuWrong: 'કોઈ વાંધો નહીં, ફરી પ્રયત્ન કરો!',
    chintuPrompt: 'સાચો જવાબ પસંદ કરો!',
    chintuFinishHigh: 'અદ્ભુત! તમે તો સાચા મેથ માસ્ટર છો!',
    chintuFinishMid: 'સરસ રમ્યા! ફરી રમીને વધુ સ્કોર કરો!',
    selectLanguage: 'ભાષા પસંદ કરો',
    selectDifficulty: 'કઠિનતા સ્તર',
    selectOperation: 'ગણિતનો પ્રકાર',
    startGame: 'રમત શરૂ કરો',
    playAgain: 'ફરીથી રમો',
    homeButton: 'હોમ',
    nextQuestion: 'આગળનો પ્રશ્ન',
    finishRound: 'પરિણામ જુઓ',
    scoreLabel: 'સ્કોર',
    bestScoreLabel: 'શ્રેષ્ઠ સ્કોર',
    progressLabel: 'પ્રગતિ',
    questionLabel: 'પ્રશ્ન',
    streakLabel: 'સ્ટ્રીક',
    pointsBadge: '+10 પોઇન્ટ્સ',
    alreadyScoredHint: 'આ પ્રશ્નના 10 પોઇન્ટ્સ મળી ગયા છે!',
    resultsTitle: 'રાઉન્ડ પૂરો થયો!',
    newBestLabel: 'નવો શ્રેષ્ઠ સ્કોર!',
    solvedLabel: 'સાચા જવાબો',
    firstTryLabel: 'પહેલા પ્રયત્ને સાચા',
    soundOn: 'અવાજ ચાલુ',
    soundOff: 'અવાજ બંધ',
    listenAgain: 'સાંભળો',
    difficulties: {
      easy: 'સરળ',
      medium: 'મધ્યમ',
      hard: 'અઘરું',
    },
    operations: {
      mixed: 'બધું મિશ્ર',
      add: 'સરવાળો',
      sub: 'બાદબાકી',
      mul: 'ગુણાકાર',
      div: 'ભાગાકાર',
    },
    operationWord: {
      add: 'સરવાળો',
      sub: 'બાદબાકી',
      mul: 'ગુણાકાર',
      div: 'ભાગાકાર',
    },
  },
  hi: {
    brandTitle: 'MATH MASTER',
    localizedSubtitle: 'मैथ मास्टर',
    tagline: 'चिंटू के साथ खेलते-खेलते गणित सीखें!',
    chintuName: 'चिंटू',
    chintuWelcome: 'नमस्ते दोस्त! मैं चिंटू हूँ। चलो गणित का मज़ा लें!',
    chintuCorrect: 'वाह! शाबाश! बिल्कुल सही जवाब!',
    chintuWrong: 'कोई बात नहीं, फिर कोशिश करो!',
    chintuPrompt: 'सही उत्तर चुनिए!',
    chintuFinishHigh: 'शानदार! तुम तो सच्चे मैथ मास्टर हो!',
    chintuFinishMid: 'बहुत बढ़िया खेले! चलो फिर से खेलें!',
    selectLanguage: 'भाषा चुनें',
    selectDifficulty: 'कठिनाई स्तर',
    selectOperation: 'गणित का प्रकार',
    startGame: 'खेल शुरू करें',
    playAgain: 'फिर से खेलें',
    homeButton: 'होम',
    nextQuestion: 'अगला प्रश्न',
    finishRound: 'परिणाम देखें',
    scoreLabel: 'स्कोर',
    bestScoreLabel: 'सर्वश्रेष्ठ स्कोर',
    progressLabel: 'प्रगति',
    questionLabel: 'प्रश्न',
    streakLabel: 'स्ट्रीक',
    pointsBadge: '+10 अंक',
    alreadyScoredHint: 'इस प्रश्न के 10 अंक मिल चुके हैं!',
    resultsTitle: 'राउंड पूरा हुआ!',
    newBestLabel: 'नया सर्वश्रेष्ठ स्कोर!',
    solvedLabel: 'सही उत्तर',
    firstTryLabel: 'पहली बार में सही',
    soundOn: 'आवाज़ चालू',
    soundOff: 'आवाज़ बंद',
    listenAgain: 'सुनें',
    difficulties: {
      easy: 'आसान',
      medium: 'मध्यम',
      hard: 'कठिन',
    },
    operations: {
      mixed: 'सभी मिश्रित',
      add: 'जोड़',
      sub: 'घटाव',
      mul: 'गुणा',
      div: 'भाग',
    },
    operationWord: {
      add: 'जोड़',
      sub: 'घटाव',
      mul: 'गुणा',
      div: 'भाग',
    },
  },
  en: {
    brandTitle: 'MATH MASTER',
    localizedSubtitle: 'Kids Math Adventure',
    tagline: 'Play and learn maths with Chintu!',
    chintuName: 'Chintu',
    chintuWelcome: "Hi friend! I'm Chintu. Ready for some fun maths?",
    chintuCorrect: 'Wow! Great job! Correct answer!',
    chintuWrong: "That's okay! Try again!",
    chintuPrompt: 'Pick the right answer!',
    chintuFinishHigh: 'Amazing! You are a true Math Master!',
    chintuFinishMid: 'Nice playing! Try again to beat your best!',
    selectLanguage: 'Choose Language',
    selectDifficulty: 'Difficulty Level',
    selectOperation: 'Math Practice',
    startGame: 'Start Game',
    playAgain: 'Play Again',
    homeButton: 'Home',
    nextQuestion: 'Next Question',
    finishRound: 'See Results',
    scoreLabel: 'Score',
    bestScoreLabel: 'Best Score',
    progressLabel: 'Progress',
    questionLabel: 'Question',
    streakLabel: 'Streak',
    pointsBadge: '+10 Points',
    alreadyScoredHint: '10 points already earned for this question!',
    resultsTitle: 'Round Complete!',
    newBestLabel: 'New Best Score!',
    solvedLabel: 'Solved Right',
    firstTryLabel: 'First Try Right',
    soundOn: 'Sound On',
    soundOff: 'Sound Off',
    listenAgain: 'Hear Chintu',
    difficulties: {
      easy: 'Easy',
      medium: 'Medium',
      hard: 'Hard',
    },
    operations: {
      mixed: 'All Mix',
      add: 'Add',
      sub: 'Subtract',
      mul: 'Multiply',
      div: 'Divide',
    },
    operationWord: {
      add: 'Addition',
      sub: 'Subtraction',
      mul: 'Multiplication',
      div: 'Division',
    },
  },
};
