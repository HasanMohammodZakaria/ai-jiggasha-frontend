"use client";

import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  SkipForward,
} from "lucide-react";
import { useState } from "react";

import { Button } from "../../../../components/ui/button";
import { Progress } from "../../../../components/ui/progress";
import { getErrorMessage } from "../../../../lib/api/errors";
import { cn } from "../../../../lib/utils";
import type { AttemptResult, Quiz, QuizAnswer } from "../../../../types/quiz";
import { OPTION_LETTERS } from "../limits";
import { useSubmitAttempt } from "../queries";

type QuizTakerProps = {
  quiz: Quiz;
  onSubmitted: (result: AttemptResult) => void;
  onExit: () => void;
};

export function QuizTaker({ quiz, onSubmitted, onExit }: QuizTakerProps) {
  const submit = useSubmitAttempt(quiz.id);
  const questions = [...quiz.questions].sort((a, b) => a.position - b.position);
  const total = questions.length;

  const [answers, setAnswers] = useState<QuizAnswer[]>(() =>
    questions.map(() => null),
  );
  const [index, setIndex] = useState(0);
  const [reviewing, setReviewing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const unanswered = answers.filter((value) => value === null).length;

  function choose(optionIndex: number) {
    setAnswers((current) =>
      current.map((value, i) => (i === index ? optionIndex : value)),
    );
  }

  function skip() {
    setAnswers((current) =>
      current.map((value, i) => (i === index ? null : value)),
    );
    next();
  }

  function next() {
    if (index >= total - 1) {
      setReviewing(true);
    } else {
      setIndex(index + 1);
    }
  }

  function jumpTo(target: number) {
    setIndex(target);
    setReviewing(false);
  }

  async function handleSubmit() {
    setError(null);
    try {
      const result = await submit.mutateAsync(answers);
      onSubmitted(result);
    } catch (submitError) {
      setError(
        getErrorMessage(
          submitError,
          "Could not submit your answers. Please try again.",
        ),
      );
    }
  }

  if (total === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        This quiz has no questions.
      </p>
    );
  }

  if (reviewing) {
    return (
      <div className="space-y-4">
        <div>
          <h3 className="text-base font-medium">Review your answers</h3>
          <p className="text-sm text-muted-foreground" aria-live="polite">
            {unanswered === 0
              ? "All questions are answered."
              : `${unanswered} ${unanswered === 1 ? "question is" : "questions are"} unanswered and will count as skipped.`}
          </p>
        </div>

        <ol className="space-y-1.5">
          {questions.map((item, i) => {
            const answer = answers[i];
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => jumpTo(i)}
                  className="flex min-h-11 w-full min-w-0 items-center gap-3 rounded-lg border border-border bg-surface p-3 text-left hover:bg-surface-hover"
                >
                  <span className="inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full border border-border-strong px-1.5 text-xs font-medium">
                    {i + 1}
                  </span>
                  <span dir="auto" className="min-w-0 flex-1 truncate text-sm">
                    {item.question}
                  </span>
                  <span
                    className={cn(
                      "shrink-0 text-xs",
                      answer === null
                        ? "text-warning"
                        : "text-muted-foreground",
                    )}
                  >
                    {answer === null
                      ? "Unanswered"
                      : `Answer ${OPTION_LETTERS[answer] ?? answer + 1}`}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        {error ? (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        ) : null}

        <div className="flex items-center justify-between gap-2">
          <Button
            type="button"
            variant="outline"
            className="h-11"
            disabled={submit.isPending}
            onClick={() => jumpTo(total - 1)}
          >
            <ChevronLeft
              aria-hidden="true"
              strokeWidth={1.75}
              className="size-4"
            />
            Back
          </Button>
          <Button
            type="button"
            className="h-11"
            disabled={submit.isPending}
            onClick={() => void handleSubmit()}
          >
            {submit.isPending
              ? "Submitting…"
              : error
                ? "Try again"
                : "Submit quiz"}
          </Button>
        </div>
      </div>
    );
  }

  const question = questions[index];
  const selected = answers[index];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="-ml-2 h-11 lg:h-8"
          onClick={onExit}
        >
          <ArrowLeft aria-hidden="true" strokeWidth={1.75} className="size-4" />
          Exit quiz
        </Button>
        <p className="text-sm text-muted-foreground" aria-live="polite">
          Question {index + 1} of {total}
        </p>
      </div>

      <Progress
        value={((index + 1) / total) * 100}
        aria-label="Progress through the quiz"
      />

      <fieldset key={question.id} className="space-y-3">
        <legend
          dir="auto"
          className="study-text mb-1 text-base font-medium wrap-break-word"
        >
          {question.question}
        </legend>
        {question.options.map((option, optionIndex) => (
          <label
            key={optionIndex}
            className="flex min-h-11 cursor-pointer items-start gap-3 rounded-lg border border-border bg-surface p-3 has-checked:border-primary has-checked:bg-accent-soft"
          >
            <input
              type="radio"
              name={`question-${question.id}`}
              checked={selected === optionIndex}
              onChange={() => choose(optionIndex)}
              className="mt-1 size-4 shrink-0 accent-primary"
            />
            <span className="mt-px inline-flex h-5 min-w-5 shrink-0 items-center justify-center text-sm font-medium text-muted-foreground">
              {OPTION_LETTERS[optionIndex] ?? optionIndex + 1}
            </span>
            <span
              dir="auto"
              className="study-text min-w-0 flex-1 text-sm wrap-break-word"
            >
              {option}
            </span>
          </label>
        ))}
      </fieldset>

      <div className="flex items-center justify-between gap-2">
        <Button
          type="button"
          variant="outline"
          className="h-11"
          disabled={index === 0}
          onClick={() => setIndex(index - 1)}
        >
          <ChevronLeft
            aria-hidden="true"
            strokeWidth={1.75}
            className="size-4"
          />
          Previous
        </Button>
        <div className="flex items-center gap-2">
          <Button type="button" variant="ghost" className="h-11" onClick={skip}>
            <SkipForward
              aria-hidden="true"
              strokeWidth={1.75}
              className="size-4"
            />
            Skip
          </Button>
          <Button type="button" className="h-11" onClick={next}>
            {index === total - 1 ? "Review" : "Next"}
            <ChevronRight
              aria-hidden="true"
              strokeWidth={1.75}
              className="size-4"
            />
          </Button>
        </div>
      </div>
    </div>
  );
}
