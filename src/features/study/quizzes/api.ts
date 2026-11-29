import {
  apiClient,
  apiGet,
  apiPost,
  LONG_REQUEST,
} from "../../../lib/api/client";
import type {
  AttemptResult,
  Quiz,
  QuizAnswer,
  QuizAttempt,
  QuizAttemptsResponse,
  QuizInput,
  QuizListItem,
  QuizListResponse,
  QuizResponse,
} from "../../../types/quiz";

export async function listQuizzes(
  documentId: string | null,
): Promise<QuizListItem[]> {
  const result = await apiGet<QuizListResponse>("/study/quizzes", {
    params: { documentId: documentId ?? undefined },
  });
  return result.quizzes;
}

export async function getQuiz(id: string): Promise<Quiz> {
  const result = await apiGet<QuizResponse>(`/study/quizzes/${id}`);
  return result.quiz;
}

/** Generation can take several seconds, so this uses the long timeout. */
export async function createQuiz(input: QuizInput): Promise<Quiz> {
  const result = await apiPost<QuizResponse>(
    "/study/quizzes",
    input,
    LONG_REQUEST,
  );
  return result.quiz;
}

export async function deleteQuiz(id: string): Promise<void> {
  await apiClient.delete(`/study/quizzes/${id}`);
}

/** One entry per question, in question order: 0 to 3, or null when skipped. */
export function submitAttempt(
  id: string,
  answers: QuizAnswer[],
): Promise<AttemptResult> {
  return apiPost<AttemptResult>(`/study/quizzes/${id}/attempts`, { answers });
}

export async function listAttempts(id: string): Promise<QuizAttempt[]> {
  const result = await apiGet<QuizAttemptsResponse>(
    `/study/quizzes/${id}/attempts`,
  );
  return result.attempts;
}
