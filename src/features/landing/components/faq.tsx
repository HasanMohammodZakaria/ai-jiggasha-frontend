import { ChevronDown } from "lucide-react";

import type { FaqItem } from "../content";

/** Native details elements: keyboard accessible with no script. */
export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="mx-auto w-full max-w-3xl space-y-2">
      {items.map((item) => (
        <details
          key={item.question}
          className="group rounded-lg border border-border bg-surface"
        >
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-medium [&::-webkit-details-marker]:hidden">
            {item.question}
            <ChevronDown
              aria-hidden="true"
              strokeWidth={1.75}
              className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
            />
          </summary>
          <p className="study-text px-4 pb-4 text-sm text-muted-foreground">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
