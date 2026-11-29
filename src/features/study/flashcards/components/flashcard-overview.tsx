import type { Flashcard } from "../../../../types/study";

/** Every card of the set in one list. */
export function FlashcardOverview({ cards }: { cards: Flashcard[] }) {
  return (
    <ol className="space-y-2">
      {cards.map((card, index) => (
        <li
          key={card.id}
          className="rounded-lg border border-border bg-surface p-3"
        >
          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full border border-border-strong px-1.5 text-xs font-medium text-primary">
              {index + 1}
            </span>
            <div className="min-w-0 flex-1 space-y-2">
              <p
                dir="auto"
                className="study-text text-sm font-medium wrap-break-word whitespace-pre-wrap"
              >
                {card.front}
              </p>
              <p
                dir="auto"
                className="study-text border-t border-border pt-2 text-sm rap-break-word whitespace-pre-wrap text-muted-foreground"
              >
                {card.back}
              </p>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
