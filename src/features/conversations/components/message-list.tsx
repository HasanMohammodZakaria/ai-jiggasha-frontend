"use client";

import { ArrowDown, LoaderCircle, MessageSquare } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { EmptyState } from "../../../components/shared/empty-state";
import { Button } from "../../../components/ui/button";
import type { Message } from "../../../types/conversation";
import { MessageItem, UserBubble } from "./message-item";

type MessageListProps = {
  messages: Message[];
  /** Text of the question that is waiting for its answer, if any. */
  pendingText: string | null;
};

/** Scrolls to the newest message unless the student scrolled up, then offers "Jump to latest". */
export function MessageList({ messages, pendingText }: MessageListProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const atBottomRef = useRef(true);
  const [showJump, setShowJump] = useState(false);

  function scrollToBottom(smooth: boolean) {
    const element = containerRef.current;
    if (!element) return;
    element.scrollTo({
      top: element.scrollHeight,
      behavior: smooth ? "smooth" : "auto",
    });
  }

  function handleScroll() {
    const element = containerRef.current;
    if (!element) return;
    const distance =
      element.scrollHeight - element.scrollTop - element.clientHeight;
    const atBottom = distance < 80;
    atBottomRef.current = atBottom;
    setShowJump(!atBottom);
  }

  useEffect(() => {
    if (atBottomRef.current) {
      scrollToBottom(false);
    }
  }, [messages.length, pendingText]);

  const isEmpty = messages.length === 0 && pendingText === null;

  return (
    <div className="relative min-h-0 flex-1">
      <div
        ref={containerRef}
        onScroll={handleScroll}
        role="log"
        aria-label="Conversation"
        className="h-full overflow-y-auto px-3 sm:px-6"
      >
        <div className="mx-auto w-full max-w-3xl space-y-5 py-4">
          {isEmpty ? (
            <EmptyState
              icon={MessageSquare}
              title="Ask your first question"
              description="Answers come only from your notes, with the pages they were found on."
            />
          ) : null}

          {messages.map((message) => (
            <MessageItem key={message.id} message={message} />
          ))}

          {pendingText !== null ? (
            <>
              <UserBubble text={pendingText} />
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <LoaderCircle
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="size-4 animate-spin"
                />
                Looking through your notes…
              </div>
            </>
          ) : null}
        </div>
      </div>

      {showJump ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="absolute bottom-3 left-1/2 h-11 -translate-x-1/2 bg-surface lg:h-8"
          onClick={() => scrollToBottom(true)}
        >
          <ArrowDown aria-hidden="true" strokeWidth={1.75} className="size-4" />
          Jump to latest
        </Button>
      ) : null}
    </div>
  );
}
