import { Languages } from "lucide-react";

import { PageContainer } from "../../../components/shared/page-container";
import { ActionLink } from "./action-link";
import { DashboardPreview } from "./dashboard-preview";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,var(--accent-soft),transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40 bg-[linear-gradient(to_right,var(--border-subtle)_1px,transparent_1px),linear-gradient(to_bottom,var(--border-subtle)_1px,transparent_1px)]"
      />

      <PageContainer className="relative pt-14 sm:pt-20">
        <div className="mx-auto max-w-3xl space-y-6 text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted-foreground">
            <Languages
              aria-hidden="true"
              strokeWidth={1.75}
              className="size-3.5 text-primary"
            />
            Made for Bangla and English notes
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Ask your notes. Get answers you can verify.
          </h1>
          <p className="study-text mx-auto max-w-2xl text-base text-muted-foreground sm:text-lg">
            Upload your PDFs and documents, chat with them, and see the exact
            page behind every answer. Then turn the same notes into summaries,
            flashcards and quizzes.
          </p>
          <div className="flex flex-col items-stretch justify-center gap-3 pt-1 sm:flex-row sm:items-center">
            <ActionLink href="/register">Get started</ActionLink>
            <ActionLink href="/how-it-works" variant="outline">
              See how it works
            </ActionLink>
          </div>
          <p className="text-xs text-muted-foreground">
            Text-based PDF and DOCX files. If your notes do not have the answer,
            Jiggasha says so.
          </p>
        </div>

        <div className="relative mx-auto mt-12 max-w-5xl sm:mt-16">
          <div className="max-h-104 overflow-hidden sm:max-h-120">
            <DashboardPreview className="rounded-b-none border-b-0" />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(to_top,var(--bg-canvas),transparent)]"
          />
        </div>
      </PageContainer>
    </section>
  );
}
