import type { ReactNode } from "react";

import { cn } from "../../../lib/utils";
import {
  ChatPreview,
  LibraryPreview,
  QuizPreview,
  SourcePreview,
  SummaryPreview,
} from "./previews";

type BentoCardProps = {
  title: string;
  description: string;
  className?: string;
  children: ReactNode;
};

function BentoCard({
  title,
  description,
  className,
  children,
}: BentoCardProps) {
  return (
    <article
      className={cn(
        "flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-surface",
        className,
      )}
    >
      <div className="space-y-1.5 p-5">
        <h3 className="text-base font-medium">{title}</h3>
        <p className="study-text text-sm text-muted-foreground">
          {description}
        </p>
      </div>
      <div
        role="img"
        aria-label={`Example: ${title}`}
        className="mt-auto border-t border-border bg-canvas"
      >
        {children}
      </div>
    </article>
  );
}

/** Four capabilities as a bento grid of small product examples. */
export function FeatureBento() {
  return (
    <div className="grid gap-4 md:grid-cols-6">
      <BentoCard
        className="md:col-span-4"
        title="Source-grounded chat"
        description="Ask a question and get an answer written only from your notes, with a numbered citation for every claim."
      >
        <div className="grid sm:grid-cols-2">
          <ChatPreview />
          <div className="border-t border-border p-4 sm:border-t-0 sm:border-l">
            <SourcePreview />
          </div>
        </div>
      </BentoCard>

      <BentoCard
        className="md:col-span-2"
        title="Summaries and study notes"
        description="Short, medium or detailed summaries of long PDFs and documents."
      >
        <SummaryPreview />
      </BentoCard>

      <BentoCard
        className="md:col-span-3"
        title="Interactive quizzes"
        description="Multiple-choice questions with explanations and the page each answer came from."
      >
        <QuizPreview />
      </BentoCard>

      <BentoCard
        className="md:col-span-3"
        title="Document management"
        description="Group notes into subjects, watch processing status and keep every chat in one place."
      >
        <LibraryPreview />
      </BentoCard>
    </div>
  );
}
