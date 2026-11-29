import type { ReactNode } from "react";

import { PageContainer } from "../../../components/shared/page-container";
import { cn } from "../../../lib/utils";

type LandingSectionProps = {
  id?: string;
  children: ReactNode;
  /** Adds the sidebar surface behind the section to separate it from its neighbours. */
  tinted?: boolean;
  className?: string;
};

export function LandingSection({
  id,
  children,
  tinted = false,
  className,
}: LandingSectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-20 py-14 sm:py-20",
        tinted && "border-y border-border bg-sidebar",
      )}
    >
      <PageContainer className={cn("space-y-8 sm:space-y-10", className)}>
        {children}
      </PageContainer>
    </section>
  );
}
