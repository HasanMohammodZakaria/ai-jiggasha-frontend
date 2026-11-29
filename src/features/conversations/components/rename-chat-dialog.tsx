"use client";

import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "../../../components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../../../components/ui/dialog";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { getErrorMessage } from "../../../lib/api/errors";
import { LIMITS } from "../../../lib/constants";
import type { ConversationSummary } from "../../../types/conversation";
import { useRenameConversation } from "../queries";

type RenameChatDialogProps = {
  /** The chat to rename, or null when the dialog is closed. */
  conversation: ConversationSummary | null;
  onOpenChange: (open: boolean) => void;
};

export function RenameChatDialog({
  conversation,
  onOpenChange,
}: RenameChatDialogProps) {
  return (
    <Dialog open={conversation !== null} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Rename chat</DialogTitle>
          <DialogDescription>
            Give this chat a name you will recognise.
          </DialogDescription>
        </DialogHeader>
        {conversation ? (
          <RenameForm
            key={conversation.id}
            conversation={conversation}
            onDone={() => onOpenChange(false)}
          />
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

function RenameForm({
  conversation,
  onDone,
}: {
  conversation: ConversationSummary;
  onDone: () => void;
}) {
  const rename = useRenameConversation();
  const [title, setTitle] = useState(conversation.title);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmed = title.trim();
    if (trimmed.length === 0) {
      setError("Enter a title.");
      return;
    }
    if (trimmed.length > LIMITS.conversationTitle.max) {
      setError(
        `The title can have at most ${LIMITS.conversationTitle.max} characters.`,
      );
      return;
    }
    if (trimmed === conversation.title) {
      onDone();
      return;
    }

    setError(null);
    rename.mutate(
      { id: conversation.id, title: trimmed },
      {
        onSuccess: () => {
          toast.success("Chat renamed");
          onDone();
        },
        onError: (mutationError) =>
          setError(
            getErrorMessage(mutationError, "Could not rename the chat."),
          ),
      },
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-4">
      <div className="grid gap-1.5">
        <Label htmlFor="rename-chat-title">Title</Label>
        <Input
          id="rename-chat-title"
          autoComplete="off"
          maxLength={LIMITS.conversationTitle.max}
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
      </div>

      {error ? (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      ) : null}

      <DialogFooter>
        <Button
          type="button"
          variant="outline"
          disabled={rename.isPending}
          onClick={onDone}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={rename.isPending}>
          {rename.isPending ? "Saving…" : "Save"}
        </Button>
      </DialogFooter>
    </form>
  );
}
