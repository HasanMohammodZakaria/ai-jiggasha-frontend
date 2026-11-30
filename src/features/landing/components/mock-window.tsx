import type { ReactNode } from "react";

import { cn } from "../../../lib/utils";

type MockWindowProps = {
  title: string;
  children: ReactNode;
  className?: string;
};

/** A static app window used to show examples. It is an illustration, so it is one image for screen readers. */
export function MockWindow({ title, children, className }: MockWindowProps) {
  return (
    <div
      role="img"
      aria-label={`Example: ${title}`}
      className={cn(
        "min-w-0 overflow-hidden rounded-2xl border border-border bg-canvas text-left",
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-border bg-sidebar px-3 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-border-strong" />
          <span className="size-2.5 rounded-full bg-border-strong" />
          <span className="size-2.5 rounded-full bg-border-strong" />
        </span>
        <span className="mx-auto truncate text-xs text-muted-foreground">
          {title}
        </span>
        <span className="w-10 shrink-0" aria-hidden="true" />
      </div>
      {children}
    </div>
  );
}
