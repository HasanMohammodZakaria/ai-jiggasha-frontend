"use client";

import { ArrowLeft, Play, SearchX, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { ConfirmDialog } from "../../../../components/shared/confirm-dialog";
import { EmptyState } from "../../../../components/shared/empty-state";
import { PanelError } from "../../../../components/shared/panel-error";
import { Button } from "../../../../components/ui/button";
import { Skeleton } from "../../../../components/ui/skeleton";
import { getErrorMessage, normalizeApiError } from "../../../../lib/api/errors";
import { formatDateTime } from "../../../../lib/format";
import type { AttemptResult } from "../../../../types/quiz";
import { useDashboardParams } from "../../../dashboard/use-dashboard-params";
import { useDeleteQuiz, useQuiz } from "../queries";
import { AttemptHistory } from "./attempt-history";
import { QuizResults } from "./quiz-results";
import { QuizTaker } from "./quiz-taker";

type Phase =
  | { kind: "overview" }
  /** `run` changes on every retake, so the taker starts with fresh answers. */
  | { kind: "taking"; run: number }
  | { kind: "result"; result: AttemptResult };

export function QuizDetail({ itemId }: { itemId: string }) {
  const { setItemId } = useDashboardParams();
  const query = useQuiz(itemId);
  const deleteQuiz = useDeleteQuiz();
  const [phase, setPhase] = useState<Phase>({ kind: "overview" });
  const [runs, setRuns] = useState(0);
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
      All quizzes
    </Button>
  );

  if (query.isPending) {
    return (
      <div className="space-y-4" aria-busy="true" aria-label="Loading quiz">
        <Skeleton className="h-8 w-32 rounded-md" />
        <Skeleton className="h-6 w-2/3 rounded-md" />
        <Skeleton className="h-40 w-full rounded-xl" />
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
            title="Quiz not found"
            description="It may have been deleted."
          />
        ) : (
          <PanelError
            message={getErrorMessage(query.error, "Could not load this quiz.")}
            onRetry={() => void query.refetch()}
          />
        )}
      </div>
    );
  }

  const quiz = query.data;

  function startRun() {
    const next = runs + 1;
    setRuns(next);
    setPhase({ kind: "taking", run: next });
  }

  function handleDelete() {
    deleteQuiz.mutate(quiz.id, {
      onSuccess: () => {
        toast.success("Quiz deleted");
        setDeleteOpen(false);
        setItemId(null);
      },
      onError: (error) =>
        toast.error(
          getErrorMessage(
            error,
            "Could not delete the quiz. Please try again.",
          ),
        ),
    });
  }

  if (phase.kind === "taking") {
    return (
      <QuizTaker
        key={phase.run}
        quiz={quiz}
        onSubmitted={(result) => setPhase({ kind: "result", result })}
        onExit={() => setPhase({ kind: "overview" })}
      />
    );
  }

  if (phase.kind === "result") {
    return (
      <QuizResults
        quiz={quiz}
        result={phase.result}
        onRetake={startRun}
        onBack={() => setPhase({ kind: "overview" })}
      />
    );
  }

  return (
    <article className="space-y-5">
      {backButton}

      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h2 dir="auto" className="text-lg font-semibold wrap-break-word">
            {quiz.title}
          </h2>
          <p className="text-xs text-muted-foreground">
            {quiz.questions.length}{" "}
            {quiz.questions.length === 1 ? "question" : "questions"} ·{" "}
            {formatDateTime(quiz.createdAt)}
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="h-11 shrink-0 lg:h-8"
          onClick={() => setDeleteOpen(true)}
        >
          <Trash2 aria-hidden="true" strokeWidth={1.75} className="size-4" />
          Delete
        </Button>
      </header>

      <div className="rounded-xl border border-border bg-surface p-5 text-center">
        <p className="mx-auto max-w-prose text-sm text-muted-foreground">
          One question at a time, four options each. You can skip questions and
          review everything before you submit.
        </p>
        <Button type="button" className="mt-4 h-11" onClick={startRun}>
          <Play aria-hidden="true" strokeWidth={1.75} className="size-4" />
          {runs > 0 ? "Retake quiz" : "Start quiz"}
        </Button>
      </div>

      <AttemptHistory quizId={quiz.id} />

      <ConfirmDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title="Delete this quiz?"
        description="The quiz and its attempts are removed. Your document is not affected."
        confirmLabel="Delete quiz"
        pendingLabel="Deleting…"
        destructive
        isPending={deleteQuiz.isPending}
        onConfirm={handleDelete}
      />
    </article>
  );
}
