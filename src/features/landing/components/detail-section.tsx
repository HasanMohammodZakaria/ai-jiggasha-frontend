import { Check, type LucideIcon } from "lucide-react";

import { LandingSection } from "./landing-section";

type DetailSectionProps = {
  id?: string;
  icon: LucideIcon;
  title: string;
  description: string;
  points: string[];
  tinted?: boolean;
};

/** One topic of a dedicated page: heading and text on the left, a checklist on the right. */
export function DetailSection({
  id,
  icon: Icon,
  title,
  description,
  points,
  tinted,
}: DetailSectionProps) {
  return (
    <LandingSection id={id} tinted={tinted}>
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="space-y-3">
          <span className="flex size-10 items-center justify-center rounded-lg bg-accent-soft text-primary">
            <Icon aria-hidden="true" strokeWidth={1.75} className="size-5" />
          </span>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {title}
          </h2>
          <p className="study-text text-muted-foreground">{description}</p>
        </div>
        <ul className="space-y-3 self-center">
          {points.map((point) => (
            <li
              key={point}
              className="flex gap-3 rounded-lg border border-border bg-surface p-3.5"
            >
              <Check
                aria-hidden="true"
                strokeWidth={1.75}
                className="mt-0.5 size-4 shrink-0 text-primary"
              />
              <span className="study-text text-sm">{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </LandingSection>
  );
}
