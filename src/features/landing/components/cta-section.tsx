import { LandingSection } from "./landing-section";
import { ActionLink } from "./action-link";

type CtaLinkInfo = { label: string; href: string };

type CtaSectionProps = {
  title: string;
  description: string;
  primary: CtaLinkInfo;
  secondary?: CtaLinkInfo;
};

export function CtaSection({
  title,
  description,
  primary,
  secondary,
}: CtaSectionProps) {
  return (
    <LandingSection>
      <div className="rounded-2xl border border-border bg-surface px-5 py-10 text-center sm:px-10 sm:py-14">
        <h2 className="mx-auto max-w-xl text-2xl font-semibold tracking-tight sm:text-3xl">
          {title}
        </h2>
        <p className="study-text mx-auto mt-3 max-w-xl text-muted-foreground">
          {description}
        </p>
        <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <ActionLink href={primary.href}>{primary.label}</ActionLink>
          {secondary ? (
            <ActionLink href={secondary.href} variant="outline">
              {secondary.label}
            </ActionLink>
          ) : null}
        </div>
      </div>
    </LandingSection>
  );
}
