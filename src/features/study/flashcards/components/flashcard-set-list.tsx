"use client";

import { ChevronRight, Layers, Plus, X } from "lucide-react";
import { useState } from "react";

import { EmptyState } from "../../../../components/shared/empty-state";
import { PanelError } from "../../../../components/shared/panel-error";
import { Button } from "../../../../components/ui/button";
import { Skeleton } from "../../../../components/ui/skeleton";
import { getErrorMessage } from "../../../../lib/api/errors";
import { formatDateTime } from "../../../../lib/format";
import { useDashboardParams } from "../../../dashboard/use-dashboard-params";
import { useDocuments } from "../../../documents/queries";
import { useFlashcardSets } from "../queries";
import { CreateFlashcardSetDialog } from "./create-flashcard-set-dialog";

/** All flashcard sets, newest first. Narrowed to the active document when one is selected. */
export function FlashcardSetList() {
  const { docId, setDocId, setItemId } = useDashboardParams();
  const sets = useFlashcardSets(docId);
  const documents = useDocuments({});
  const [createOpen, setCreateOpen] = useState(false);

  const activeTitle = documents.data?.documents.find(
    (item) => item.id === docId,
  )?.title;

  return (
    <section aria-labelledby="flashcards-heading" className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h2 id="flashcards-heading" className="text-base font-medium">
          Flashcards
        </h2>
        <Button
          type="button"
          size="sm"
          className="h-11 lg:h-8"
          onClick={() => setCreateOpen(true)}
        >
          <Plus aria-hidden="true" strokeWidth={1.75} className="size-4" />
          New set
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

      {sets.isPending ? (
        <div
          className="space-y-2"
          aria-busy="true"
          aria-label="Loading flashcard sets"
        >
          <Skeleton className="h-16 w-full rounded-lg" />
          <Skeleton className="h-16 w-full rounded-lg" />
          <Skeleton className="h-16 w-full rounded-lg" />
        </div>
      ) : sets.isError ? (
        <PanelError
          message={getErrorMessage(
            sets.error,
            "Could not load your flashcard sets.",
          )}
          onRetry={() => void sets.refetch()}
        />
      ) : sets.data.length === 0 ? (
        <EmptyState
          icon={Layers}
          title={
            docId ? "No flashcards for this document" : "No flashcard sets yet"
          }
          description="Turn one of your ready documents into flashcards to practise recall."
          action={
            <Button type="button" size="sm" onClick={() => setCreateOpen(true)}>
              <Plus aria-hidden="true" strokeWidth={1.75} className="size-4" />
              New set
            </Button>
          }
        />
      ) : (
        <ul className="space-y-2">
          {sets.data.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => setItemId(item.id)}
                className="flex min-h-11 w-full min-w-0 items-center gap-3 rounded-lg border border-border bg-surface p-3 text-left hover:bg-surface-hover"
              >
                <Layers
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="size-4 shrink-0 text-muted-foreground"
                />
                <span className="min-w-0 flex-1">
                  <span
                    dir="auto"
                    className="block truncate text-sm font-medium"
                  >
                    {item.title}
                  </span>
                  <span className="block text-xs text-muted-foreground">
                    {item.cardCount} {item.cardCount === 1 ? "card" : "cards"} ·{" "}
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

      <CreateFlashcardSetDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
      />
    </section>
  );
}
