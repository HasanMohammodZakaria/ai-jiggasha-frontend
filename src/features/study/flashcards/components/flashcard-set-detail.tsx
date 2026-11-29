"use client";

import { ArrowLeft, Download, SearchX, Trash2 } from "lucide-react";
import dynamic from "next/dynamic";
import { useState } from "react";
import { toast } from "sonner";

import { ConfirmDialog } from "../../../../components/shared/confirm-dialog";
import { EmptyState } from "../../../../components/shared/empty-state";
import { PanelError } from "../../../../components/shared/panel-error";
import { Button } from "../../../../components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../../../../components/ui/dropdown-menu";
import { Skeleton } from "../../../../components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger } from "../../../../components/ui/tabs";
import { getErrorMessage, normalizeApiError } from "../../../../lib/api/errors";
import { formatDateTime } from "../../../../lib/format";
import type { FlashcardExportFormat } from "../../../../types/study";
import { useDashboardParams } from "../../../dashboard/use-dashboard-params";
import {
  useDeleteFlashcardSet,
  useExportFlashcardSet,
  useFlashcardSet,
} from "../queries";
import { FlashcardOverview } from "./flashcard-overview";

/** Study mode is loaded on demand (architecture document, section 12). */
const FlashcardStudy = dynamic(
  () => import("./flashcard-study").then((module) => module.FlashcardStudy),
  {
    loading: () => (
      <Skeleton
        className="h-64 w-full rounded-xl"
        aria-label="Loading study mode"
      />
    ),
  },
);

type Mode = "study" | "overview";

export function FlashcardSetDetail({ itemId }: { itemId: string }) {
  const { setItemId } = useDashboardParams();
  const query = useFlashcardSet(itemId);
  const exportSet = useExportFlashcardSet();
  const deleteSet = useDeleteFlashcardSet();
  const [mode, setMode] = useState<Mode>("study");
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
      All sets
    </Button>
  );

  if (query.isPending) {
    return (
      <div
        className="space-y-4"
        aria-busy="true"
        aria-label="Loading flashcard set"
      >
        <Skeleton className="h-8 w-32 rounded-md" />
        <Skeleton className="h-6 w-2/3 rounded-md" />
        <Skeleton className="h-64 w-full rounded-xl" />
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
            title="Flashcard set not found"
            description="It may have been deleted."
          />
        ) : (
          <PanelError
            message={getErrorMessage(
              query.error,
              "Could not load this flashcard set.",
            )}
            onRetry={() => void query.refetch()}
          />
        )}
      </div>
    );
  }

  const set = query.data;
  const cards = [...set.cards].sort((a, b) => a.position - b.position);

  function handleExport(format: FlashcardExportFormat) {
    exportSet.mutate(
      { id: set.id, format },
      {
        onError: (error) =>
          toast.error(
            getErrorMessage(
              error,
              "Could not export the flashcards. Please try again.",
            ),
          ),
      },
    );
  }

  function handleDelete() {
    deleteSet.mutate(set.id, {
      onSuccess: () => {
        toast.success("Flashcard set deleted");
        setDeleteOpen(false);
        setItemId(null);
      },
      onError: (error) =>
        toast.error(
          getErrorMessage(error, "Could not delete the set. Please try again."),
        ),
    });
  }

  return (
    <article className="space-y-4">
      {backButton}

      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h2 dir="auto" className="text-lg font-semibold wrap-break-word">
            {set.title}
          </h2>
          <p className="text-xs text-muted-foreground">
            {cards.length} {cards.length === 1 ? "card" : "cards"} ·{" "}
            {formatDateTime(set.createdAt)}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-11 lg:h-8"
                disabled={exportSet.isPending}
              >
                <Download
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="size-4"
                />
                {exportSet.isPending ? "Exporting…" : "Export"}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onSelect={() => handleExport("csv")}>
                CSV (Excel)
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => handleExport("json")}>
                JSON
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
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

      <Tabs value={mode} onValueChange={(value) => setMode(value as Mode)}>
        <TabsList className="h-11 w-full sm:h-10" aria-label="Flashcard mode">
          <TabsTrigger value="study" className="flex-1">
            Study
          </TabsTrigger>
          <TabsTrigger value="overview" className="flex-1">
            Overview
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {mode === "study" ? (
        <FlashcardStudy cards={cards} />
      ) : (
        <FlashcardOverview cards={cards} />
      )}

      <ConfirmDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title="Delete this flashcard set?"
        description="The set and its cards are removed. Your document is not affected."
        confirmLabel="Delete set"
        pendingLabel="Deleting…"
        destructive
        isPending={deleteSet.isPending}
        onConfirm={handleDelete}
      />
    </article>
  );
}
