import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "../../../lib/utils";
import { Checklist } from "./checklist";
import { LandingSection } from "./landing-section";
import { MockWindow } from "./mock-window";

type FeatureSplitProps = {
  id?: string;
  eyebrow: string;
  icon: LucideIcon;
  title: string;
  description: string;
  points: string[];
  visualTitle: string;
  visual: ReactNode;
  /** Puts the example on the left on large screens. */
  reverse?: boolean;
  tinted?: boolean;
};

/** One topic of a dedicated page: text and a checklist next to a product example. */
export function FeatureSplit({
  id,
  eyebrow,
  icon: Icon,
  title,
  description,
  points,
  visualTitle,
  visual,
  reverse = false,
  tinted = false,
}: FeatureSplitProps) {
  return (
    <LandingSection id={id} tinted={tinted}>
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <div className={cn("space-y-4", reverse && "lg:order-2")}>
          <span className="flex size-10 items-center justify-center rounded-lg bg-accent-soft text-primary">
            <Icon aria-hidden="true" strokeWidth={1.75} className="size-5" />
          </span>
          <p className="text-xs font-medium tracking-wide text-primary uppercase">
            {eyebrow}
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
            {title}
          </h2>
          <p className="study-text text-muted-foreground">{description}</p>
          <Checklist points={points} />
        </div>
        <MockWindow title={visualTitle}>{visual}</MockWindow>
      </div>
    </LandingSection>
  );
}
