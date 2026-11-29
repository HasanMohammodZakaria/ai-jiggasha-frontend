"use client";

import { ArrowLeft, Download, SearchX, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { ConfirmDialog } from "../../../../components/shared/confirm-dialog";
import { EmptyState } from "../../../../components/shared/empty-state";
import { MarkdownContent } from "../../../../components/shared/markdown-content";
import { PanelError } from "../../../../components/shared/panel-error";
import { Button } from "../../../../components/ui/button";
import { Skeleton } from "../../../../components/ui/skeleton";
import { getErrorMessage, normalizeApiError } from "../../../../lib/api/errors";
import { formatDateTime } from "../../../../lib/format";
import { useDashboardParams } from "../../../dashboard/use-dashboard-params";
import { formatSummaryLength } from "../lengths";
import { useDeleteSummary, useExportSummary, useSummary } from "../queries";

export function SummaryDetail({ itemId }: { itemId: string }) {
  const { setItemId } = useDashboardParams();
  const query = useSummary(itemId);
  const exportSummary = useExportSummary();
  const deleteSummary = useDeleteSummary();
  const [deleteOpen, setDeleteOpen] = useState(false);

  const backButton = (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      className="-ml-2 h-11 lg:h-8"
      onClick={() => setItemId(null)}
    >
      <ArrowLeft aria-hidden="true" strokeWidth={1.75} className="size-4" />
      All summaries
    </Button>
  );

  if (query.isPending) {
    return (
      <div className="space-y-4" aria-busy="true" aria-label="Loading summary">
        <Skeleton className="h-8 w-40 rounded-md" />
        <Skeleton className="h-6 w-2/3 rounded-md" />
        <Skeleton className="h-48 w-full rounded-xl" />
      </div>
    );
  }

  if (query.isError) {
    const notFound = normalizeApiError(query.error).status === 404;
    return (
      <div className="space-y-4">
        {backButton}
        {notFound ? (
          <EmptyState
            icon={SearchX}
            title="Summary not found"
            description="It may have been deleted."
          />
        ) : (
          <PanelError
            message={getErrorMessage(
              query.error,
              "Could not load this summary.",
            )}
            onRetry={() => void query.refetch()}
          />
        )}
      </div>
    );
  }

  const summary = query.data;

  function handleExport() {
    exportSummary.mutate(summary.id, {
      onError: (error) =>
        toast.error(
          getErrorMessage(
            error,
            "Could not export the summary. Please try again.",
          ),
        ),
    });
  }

  function handleDelete() {
    deleteSummary.mutate(summary.id, {
      onSuccess: () => {
        toast.success("Summary deleted");
        setDeleteOpen(false);
        setItemId(null);
      },
      onError: (error) =>
        toast.error(
          getErrorMessage(
            error,
            "Could not delete the summary. Please try again.",
          ),
        ),
    });
  }

  return (
    <article className="space-y-4">
      {backButton}

      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h2 dir="auto" className="text-lg font-semibold wrap-break-word">
            {summary.documentTitle}
          </h2>
          <p className="text-xs text-muted-foreground">
            {formatSummaryLength(summary.length)} summary ·{" "}
            {formatDateTime(summary.createdAt)}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-11 lg:h-8"
            disabled={exportSummary.isPending}
            onClick={handleExport}
          >
            <Download
              aria-hidden="true"
              strokeWidth={1.75}
              className="size-4"
            />
            {exportSummary.isPending ? "Exporting…" : "Export .md"}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-11 lg:h-8"
            onClick={() => setDeleteOpen(true)}
          >
            <Trash2 aria-hidden="true" strokeWidth={1.75} className="size-4" />
            Delete
          </Button>
        </div>
      </header>

      <div className="rounded-xl border border-border bg-surface p-4 sm:p-5">
        <MarkdownContent content={summary.content} />
      </div>

      <ConfirmDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title="Delete this summary?"
        description="The summary is removed. Your document is not affected."
        confirmLabel="Delete summary"
        pendingLabel="Deleting…"
        destructive
        isPending={deleteSummary.isPending}
        onConfirm={handleDelete}
      />
    </article>
  );
}
