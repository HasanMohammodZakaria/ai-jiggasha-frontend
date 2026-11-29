"use client";

import dynamic from "next/dynamic";

import { cn } from "../../lib/utils";
import { Skeleton } from "../ui/skeleton";
import type { MarkdownContentProps } from "../../components/shared/markdown-render";

function MarkdownFallback({ className }: { className?: string }) {
  return (
    <div
      className={cn("space-y-2", className)}
      aria-busy="true"
      aria-label="Loading content"
    >
      <Skeleton className="h-4 w-full rounded-md" />
      <Skeleton className="h-4 w-4/5 rounded-md" />
    </div>
  );
}

/** react-markdown and remark-gfm are loaded on demand (architecture document, section 12). */
const MarkdownRenderer = dynamic(
  () =>
    import("../../components/shared/markdown-render").then(
      (module) => module.MarkdownRenderer,
    ),
  { loading: () => <MarkdownFallback /> },
);

export function MarkdownContent(props: MarkdownContentProps) {
  return <MarkdownRenderer {...props} />;
}
