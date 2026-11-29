import type { ReactNode } from "react";

import { PageContainer } from "../../../components/shared/page-container";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
};

/** Header of the dedicated pages (/features, /how-it-works, /trust). */
export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: PageHeroProps) {
  return (
    <header className="border-b border-border">
      <PageContainer className="space-y-4 py-14 sm:py-20">
        <p className="text-xs font-medium tracking-wide text-primary uppercase">
          {eyebrow}
        </p>
        <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="study-text max-w-2xl text-base text-muted-foreground sm:text-lg">
          {description}
        </p>
        {children ? (
          <div className="flex flex-col gap-3 pt-2 sm:flex-row">{children}</div>
        ) : null}
      </PageContainer>
    </header>
  );
}
