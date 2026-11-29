import {
  apiClient,
  apiGet,
  apiPatch,
  apiPost,
  LONG_REQUEST,
} from "../../lib/api/client";
import type {
  ConversationCreateResponse,
  ConversationDetail,
  ConversationDetailResponse,
  ConversationInput,
  ConversationListResponse,
  ConversationSummary,
  SendMessageResponse,
} from "../../types/conversation";

export function listConversations(params: {
  page?: number;
  limit?: number;
}): Promise<ConversationListResponse> {
  return apiGet<ConversationListResponse>("/conversations", { params });
}

export async function getConversation(id: string): Promise<ConversationDetail> {
  const result = await apiGet<ConversationDetailResponse>(
    `/conversations/${id}`,
  );
  return result.conversation;
}

export async function createConversation(
  input: ConversationInput,
): Promise<ConversationSummary> {
  const result = await apiPost<ConversationCreateResponse>(
    "/conversations",
    input,
  );
  return result.conversation;
}

export async function renameConversation(
  id: string,
  title: string,
): Promise<void> {
  await apiPatch<unknown>(`/conversations/${id}`, { title });
}

export async function deleteConversation(id: string): Promise<void> {
  await apiClient.delete(`/conversations/${id}`);
}

/** The answer can take 5 to 30 seconds, so this uses the long timeout. */
export function sendMessage(
  id: string,
  content: string,
): Promise<SendMessageResponse> {
  return apiPost<SendMessageResponse>(
    `/conversations/${id}/messages`,
    { content },
    LONG_REQUEST,
  );
}
