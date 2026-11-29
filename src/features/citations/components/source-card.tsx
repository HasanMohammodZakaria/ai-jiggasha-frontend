"use client";

import { ExternalLink, FileX } from "lucide-react";
import { useEffect, useRef } from "react";
import { toast } from "sonner";

import { Button } from "../../../components/ui/button";
import { getErrorMessage } from "../../../lib/api/errors";
import { openInNewTab } from "../../../lib/browser";
import { cn } from "../../../lib/utils";
import type { Source } from "../../../types/conversation";
import { useDocumentDownloadLink } from "../../documents/queries";
import { formatMatchPercent, formatSourceLocation } from "../format";

type SourceCardProps = {
  source: Source;
  /** Citation number, matches the [n] marker in the answer. */
  index: number;
  active: boolean;
  onSelect: () => void;
};

export function SourceCard({
  source,
  index,
  active,
  onSelect,
}: SourceCardProps) {
  const ref = useRef<HTMLLIElement>(null);
  const downloadLink = useDocumentDownloadLink();
  const location = formatSourceLocation(source);
  const isDeleted = source.documentId === null;

  useEffect(() => {
    if (active) {
      ref.current?.scrollIntoView({ block: "nearest" });
    }
  }, [active]);

  function handleOpenFile() {
    if (source.documentId === null) return;
    downloadLink.mutate(source.documentId, {
      onSuccess: (result) => openInNewTab(result.url),
      onError: (error) =>
        toast.error(
          getErrorMessage(error, "Could not open the file. Please try again."),
        ),
    });
  }

  return (
    <li
      ref={ref}
      aria-current={active ? "true" : undefined}
      className={cn(
        "rounded-lg border p-3",
        active ? "border-primary bg-accent-soft" : "border-border bg-surface",
      )}
    >
      <button
        type="button"
        onClick={onSelect}
        className="flex w-full min-w-0 items-start gap-2 rounded-md text-left"
      >
        <span className="mt-0.5 inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full border border-border-strong bg-surface px-1.5 text-xs font-medium text-primary">
          {index}
        </span>
        <span className="min-w-0 flex-1">
          <span dir="auto" className="block truncate text-sm font-medium">
            {source.documentTitle}
          </span>
          <span dir="auto" className="block text-xs text-muted-foreground">
            {location ?? "Location not available"}
          </span>
        </span>
      </button>

      <blockquote
        dir="auto"
        className="study-text mt-2 rounded-md border border-border bg-field px-3 py-2 text-sm wrap-break-word"
      >
        {source.excerpt}
      </blockquote>

      <div className="mt-2 flex items-center justify-between gap-2">
        <span className="text-xs text-muted-foreground">
          Match {formatMatchPercent(source.score)}%
        </span>
        {isDeleted ? (
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
            <FileX aria-hidden="true" strokeWidth={1.75} className="size-4" />
            This document was deleted
          </span>
        ) : (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-11 lg:h-8"
            disabled={downloadLink.isPending}
            onClick={handleOpenFile}
          >
            <ExternalLink
              aria-hidden="true"
              strokeWidth={1.75}
              className="size-4"
            />
            Open file
          </Button>
        )}
      </div>
    </li>
  );
}
