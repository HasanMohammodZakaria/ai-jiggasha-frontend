"use client";

import {
  EllipsisVertical,
  MessageSquare,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { ConfirmDialog } from "../../../components/shared/confirm-dialog";
import { EmptyState } from "../../../components/shared/empty-state";
import { PanelError } from "../../../components/shared/panel-error";
import { Button } from "../../../components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../../../components/ui/dropdown-menu";
import { Skeleton } from "../../../components/ui/skeleton";
import { getErrorMessage } from "../../../lib/api/errors";
import { cn } from "../../../lib/utils";
import type { ConversationSummary } from "../../../types/conversation";
import { useDashboardUi } from "../../dashboard/dashboard-context";
import { useDashboardParams } from "../../dashboard/use-dashboard-params";
import { useConversations, useDeleteConversation } from "../queries";
import { NewChatDialog } from "./new-chat-dialog";
import { RenameChatDialog } from "./rename-chat-dialog";

const ROW_BASE =
  "flex min-h-11 min-w-0 flex-1 items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm lg:min-h-9";

function buildMeta(item: ConversationSummary): string {
  return `${item.messageCount} ${item.messageCount === 1 ? "message" : "messages"}`;
}

/** Chats tab of the left panel: history ordered by recent activity. */
export function ChatList() {
  const { chatId, setParams } = useDashboardParams();
  const { isLg, setLeftOpen } = useDashboardUi();
  const chats = useConversations();
  const deleteChat = useDeleteConversation();

  const [newOpen, setNewOpen] = useState(false);
  const [renaming, setRenaming] = useState<ConversationSummary | null>(null);
  const [deleting, setDeleting] = useState<ConversationSummary | null>(null);

  function openChat(id: string) {
    setParams({ chat: id, view: null, item: null });
    if (!isLg) setLeftOpen(false);
  }

  function confirmDelete() {
    if (!deleting) return;
    const target = deleting;
    deleteChat.mutate(target.id, {
      onSuccess: () => {
        toast.success("Chat deleted");
        if (chatId === target.id) setParams({ chat: null });
        setDeleting(null);
      },
      onError: (error) =>
        toast.error(
          getErrorMessage(
            error,
            "Could not delete the chat. Please try again.",
          ),
        ),
    });
  }

  return (
    <section aria-labelledby="chats-heading" className="space-y-3 p-3">
      <div className="flex items-center justify-between gap-2">
        <h3 id="chats-heading" className="text-sm font-medium">
          Chats
        </h3>
        <Button
          type="button"
          size="sm"
          className="h-11 lg:h-8"
          onClick={() => setNewOpen(true)}
        >
          <Plus aria-hidden="true" strokeWidth={1.75} className="size-4" />
          New chat
        </Button>
      </div>

      {chats.isPending ? (
        <div
          className="space-y-1.5"
          aria-busy="true"
          aria-label="Loading chats"
        >
          <Skeleton className="h-11 w-full rounded-md" />
          <Skeleton className="h-11 w-full rounded-md" />
          <Skeleton className="h-11 w-full rounded-md" />
        </div>
      ) : chats.isError ? (
        <PanelError
          message={getErrorMessage(chats.error, "Could not load your chats.")}
          onRetry={() => void chats.refetch()}
        />
      ) : chats.data.conversations.length === 0 ? (
        <EmptyState
          icon={MessageSquare}
          title="No chats yet"
          description="Start a chat to ask questions about your notes."
          action={
            <Button type="button" size="sm" onClick={() => setNewOpen(true)}>
              <Plus aria-hidden="true" strokeWidth={1.75} className="size-4" />
              New chat
            </Button>
          }
        />
      ) : (
        <ul className="space-y-0.5">
          {chats.data.conversations.map((item) => {
            const active = item.id === chatId;
            return (
              <li key={item.id} className="flex items-center gap-0.5">
                <button
                  type="button"
                  aria-current={active ? "true" : undefined}
                  onClick={() => openChat(item.id)}
                  className={cn(
                    ROW_BASE,
                    active ? "bg-accent-soft" : "hover:bg-surface-hover",
                  )}
                >
                  <MessageSquare
                    aria-hidden="true"
                    strokeWidth={1.75}
                    className="size-4 shrink-0"
                  />
                  <span className="min-w-0 flex-1">
                    <span
                      dir="auto"
                      className={cn("block truncate", active && "font-medium")}
                    >
                      {item.title}
                    </span>
                    <span className="block text-xs text-muted-foreground">
                      {buildMeta(item)}
                    </span>
                  </span>
                </button>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="size-11 shrink-0 lg:size-8"
                      aria-label={`Actions for ${item.title}`}
                    >
                      <EllipsisVertical
                        aria-hidden="true"
                        strokeWidth={1.75}
                        className="size-4"
                      />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onSelect={() => setRenaming(item)}>
                      <Pencil
                        aria-hidden="true"
                        strokeWidth={1.75}
                        className="size-4"
                      />
                      Rename
                    </DropdownMenuItem>
                    <DropdownMenuItem onSelect={() => setDeleting(item)}>
                      <Trash2
                        aria-hidden="true"
                        strokeWidth={1.75}
                        className="size-4"
                      />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </li>
            );
          })}
        </ul>
      )}

      <NewChatDialog open={newOpen} onOpenChange={setNewOpen} />

      <RenameChatDialog
        conversation={renaming}
        onOpenChange={(open) => {
          if (!open) setRenaming(null);
        }}
      />

      <ConfirmDialog
        open={deleting !== null}
        onOpenChange={(open) => {
          if (!open) setDeleting(null);
        }}
        title={deleting ? `Delete "${deleting.title}"?` : "Delete chat?"}
        description="The messages of this chat are removed. Your documents are not affected."
        confirmLabel="Delete chat"
        pendingLabel="Deleting…"
        destructive
        isPending={deleteChat.isPending}
        onConfirm={confirmDelete}
      />
    </section>
  );
}
