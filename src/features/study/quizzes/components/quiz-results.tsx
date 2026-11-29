"use client";

import { CircleAlert, CircleCheck, CircleMinus, RotateCw } from "lucide-react";

import { Button } from "../../../../components/ui/button";
import { cn } from "../../../../lib/utils";
import type { AttemptResult, Quiz } from "../../../../types/quiz";
import { OPTION_LETTERS } from "../limits";

type QuizResultsProps = {
  quiz: Quiz;
  result: AttemptResult;
  onRetake: () => void;
  onBack: () => void;
};

function formatSourceLocation(
  page: number | null,
  section: string | null,
): string | null {
  if (page !== null) return `Page ${page}`;
  return section;
}

export function QuizResults({
  quiz,
  result,
  onRetake,
  onBack,
}: QuizResultsProps) {
  const { score, total } = result.attempt;
  const percent = total > 0 ? Math.round((score / total) * 100) : 0;
  const questionById = new Map(quiz.questions.map((item) => [item.id, item]));

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-border bg-surface p-5 text-center">
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          Your score
        </p>
        <p className="mt-1 text-3xl font-semibold" aria-live="polite">
          {score} / {total}
        </p>
        <p className="text-sm text-muted-foreground">{percent}% correct</p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <Button type="button" className="h-11" onClick={onRetake}>
            <RotateCw
              aria-hidden="true"
              strokeWidth={1.75}
              className="size-4"
            />
            Retake quiz
          </Button>
          <Button
            type="button"
            variant="outline"
            className="h-11"
            onClick={onBack}
          >
            Back to quiz
          </Button>
        </div>
      </div>

      <ol className="space-y-3">
        {result.results.map((item, position) => {
          const question = questionById.get(item.questionId);
          const skipped = item.selectedIndex === null;
          const location = formatSourceLocation(
            item.sourcePageStart,
            item.sourceSectionLabel,
          );
          const StatusIcon = item.isCorrect
            ? CircleCheck
            : skipped
              ? CircleMinus
              : CircleAlert;
          const statusText = item.isCorrect
            ? "Correct"
            : skipped
              ? "Skipped"
              : "Incorrect";

          return (
            <li
              key={item.questionId}
              className="space-y-3 rounded-xl border border-border bg-surface p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <p
                  dir="auto"
                  className="study-text min-w-0 flex-1 text-sm font-medium wrap-break-word"
                >
                  {position + 1}. {question?.question ?? "Question"}
                </p>
                <span
                  className={cn(
                    "inline-flex shrink-0 items-center gap-1 text-xs font-medium",
                    item.isCorrect
                      ? "text-success"
                      : skipped
                        ? "text-muted-foreground"
                        : "text-destructive",
                  )}
                >
                  <StatusIcon
                    aria-hidden="true"
                    strokeWidth={1.75}
                    className="size-4"
                  />
                  {statusText}
                </span>
              </div>

              <ul className="space-y-1.5">
                {(question?.options ?? []).map((option, optionIndex) => {
                  const isCorrect = optionIndex === item.correctIndex;
                  const isSelected = optionIndex === item.selectedIndex;
                  return (
                    <li
                      key={optionIndex}
                      className={cn(
                        "flex items-start gap-2 rounded-lg border p-2.5 text-sm",
                        isCorrect
                          ? "border-success/40 bg-success/10"
                          : isSelected
                            ? "border-destructive/40 bg-destructive/10"
                            : "border-border",
                      )}
                    >
                      <span className="inline-flex h-5 min-w-5 shrink-0 items-center justify-center font-medium text-muted-foreground">
                        {OPTION_LETTERS[optionIndex] ?? optionIndex + 1}
                      </span>
                      <span
                        dir="auto"
                        className="study-text min-w-0 flex-1 wrap-break-word"
                      >
                        {option}
                      </span>
                      {isCorrect || isSelected ? (
                        <span className="shrink-0 text-xs font-medium">
                          {isCorrect && isSelected
                            ? "Your answer, correct"
                            : isCorrect
                              ? "Correct answer"
                              : "Your answer"}
                        </span>
                      ) : null}
                    </li>
                  );
                })}
              </ul>

              {item.explanation ? (
                <p
                  dir="auto"
                  className="study-text border-t border-border pt-3 text-sm wrap-break-word text-muted-foreground"
                >
                  {item.explanation}
                </p>
              ) : null}

              {location ? (
                <p className="text-xs text-muted-foreground">
                  Source: {location}
                </p>
              ) : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
