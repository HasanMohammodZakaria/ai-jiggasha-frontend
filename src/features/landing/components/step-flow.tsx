import type { ContentItem } from "../content";

/** Numbered flow. Stacks on mobile, three columns from `md`. */
export function StepFlow({ steps }: { steps: ContentItem[] }) {
  return (
    <ol className="grid gap-4 md:grid-cols-3">
      {steps.map(({ icon: Icon, title, description }, index) => (
        <li
          key={title}
          className="flex gap-4 rounded-xl border border-border bg-surface p-5 md:flex-col"
        >
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border-strong text-sm font-semibold text-primary">
            {index + 1}
          </span>
          <div className="min-w-0 space-y-2">
            <Icon
              aria-hidden="true"
              strokeWidth={1.75}
              className="hidden size-5 text-muted-foreground md:block"
            />
            <h3 className="text-base font-medium">{title}</h3>
            <p className="study-text text-sm text-muted-foreground">
              {description}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
