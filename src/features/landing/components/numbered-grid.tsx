import { cn } from "../../../lib/utils";
import type { ContentItem } from "../content";

const COLUMNS = {
  3: "md:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
} as const;

type NumberedGridProps = {
  items: ContentItem[];
  columns?: keyof typeof COLUMNS;
};

/** Numbered cards for short flows. Stacks on mobile. */
export function NumberedGrid({ items, columns = 3 }: NumberedGridProps) {
  return (
    <ol className={cn("grid gap-4", COLUMNS[columns])}>
      {items.map(({ icon: Icon, title, description }, index) => (
        <li
          key={title}
          className="space-y-3 rounded-xl border border-border bg-surface p-5"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-primary">
              {String(index + 1).padStart(2, "0")}
            </span>
            <Icon
              aria-hidden="true"
              strokeWidth={1.75}
              className="size-5 text-muted-foreground"
            />
          </div>
          <h3 className="text-base font-medium">{title}</h3>
          <p className="study-text text-sm text-muted-foreground">
            {description}
          </p>
        </li>
      ))}
    </ol>
  );
}
