import type { ScenarioItem } from "../content";

export function ScenarioCard({
  icon: Icon,
  title,
  description,
  prompt,
}: ScenarioItem) {
  return (
    <div className="flex h-full flex-col gap-3 rounded-xl border border-border bg-surface p-5">
      <span className="flex size-10 items-center justify-center rounded-lg bg-accent-soft text-primary">
        <Icon aria-hidden="true" strokeWidth={1.75} className="size-5" />
      </span>
      <h3 className="text-base font-medium">{title}</h3>
      <p className="study-text text-sm text-muted-foreground">{description}</p>
      <div className="mt-auto rounded-lg border border-border bg-field px-3 py-2">
        <p className="text-xs text-muted-foreground">Try asking</p>
        <p className="text-sm">&ldquo;{prompt}&rdquo;</p>
      </div>
    </div>
  );
}
