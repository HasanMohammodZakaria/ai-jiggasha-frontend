import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { queryKeys } from "../../../lib/api/query-keys";
import type { SummaryInput } from "../../../types/study";
import { exportSummary } from "../../exports/api";
import { createSummary, deleteSummary, getSummary, listSummaries } from "./api";

/** Matches every cached summary list, but not the detail entries. */
const isListQuery = (query: { queryKey: readonly unknown[] }) =>
  query.queryKey[1] !== "detail";

export function useSummaries(documentId: string | null) {
  return useQuery({
    queryKey: queryKeys.summaries.list({ documentId: documentId ?? undefined }),
    queryFn: () => listSummaries(documentId),
    refetchOnWindowFocus: false,
  });
}

export function useSummary(id: string) {
  return useQuery({
    queryKey: queryKeys.summaries.detail(id),
    queryFn: () => getSummary(id),
    refetchOnWindowFocus: false,
  });
}

export function useCreateSummary() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: SummaryInput) => createSummary(input),
    onSuccess: (summary) => {
      // The response is the full summary, so the detail view can open without another request.
      if (typeof summary.content === "string") {
        queryClient.setQueryData(
          queryKeys.summaries.detail(summary.id),
          summary,
        );
      }
      return queryClient.invalidateQueries({
        queryKey: queryKeys.summaries.all(),
        predicate: isListQuery,
      });
    },
  });
}

export function useDeleteSummary() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteSummary(id),
    onSuccess: (_result, id) => {
      queryClient.removeQueries({ queryKey: queryKeys.summaries.detail(id) });
      return queryClient.invalidateQueries({
        queryKey: queryKeys.summaries.all(),
        predicate: isListQuery,
      });
    },
  });
}

export function useExportSummary() {
  return useMutation({ mutationFn: (id: string) => exportSummary(id) });
}
