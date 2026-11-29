"use client";

import { BookMarked, ChevronRight, Plus, X } from "lucide-react";
import { useState } from "react";

import { EmptyState } from "../../../../components/shared/empty-state";
import { PanelError } from "../../../../components/shared/panel-error";
import { Button } from "../../../../components/ui/button";
import { Skeleton } from "../../../../components/ui/skeleton";
import { getErrorMessage } from "../../../../lib/api/errors";
import { formatDateTime } from "../../../../lib/format";
import { useDashboardParams } from "../../../dashboard/use-dashboard-params";
import { useDocuments } from "../../../documents/queries";
import { formatSummaryLength } from "../lengths";
import { useSummaries } from "../queries";
import { CreateSummaryDialog } from "./create-summary-dialog";

/** All summaries, newest first. Narrowed to the active document when one is selected. */
export function SummaryList() {
  const { docId, setDocId, setItemId } = useDashboardParams();
  const summaries = useSummaries(docId);
  const documents = useDocuments({});
  const [createOpen, setCreateOpen] = useState(false);

  const activeTitle = documents.data?.documents.find(
    (item) => item.id === docId,
  )?.title;

  return (
    <section aria-labelledby="summaries-heading" className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h2 id="summaries-heading" className="text-base font-medium">
          Summaries
        </h2>
        <Button
          type="button"
          size="sm"
          className="h-11 lg:h-8"
          onClick={() => setCreateOpen(true)}
        >
          <Plus aria-hidden="true" strokeWidth={1.75} className="size-4" />
          New summary
        </Button>
      </div>

      {docId ? (
        <div className="flex items-center justify-between gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-sm">
          <span dir="auto" className="min-w-0 truncate">
            For {activeTitle ?? "the selected document"}
          </span>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-11 shrink-0 lg:h-8"
            onClick={() => setDocId(null)}
          >
            <X aria-hidden="true" strokeWidth={1.75} className="size-4" />
            Show all
          </Button>
        </div>
      ) : null}

      {summaries.isPending ? (
        <div
          className="space-y-2"
          aria-busy="true"
          aria-label="Loading summaries"
        >
          <Skeleton className="h-16 w-full rounded-lg" />
          <Skeleton className="h-16 w-full rounded-lg" />
          <Skeleton className="h-16 w-full rounded-lg" />
        </div>
      ) : summaries.isError ? (
        <PanelError
          message={getErrorMessage(
            summaries.error,
            "Could not load your summaries.",
          )}
          onRetry={() => void summaries.refetch()}
        />
      ) : summaries.data.length === 0 ? (
        <EmptyState
          icon={BookMarked}
          title={docId ? "No summaries for this document" : "No summaries yet"}
          description="Generate a summary of one of your ready documents to revise faster."
          action={
            <Button type="button" size="sm" onClick={() => setCreateOpen(true)}>
              <Plus aria-hidden="true" strokeWidth={1.75} className="size-4" />
              New summary
            </Button>
          }
        />
      ) : (
        <ul className="space-y-2">
          {summaries.data.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => setItemId(item.id)}
                className="flex min-h-11 w-full min-w-0 items-center gap-3 rounded-lg border border-border bg-surface p-3 text-left hover:bg-surface-hover"
              >
                <BookMarked
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="size-4 shrink-0 text-muted-foreground"
                />
                <span className="min-w-0 flex-1">
                  <span
                    dir="auto"
                    className="block truncate text-sm font-medium"
                  >
                    {item.documentTitle}
                  </span>
                  <span className="block text-xs text-muted-foreground">
                    {formatSummaryLength(item.length)} ·{" "}
                    {formatDateTime(item.createdAt)}
                  </span>
                </span>
                <ChevronRight
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="size-4 shrink-0 text-muted-foreground"
                />
              </button>
            </li>
          ))}
        </ul>
      )}

      <CreateSummaryDialog open={createOpen} onOpenChange={setCreateOpen} />
    </section>
  );
}
