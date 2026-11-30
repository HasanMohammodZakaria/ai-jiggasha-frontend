"use client";

import { MessageSquarePlus, SearchX } from "lucide-react";
import { useEffect, useState } from "react";

import { EmptyState } from "../../../components/shared/empty-state";
import { PanelError } from "../../../components/shared/panel-error";
import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/button";
import { Skeleton } from "../../../components/ui/skeleton";
import { getErrorMessage, normalizeApiError } from "../../../lib/api/errors";
import { RATE_COOLDOWN_MS } from "../../../lib/constants";
import type { ConversationDetail } from "../../../types/conversation";
import { useDashboardUi } from "../../dashboard/dashboard-context";
import { useDashboardParams } from "../../dashboard/use-dashboard-params";
import { useDocuments } from "../../documents/queries";
import { useSubjects } from "../../subjects/queries";
import { getSendErrorInfo, type SendErrorInfo } from "../errors";
import { useConversation, useSendMessage } from "../queries";
import { Composer } from "./composer";
import { MessageList } from "./message-list";
import { NewChatDialog } from "./new-chat-dialog";

function describeScope(
  conversation: ConversationDetail,
  subjectName: string | undefined,
): string {
  switch (conversation.scope) {
    case "ALL":
      return "All my notes";
    case "SUBJECT":
      return subjectName ? `Subject: ${subjectName}` : "One subject";
    case "DOCUMENTS": {
      const count = conversation.documents.length || conversation.documentCount;
      if (count === 0) return "Documents were deleted";
      return `${count} selected ${count === 1 ? "document" : "documents"}`;
    }
  }
}

/** Centre zone of the Chat view. */
export function ChatView() {
  const { chatId } = useDashboardParams();
  const [newOpen, setNewOpen] = useState(false);

  if (!chatId) {
    return (
      <div className="flex min-h-0 flex-1 items-center justify-center px-3">
        <EmptyState
          icon={MessageSquarePlus}
          title="Start a chat"
          description="Pick a chat from the Chats tab, or start a new one to ask questions about your notes."
          action={
            <Button type="button" size="sm" onClick={() => setNewOpen(true)}>
              <MessageSquarePlus
                aria-hidden="true"
                strokeWidth={1.75}
                className="size-4"
              />
              New chat
            </Button>
          }
        />
        <NewChatDialog open={newOpen} onOpenChange={setNewOpen} />
      </div>
    );
  }

  // Keyed by id, so the pending text, error and cooldown reset when another chat opens.
  return <ChatConversation key={chatId} conversationId={chatId} />;
}

function ChatConversation({ conversationId }: { conversationId: string }) {
  const { setParams } = useDashboardParams();
  const { isLg, setLeftOpen } = useDashboardUi();
  const query = useConversation(conversationId);
  const subjects = useSubjects();
  const readyDocuments = useDocuments({ status: "READY", limit: 1 });
  const send = useSendMessage(conversationId);

  const [pendingText, setPendingText] = useState<string | null>(null);
  const [sendError, setSendError] = useState<SendErrorInfo | null>(null);
  const [cooling, setCooling] = useState(false);

  useEffect(() => {
    if (!cooling) return;
    const timer = setTimeout(() => setCooling(false), RATE_COOLDOWN_MS);
    return () => clearTimeout(timer);
  }, [cooling]);

  async function handleSend(text: string): Promise<boolean> {
    setSendError(null);
    setPendingText(text);
    try {
      await send.mutateAsync(text);
      return true;
    } catch (error) {
      const info = getSendErrorInfo(error);
      setSendError(info);
      if (info.kind === "rate") setCooling(true);
      return false;
    } finally {
      setPendingText(null);
    }
  }

  if (query.isPending) {
    return (
      <div
        className="min-h-0 flex-1 space-y-4 px-3 py-4 sm:px-6"
        aria-busy="true"
        aria-label="Loading chat"
      >
        <Skeleton className="mx-auto h-10 w-full max-w-3xl rounded-md" />
        <Skeleton className="mx-auto h-24 w-full max-w-3xl rounded-xl" />
        <Skeleton className="mx-auto h-24 w-full max-w-3xl rounded-xl" />
      </div>
    );
  }

  if (query.isError) {
    const notFound = normalizeApiError(query.error).status === 404;
    return (
      <div className="flex min-h-0 flex-1 items-center justify-center px-3">
        {notFound ? (
          <EmptyState
            icon={SearchX}
            title="Chat not found"
            description="It may have been deleted."
            action={
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setParams({ chat: null })}
              >
                Back to chats
              </Button>
            }
          />
        ) : (
          <div className="w-full max-w-md">
            <PanelError
              message={getErrorMessage(
                query.error,
                "Could not load this chat.",
              )}
              onRetry={() => void query.refetch()}
            />
          </div>
        )}
      </div>
    );
  }

  const conversation = query.data;
  const subjectName = subjects.data?.find(
    (item) => item.id === conversation.subjectId,
  )?.name;

  const noReadyDocuments =
    conversation.scope === "DOCUMENTS"
      ? !conversation.documents.some((item) => item.status === "READY")
      : readyDocuments.data
        ? readyDocuments.data.total === 0
        : false;

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="border-b border-border px-3 py-2 sm:px-6">
        <div className="mx-auto flex w-full max-w-3xl items-center gap-2">
          <h2
            dir="auto"
            className="min-w-0 flex-1 truncate text-sm font-medium"
          >
            {conversation.title}
          </h2>
          <Badge
            variant="outline"
            className="max-w-[55%] shrink-0 text-muted-foreground"
          >
            <span dir="auto" className="truncate">
              {describeScope(conversation, subjectName)}
            </span>
          </Badge>
        </div>
      </div>

      <MessageList messages={conversation.messages} pendingText={pendingText} />

      <div className="border-t border-border px-3 py-3 sm:px-6">
        <div className="mx-auto w-full max-w-3xl">
          <Composer
            disabled={noReadyDocuments || cooling}
            isSending={pendingText !== null}
            error={sendError}
            onSend={handleSend}
            disabledReason={
              noReadyDocuments ? (
                <span className="flex flex-wrap items-center gap-2">
                  <span>
                    This chat has no ready documents yet. Upload one, or wait
                    until processing finishes.
                  </span>
                  {!isLg ? (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setLeftOpen(true)}
                    >
                      Open library
                    </Button>
                  ) : null}
                </span>
              ) : undefined
            }
          />
        </div>
      </div>
    </div>
  );
}
