"use client";

import { ChevronRight, ClipboardCheck, Plus, X } from "lucide-react";
import { useState } from "react";

import { EmptyState } from "../../../../components/shared/empty-state";
import { PanelError } from "../../../../components/shared/panel-error";
import { Button } from "../../../../components/ui/button";
import { Skeleton } from "../../../../components/ui/skeleton";
import { getErrorMessage } from "../../../../lib/api/errors";
import { formatDateTime } from "../../../../lib/format";
import { useDashboardParams } from "../../../dashboard/use-dashboard-params";
import { useDocuments } from "../../../documents/queries";
import { useQuizzes } from "../queries";
import { CreateQuizDialog } from "./create-quiz-dialog";

/** All quizzes, newest first. Narrowed to the active document when one is selected. */
export function QuizList() {
  const { docId, setDocId, setItemId } = useDashboardParams();
  const quizzes = useQuizzes(docId);
  const documents = useDocuments({});
  const [createOpen, setCreateOpen] = useState(false);

  const activeTitle = documents.data?.documents.find(
    (item) => item.id === docId,
  )?.title;

  return (
    <section aria-labelledby="quizzes-heading" className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h2 id="quizzes-heading" className="text-base font-medium">
          Quizzes
        </h2>
        <Button
          type="button"
          size="sm"
          className="h-11 lg:h-8"
          onClick={() => setCreateOpen(true)}
        >
          <Plus aria-hidden="true" strokeWidth={1.75} className="size-4" />
          New quiz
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

      {quizzes.isPending ? (
        <div
          className="space-y-2"
          aria-busy="true"
          aria-label="Loading quizzes"
        >
          <Skeleton className="h-16 w-full rounded-lg" />
          <Skeleton className="h-16 w-full rounded-lg" />
          <Skeleton className="h-16 w-full rounded-lg" />
        </div>
      ) : quizzes.isError ? (
        <PanelError
          message={getErrorMessage(
            quizzes.error,
            "Could not load your quizzes.",
          )}
          onRetry={() => void quizzes.refetch()}
        />
      ) : quizzes.data.length === 0 ? (
        <EmptyState
          icon={ClipboardCheck}
          title={docId ? "No quizzes for this document" : "No quizzes yet"}
          description="Turn one of your ready documents into a quiz to test what you remember."
          action={
            <Button type="button" size="sm" onClick={() => setCreateOpen(true)}>
              <Plus aria-hidden="true" strokeWidth={1.75} className="size-4" />
              New quiz
            </Button>
          }
        />
      ) : (
        <ul className="space-y-2">
          {quizzes.data.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => setItemId(item.id)}
                className="flex min-h-11 w-full min-w-0 items-center gap-3 rounded-lg border border-border bg-surface p-3 text-left hover:bg-surface-hover"
              >
                <ClipboardCheck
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
                    {item.questionCount}{" "}
                    {item.questionCount === 1 ? "question" : "questions"} ·{" "}
                    {item.attemptCount}{" "}
                    {item.attemptCount === 1 ? "attempt" : "attempts"} ·{" "}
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

      <CreateQuizDialog open={createOpen} onOpenChange={setCreateOpen} />
    </section>
  );
}
