import type { LucideIcon } from "lucide-react";

import { Checklist } from "./checklist";

type InfoPanelProps = {
  title: string;
  points: string[];
  icon?: LucideIcon;
};

export function InfoPanel({ title, points, icon }: InfoPanelProps) {
  return (
    <div className="space-y-4 rounded-xl border border-border bg-surface p-5">
      <h3 className="text-base font-medium">{title}</h3>
      <Checklist points={points} icon={icon} />
    </div>
  );
}
