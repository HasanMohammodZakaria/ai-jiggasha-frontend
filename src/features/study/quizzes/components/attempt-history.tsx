"use client";

import { PanelError } from "../../../../components/shared/panel-error";
import { Skeleton } from "../../../../components/ui/skeleton";
import { getErrorMessage } from "../../../../lib/api/errors";
import { formatDateTime } from "../../../../lib/format";
import { useQuizAttempts } from "../queries";

/** Date and score of every attempt, newest first. */
export function AttemptHistory({ quizId }: { quizId: string }) {
  const attempts = useQuizAttempts(quizId);

  return (
    <section aria-labelledby="attempts-heading" className="space-y-2">
      <h3 id="attempts-heading" className="text-sm font-medium">
        Attempt history
      </h3>

      {attempts.isPending ? (
        <div
          className="space-y-1.5"
          aria-busy="true"
          aria-label="Loading attempts"
        >
          <Skeleton className="h-10 w-full rounded-lg" />
          <Skeleton className="h-10 w-full rounded-lg" />
        </div>
      ) : attempts.isError ? (
        <PanelError
          message={getErrorMessage(
            attempts.error,
            "Could not load the attempts.",
          )}
          onRetry={() => void attempts.refetch()}
        />
      ) : attempts.data.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          No attempts yet. Your scores will appear here.
        </p>
      ) : (
        <ul className="space-y-1.5">
          {[...attempts.data]
            .sort(
              (a, b) =>
                new Date(b.createdAt).getTime() -
                new Date(a.createdAt).getTime(),
            )
            .map((attempt) => (
              <li
                key={attempt.id}
                className="flex items-center justify-between gap-3 rounded-lg border border-border bg-surface px-3 py-2 text-sm"
              >
                <span className="text-muted-foreground">
                  {formatDateTime(attempt.createdAt)}
                </span>
                <span className="font-medium">
                  {attempt.score} / {attempt.total}
                </span>
              </li>
            ))}
        </ul>
      )}
    </section>
  );
}
