import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { queryKeys } from "../../lib/api/query-keys";
import {
  DOCUMENT_PAGE_SIZE,
  DOCUMENT_POLL_FAST_MS,
  DOCUMENT_POLL_SLOW_AFTER_MS,
  DOCUMENT_POLL_SLOW_MS,
} from "../../lib/constants";
import type {
  DocumentFilters,
  DocumentUpdateInput,
  DocumentUploadInput,
  StudyDocument,
} from "../../types/document";
import {
  deleteDocument,
  getDocumentDownloadLink,
  listDocuments,
  updateDocument,
  uploadDocument,
} from "./api";

/** Same shape for the same filters, so equal lists share one cache entry. */
function normalizeFilters(filters: DocumentFilters): DocumentFilters {
  return {
    subjectId: filters.subjectId ?? undefined,
    status: filters.status ?? undefined,
    page: filters.page ?? 1,
    limit: filters.limit ?? DOCUMENT_PAGE_SIZE,
  };
}

/**
 * Every 3 seconds while something is processing, every 8 seconds once the oldest
 * processing document is more than a minute old, and not at all otherwise.
 * TanStack Query already pauses interval refetching in a hidden tab.
 */
function getPollInterval(
  documents: StudyDocument[] | undefined,
): number | false {
  const processing =
    documents?.filter((item) => item.status === "PROCESSING") ?? [];
  if (processing.length === 0) {
    return false;
  }
  const oldest = Math.min(
    ...processing.map((item) => new Date(item.createdAt).getTime()),
  );
  return Date.now() - oldest > DOCUMENT_POLL_SLOW_AFTER_MS
    ? DOCUMENT_POLL_SLOW_MS
    : DOCUMENT_POLL_FAST_MS;
}

export function useDocuments(filters: DocumentFilters) {
  const normalized = normalizeFilters(filters);

  return useQuery({
    queryKey: queryKeys.documents.list(normalized),
    queryFn: () => listDocuments(normalized),
    placeholderData: keepPreviousData,
    refetchOnWindowFocus: true,
    refetchInterval: (query) => getPollInterval(query.state.data?.documents),
  });
}

type UploadVariables = {
  input: DocumentUploadInput;
  onProgress?: (percent: number) => void;
};

export function useUploadDocument() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ input, onProgress }: UploadVariables) =>
      uploadDocument(input, onProgress),
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.documents.all() }),
        queryClient.invalidateQueries({ queryKey: queryKeys.subjects.all() }),
      ]),
  });
}

export function useUpdateDocument() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: DocumentUpdateInput }) =>
      updateDocument(id, input),
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.documents.all() }),
        queryClient.invalidateQueries({ queryKey: queryKeys.subjects.all() }),
      ]),
  });
}

/** Conversation details change too: their sources lose the link to the deleted document. */
export function useDeleteDocument() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteDocument(id),
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.documents.all() }),
        queryClient.invalidateQueries({ queryKey: queryKeys.subjects.all() }),
        queryClient.invalidateQueries({
          queryKey: queryKeys.conversations.all(),
        }),
      ]),
  });
}

export function useDocumentDownloadLink() {
  return useMutation({
    mutationFn: (id: string) => getDocumentDownloadLink(id),
  });
}
