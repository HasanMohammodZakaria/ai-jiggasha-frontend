import type { ReactNode } from "react";

import { PageContainer } from "../../../components/shared/page-container";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  /** Buttons under the text. */
  children?: ReactNode;
  /** Extra content under the buttons, for example the in-page links. */
  below?: ReactNode;
};

/** Header of the dedicated pages (/features, /how-it-works, /trust). */
export function PageHero({
  eyebrow,
  title,
  description,
  children,
  below,
}: PageHeroProps) {
  return (
    <header className="relative overflow-hidden border-b border-border">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_0%,var(--accent-soft),transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40 bg-[linear-gradient(to_right,var(--border-subtle)_1px,transparent_1px),linear-gradient(to_bottom,var(--border-subtle)_1px,transparent_1px)]"
      />
      <PageContainer className="relative space-y-5 py-16 text-center sm:py-24">
        <p className="inline-flex items-center rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted-foreground">
          {eyebrow}
        </p>
        <h1 className="mx-auto max-w-3xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="study-text mx-auto max-w-2xl text-base text-muted-foreground sm:text-lg">
          {description}
        </p>
        {children ? (
          <div className="flex flex-col items-stretch justify-center gap-3 pt-2 sm:flex-row sm:items-center">
            {children}
          </div>
        ) : null}
        {below}
      </PageContainer>
    </header>
  );
}
