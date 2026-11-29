import { cn } from "../../../lib/utils";

type SectionHeaderProps = {
  title: string;
  description?: string;
  eyebrow?: string;
  className?: string;
};

export function SectionHeader({
  title,
  description,
  eyebrow,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("max-w-2xl space-y-2", className)}>
      {eyebrow ? (
        <p className="text-xs font-medium tracking-wide text-primary uppercase">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
        {title}
      </h2>
      {description ? (
        <p className="study-text text-muted-foreground">{description}</p>
      ) : null}
    </div>
  );
}
