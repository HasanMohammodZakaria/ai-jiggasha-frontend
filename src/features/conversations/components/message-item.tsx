"use client";

import { Copy, SearchX } from "lucide-react";
import { toast } from "sonner";

import { MarkdownContent } from "../../../components/shared/markdown-content";
import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/button";
import type { Message } from "../../../types/conversation";
import { formatSourceLocation } from "../../citations/format";
import { useDashboardUi } from "../../dashboard/dashboard-context";

export function UserBubble({ text }: { text: string }) {
  return (
    <div className="flex justify-end">
      <div
        dir="auto"
        className="study-text max-w-[85%] rounded-xl border border-border bg-accent-soft px-3.5 py-2 text-[0.9375rem] wrap-break-word whitespace-pre-wrap"
      >
        {text}
      </div>
    </div>
  );
}

function AssistantMessage({ message }: { message: Message }) {
  const { openSource } = useDashboardUi();

  // No AI call was made and nothing matched: a normal state, not an error.
  const notFound = message.provider === null && message.sources.length === 0;

  function handleCitationClick(index: number) {
    const source = message.sources[index - 1];
    if (source) openSource(message.id, source.id);
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(message.content);
      toast.success("Answer copied");
    } catch {
      toast.error("Could not copy the answer.");
    }
  }

  if (notFound) {
    return (
      <div className="rounded-xl border border-border bg-surface p-4">
        <div className="flex items-start gap-3">
          <SearchX
            aria-hidden="true"
            strokeWidth={1.75}
            className="mt-0.5 size-5 shrink-0 text-muted-foreground"
          />
          <div className="space-y-1">
            <p className="text-sm font-medium">
              I couldn&apos;t find the answer in your notes.
            </p>
            <ul className="list-disc space-y-0.5 pl-4 text-sm text-muted-foreground">
              <li>Try rephrasing the question.</li>
              <li>Check that this chat searches the right documents.</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <MarkdownContent
        content={message.content}
        sourceCount={message.sources.length}
        onCitationClick={handleCitationClick}
      />

      <div className="flex flex-wrap items-center gap-1.5">
        {message.sources.length > 0 ? (
          <>
            <span className="text-xs text-muted-foreground">Sources</span>
            {message.sources.map((source, position) => (
              <button
                key={source.id}
                type="button"
                onClick={() => openSource(message.id, source.id)}
                className="inline-flex min-h-8 max-w-full items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-1 text-xs hover:bg-surface-hover"
              >
                <span className="font-medium text-primary">{position + 1}</span>
                <span dir="auto" className="min-w-0 truncate">
                  {source.documentTitle}
                </span>
                <span className="shrink-0 text-muted-foreground">
                  {formatSourceLocation(source) ?? "No location"}
                </span>
              </button>
            ))}
          </>
        ) : null}

        {message.usedFallback ? (
          <Badge variant="outline" className="text-muted-foreground">
            Answered by a backup model
          </Badge>
        ) : null}

        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="ml-auto size-8"
          aria-label="Copy answer"
          onClick={() => void handleCopy()}
        >
          <Copy aria-hidden="true" strokeWidth={1.75} className="size-4" />
        </Button>
      </div>
    </div>
  );
}

export function MessageItem({ message }: { message: Message }) {
  if (message.role === "USER") {
    return <UserBubble text={message.content} />;
  }
  return <AssistantMessage message={message} />;
}
