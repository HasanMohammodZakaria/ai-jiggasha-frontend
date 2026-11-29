import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { queryKeys } from "../../../lib/api/query-keys";
import type {
  FlashcardExportFormat,
  FlashcardSetInput,
} from "../../../types/study";
import { exportFlashcardSet } from "../../exports/api";
import {
  createFlashcardSet,
  deleteFlashcardSet,
  getFlashcardSet,
  listFlashcardSets,
} from "./api";

/** Matches every cached list, but not the detail entries. */
const isListQuery = (query: { queryKey: readonly unknown[] }) =>
  query.queryKey[1] !== "detail";

export function useFlashcardSets(documentId: string | null) {
  return useQuery({
    queryKey: queryKeys.flashcardSets.list({
      documentId: documentId ?? undefined,
    }),
    queryFn: () => listFlashcardSets(documentId),
    refetchOnWindowFocus: false,
  });
}

export function useFlashcardSet(id: string) {
  return useQuery({
    queryKey: queryKeys.flashcardSets.detail(id),
    queryFn: () => getFlashcardSet(id),
    refetchOnWindowFocus: false,
  });
}

export function useCreateFlashcardSet() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: FlashcardSetInput) => createFlashcardSet(input),
    onSuccess: (set) => {
      // When the response already holds the cards, the detail opens without another request.
      if (Array.isArray(set.cards)) {
        queryClient.setQueryData(queryKeys.flashcardSets.detail(set.id), set);
      }
      return queryClient.invalidateQueries({
        queryKey: queryKeys.flashcardSets.all(),
        predicate: isListQuery,
      });
    },
  });
}

export function useDeleteFlashcardSet() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteFlashcardSet(id),
    onSuccess: (_result, id) => {
      queryClient.removeQueries({
        queryKey: queryKeys.flashcardSets.detail(id),
      });
      return queryClient.invalidateQueries({
        queryKey: queryKeys.flashcardSets.all(),
        predicate: isListQuery,
      });
    },
  });
}

export function useExportFlashcardSet() {
  return useMutation({
    mutationFn: ({
      id,
      format,
    }: {
      id: string;
      format: FlashcardExportFormat;
    }) => exportFlashcardSet(id, format),
  });
}
