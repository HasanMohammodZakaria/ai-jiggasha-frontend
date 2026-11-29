"use client";

import { ChevronLeft, ChevronRight, RotateCcw, Shuffle } from "lucide-react";
import { useState, type KeyboardEvent } from "react";

import { EmptyState } from "../../../../components/shared/empty-state";
import { Button } from "../../../../components/ui/button";
import { Progress } from "../../../../components/ui/progress";
import { cn } from "../../../../lib/utils";
import type { Flashcard } from "../../../../types/study";

function shuffledOrder(length: number): number[] {
  const order = Array.from({ length }, (_, index) => index);
  for (let i = order.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

/** One card at a time. Loaded on demand (architecture document, section 12). */
export function FlashcardStudy({ cards }: { cards: Flashcard[] }) {
  const [order, setOrder] = useState<number[]>(() =>
    cards.map((_, index) => index),
  );
  const [position, setPosition] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [shuffled, setShuffled] = useState(false);

  if (cards.length === 0) {
    return <EmptyState icon={RotateCcw} title="This set has no cards" />;
  }

  const card = cards[order[position]];
  const total = cards.length;

  function go(delta: number) {
    const next = position + delta;
    if (next < 0 || next >= total) return;
    setPosition(next);
    setFlipped(false);
  }

  function toggleShuffle() {
    setOrder(shuffled ? cards.map((_, index) => index) : shuffledOrder(total));
    setShuffled(!shuffled);
    setPosition(0);
    setFlipped(false);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(-1);
    }
  }

  return (
    <div className="space-y-4" onKeyDown={handleKeyDown}>
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {position + 1} of {total}
        </p>
        <Button
          type="button"
          variant={shuffled ? "secondary" : "outline"}
          size="sm"
          className="h-11 lg:h-8"
          aria-pressed={shuffled}
          onClick={toggleShuffle}
        >
          <Shuffle aria-hidden="true" strokeWidth={1.75} className="size-4" />
          Shuffle
        </Button>
      </div>

      <Progress
        value={((position + 1) / total) * 100}
        aria-label="Progress through the set"
      />

      <button
        type="button"
        onClick={() => setFlipped((value) => !value)}
        aria-label={
          flipped
            ? "Showing the answer. Flip to the question."
            : "Showing the question. Flip to the answer."
        }
        className={cn(
          "flex min-h-64 w-full flex-col items-center justify-center gap-3 rounded-xl border p-5 text-center transition-colors sm:min-h-72 sm:p-8",
          flipped
            ? "border-primary bg-accent-soft"
            : "border-border bg-surface hover:bg-surface-hover",
        )}
      >
        <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          {flipped ? "Answer" : "Question"}
        </span>
        <span
          dir="auto"
          className="study-text max-w-full text-lg wrap-break-word whitespace-pre-wrap sm:text-xl"
        >
          {flipped ? card.back : card.front}
        </span>
        <span className="text-xs text-muted-foreground">
          Tap or press Space to flip
        </span>
      </button>

      <div className="flex items-center justify-between gap-2">
        <Button
          type="button"
          variant="outline"
          className="h-11 flex-1 sm:flex-none"
          disabled={position === 0}
          onClick={() => go(-1)}
        >
          <ChevronLeft
            aria-hidden="true"
            strokeWidth={1.75}
            className="size-4"
          />
          Previous
        </Button>
        <Button
          type="button"
          className="h-11 flex-1 sm:flex-none"
          disabled={position === total - 1}
          onClick={() => go(1)}
        >
          Next
          <ChevronRight
            aria-hidden="true"
            strokeWidth={1.75}
            className="size-4"
          />
        </Button>
      </div>
    </div>
  );
}
