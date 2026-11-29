import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { queryKeys } from "../../../lib/api/query-keys";
import type { QuizAnswer, QuizInput } from "../../../types/quiz";
import {
  createQuiz,
  deleteQuiz,
  getQuiz,
  listAttempts,
  listQuizzes,
  submitAttempt,
} from "./api";

/** Matches the cached lists only: not the detail entries, not the attempt lists. */
const isListQuery = (query: { queryKey: readonly unknown[] }) =>
  query.queryKey.length === 2 && query.queryKey[1] !== "detail";

export function useQuizzes(documentId: string | null) {
  return useQuery({
    queryKey: queryKeys.quizzes.list({ documentId: documentId ?? undefined }),
    queryFn: () => listQuizzes(documentId),
    refetchOnWindowFocus: false,
  });
}

export function useQuiz(id: string) {
  return useQuery({
    queryKey: queryKeys.quizzes.detail(id),
    queryFn: () => getQuiz(id),
    refetchOnWindowFocus: false,
  });
}

export function useQuizAttempts(id: string) {
  return useQuery({
    queryKey: queryKeys.quizzes.attempts(id),
    queryFn: () => listAttempts(id),
    refetchOnWindowFocus: false,
  });
}

export function useCreateQuiz() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: QuizInput) => createQuiz(input),
    onSuccess: (quiz) => {
      // When the response already holds the questions, the detail opens without another request.
      if (Array.isArray(quiz.questions)) {
        queryClient.setQueryData(queryKeys.quizzes.detail(quiz.id), quiz);
      }
      return queryClient.invalidateQueries({
        queryKey: queryKeys.quizzes.all(),
        predicate: isListQuery,
      });
    },
  });
}

export function useDeleteQuiz() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteQuiz(id),
    onSuccess: (_result, id) => {
      queryClient.removeQueries({ queryKey: queryKeys.quizzes.detail(id) });
      queryClient.removeQueries({ queryKey: queryKeys.quizzes.attempts(id) });
      return queryClient.invalidateQueries({
        queryKey: queryKeys.quizzes.all(),
        predicate: isListQuery,
      });
    },
  });
}

/** Refreshes the attempt count in the list and the attempt history of this quiz. */
export function useSubmitAttempt(quizId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (answers: QuizAnswer[]) => submitAttempt(quizId, answers),
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({
          queryKey: queryKeys.quizzes.all(),
          predicate: isListQuery,
        }),
        queryClient.invalidateQueries({
          queryKey: queryKeys.quizzes.attempts(quizId),
        }),
      ]),
  });
}
