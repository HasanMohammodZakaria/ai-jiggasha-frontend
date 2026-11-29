"use client";

import { Send } from "lucide-react";
import {
  useState,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
} from "react";

import { Button } from "../../../components/ui/button";
import { Textarea } from "../../../components/ui/textarea";
import { LIMITS } from "../../../lib/constants";
import { cn } from "../../../lib/utils";
import type { SendErrorInfo } from "../errors";

type ComposerProps = {
  disabled: boolean;
  /** Shown instead of the hint when the composer cannot be used (for example no ready documents). */
  disabledReason?: ReactNode;
  isSending: boolean;
  error: SendErrorInfo | null;
  /** Resolves to true when the message was sent. The draft is kept otherwise. */
  onSend: (text: string) => Promise<boolean>;
};

export function Composer({
  disabled,
  disabledReason,
  isSending,
  error,
  onSend,
}: ComposerProps) {
  const [draft, setDraft] = useState("");

  const trimmed = draft.trim();
  const canSend = !disabled && !isSending && trimmed.length > 0;
  const nearLimit = draft.length >= LIMITS.messageMax - 100;

  async function submit() {
    if (!canSend) return;
    const sent = await onSend(trimmed);
    if (sent) setDraft("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void submit();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault();
      void submit();
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      {disabledReason ? (
        <div className="rounded-lg border border-border bg-surface p-3 text-sm text-muted-foreground">
          {disabledReason}
        </div>
      ) : null}

      <div className="flex items-end gap-2">
        <Textarea
          dir="auto"
          rows={2}
          value={draft}
          disabled={disabled}
          maxLength={LIMITS.messageMax}
          placeholder="Ask a question about your notes"
          aria-label="Your question"
          className="max-h-40 min-h-11 resize-none"
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={handleKeyDown}
        />
        <Button
          type="submit"
          size="icon"
          className="size-11 shrink-0"
          aria-label="Send message"
          disabled={!canSend}
        >
          <Send aria-hidden="true" strokeWidth={1.75} className="size-5" />
        </Button>
      </div>

      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1" aria-live="polite">
          {error ? (
            <p
              role="alert"
              className="flex flex-wrap items-center gap-2 text-sm text-destructive"
            >
              <span>{error.message}</span>
              {error.kind === "retry" ? (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={!canSend}
                  onClick={() => void submit()}
                >
                  Retry
                </Button>
              ) : null}
            </p>
          ) : (
            <p className="text-xs text-muted-foreground">
              Enter to send, Shift+Enter for a new line.
            </p>
          )}
        </div>
        <span
          className={cn(
            "shrink-0 text-xs",
            nearLimit ? "text-warning" : "text-muted-foreground",
          )}
        >
          {draft.length}/{LIMITS.messageMax}
        </span>
      </div>
    </form>
  );
}
