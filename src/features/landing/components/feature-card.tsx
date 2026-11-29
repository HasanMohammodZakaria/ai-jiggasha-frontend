import type { ContentItem } from "../content";

export function FeatureCard({ icon: Icon, title, description }: ContentItem) {
  return (
    <div className="flex h-full flex-col gap-3 rounded-xl border border-border bg-surface p-5">
      <span className="flex size-10 items-center justify-center rounded-lg bg-accent-soft text-primary">
        <Icon aria-hidden="true" strokeWidth={1.75} className="size-5" />
      </span>
      <h3 className="text-base font-medium">{title}</h3>
      <p className="study-text text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
