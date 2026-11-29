import type { DocumentStatus } from "./document";

export type ConversationScope = "ALL" | "SUBJECT" | "DOCUMENTS";
export type MessageRole = "USER" | "ASSISTANT";

export type Source = {
  id: string;
  /** Null when the document was deleted after the answer was written. */
  documentId: string | null;
  documentTitle: string;
  pageStart: number | null;
  pageEnd: number | null;
  sectionLabel: string | null;
  excerpt: string;
  /** 0 to 1. */
  score: number;
};

export type Message = {
  id: string;
  role: MessageRole;
  /** Markdown for assistant messages. Citations appear as [1], [2]. */
  content: string;
  provider: string | null;
  model: string | null;
  createdAt: string;
  sources: Source[];
  /** Client-only. Set from the send response, the API does not store it. */
  usedFallback?: boolean;
};

export type ConversationSummary = {
  id: string;
  title: string;
  subjectId: string | null;
  scope: ConversationScope;
  documentCount: number;
  messageCount: number;
  createdAt: string;
  updatedAt: string;
};

export type ConversationDocument = {
  id: string;
  title: string;
  status: DocumentStatus;
};

export type ConversationDetail = ConversationSummary & {
  documents: ConversationDocument[];
  messages: Message[];
};

export type ConversationInput = {
  title?: string;
  subjectId?: string;
  documentIds?: string[];
};

export type ConversationListResponse = {
  conversations: ConversationSummary[];
  total: number;
  page: number;
  limit: number;
};

export type ConversationDetailResponse = { conversation: ConversationDetail };
export type ConversationCreateResponse = { conversation: ConversationSummary };

export type SendMessageResponse = {
  userMessage: Message;
  assistantMessage: Message;
  usedFallback: boolean;
};
