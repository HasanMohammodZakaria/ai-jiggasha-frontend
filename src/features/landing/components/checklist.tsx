import { Check, type LucideIcon } from "lucide-react";

import { cn } from "../../../lib/utils";

type ChecklistProps = {
  points: string[];
  icon?: LucideIcon;
  className?: string;
};

export function Checklist({
  points,
  icon: Icon = Check,
  className,
}: ChecklistProps) {
  return (
    <ul className={cn("space-y-2.5", className)}>
      {points.map((point) => (
        <li key={point} className="flex gap-3">
          <Icon
            aria-hidden="true"
            strokeWidth={1.75}
            className="mt-1 size-4 shrink-0 text-primary"
          />
          <span className="study-text text-sm">{point}</span>
        </li>
      ))}
    </ul>
  );
}
