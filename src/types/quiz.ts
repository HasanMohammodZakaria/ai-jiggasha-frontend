export type QuizListItem = {
  id: string;
  /** Null if the document was deleted (quizzes are kept after that). */
  documentId: string | null;
  title: string;
  questionCount: number;
  attemptCount: number;
  createdAt: string;
};

export type QuizQuestion = {
  id: string;
  position: number;
  question: string;
  /** Four options. The correct answer is never part of this data. */
  options: string[];
};

/** The playable quiz: no correct answers, so nothing can leak before submit. */
export type Quiz = {
  id: string;
  title: string;
  documentId: string | null;
  createdAt: string;
  questions: QuizQuestion[];
};

export type QuizInput = {
  documentId: string;
  /** 3 to 20. */
  count: number;
};

/** 0 to 3, or null when the question was skipped. */
export type QuizAnswer = number | null;

export type QuizAttempt = {
  id: string;
  score: number;
  total: number;
  createdAt: string;
};

export type QuestionResult = {
  questionId: string;
  selectedIndex: number | null;
  correctIndex: number;
  isCorrect: boolean;
  explanation: string;
  sourcePageStart: number | null;
  sourceSectionLabel: string | null;
};

export type AttemptResult = {
  attempt: QuizAttempt;
  results: QuestionResult[];
};

export type QuizListResponse = { quizzes: QuizListItem[] };
export type QuizResponse = { quiz: Quiz };
export type QuizAttemptsResponse = { attempts: QuizAttempt[] };
