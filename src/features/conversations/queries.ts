import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { queryKeys } from "../../lib/api/query-keys";
import { CHAT_PAGE_SIZE } from "../../lib/constants";
import type {
  ConversationDetail,
  ConversationInput,
} from "../../types/conversation";
import {
  createConversation,
  deleteConversation,
  getConversation,
  listConversations,
  renameConversation,
  sendMessage,
} from "./api";

/** Matches every cached conversation list, but not the detail entries. */
const isListQuery = (query: { queryKey: readonly unknown[] }) =>
  query.queryKey[1] !== "detail";

export function useConversations() {
  const params = { page: 1, limit: CHAT_PAGE_SIZE };
  return useQuery({
    queryKey: queryKeys.conversations.list(params),
    queryFn: () => listConversations(params),
  });
}

export function useConversation(id: string | null) {
  return useQuery({
    queryKey: queryKeys.conversations.detail(id ?? ""),
    queryFn: () => getConversation(id as string),
    enabled: id !== null,
    refetchOnWindowFocus: false,
  });
}

export function useCreateConversation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: ConversationInput) => createConversation(input),
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: queryKeys.conversations.all(),
        predicate: isListQuery,
      }),
  });
}

export function useRenameConversation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, title }: { id: string; title: string }) =>
      renameConversation(id, title),
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: queryKeys.conversations.all(),
      }),
  });
}

export function useDeleteConversation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteConversation(id),
    onSuccess: (_result, id) => {
      queryClient.removeQueries({
        queryKey: queryKeys.conversations.detail(id),
      });
      return queryClient.invalidateQueries({
        queryKey: queryKeys.conversations.all(),
        predicate: isListQuery,
      });
    },
  });
}

/**
 * Appends both returned messages to the open conversation's cache, then refreshes the
 * list only (the first message sets the title and updatedAt). The detail is not
 * refetched, so the client-only `usedFallback` flag survives.
 */
export function useSendMessage(conversationId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (content: string) => sendMessage(conversationId, content),
    onSuccess: (result) => {
      queryClient.setQueryData<ConversationDetail>(
        queryKeys.conversations.detail(conversationId),
        (old) =>
          old
            ? {
                ...old,
                messageCount: old.messageCount + 2,
                messages: [
                  ...old.messages,
                  result.userMessage,
                  {
                    ...result.assistantMessage,
                    usedFallback: result.usedFallback,
                  },
                ],
              }
            : old,
      );
      void queryClient.invalidateQueries({
        queryKey: queryKeys.conversations.all(),
        predicate: isListQuery,
      });
    },
  });
}
