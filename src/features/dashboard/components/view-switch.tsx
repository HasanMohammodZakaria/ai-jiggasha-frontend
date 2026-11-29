"use client";

import {
  BookMarked,
  ClipboardCheck,
  Layers,
  MessageSquare,
  type LucideIcon,
} from "lucide-react";

import { Tabs, TabsList, TabsTrigger } from "../../../components/ui/tabs";
import {
  DASHBOARD_VIEWS,
  useDashboardParams,
  type DashboardView,
} from "../use-dashboard-params";

export const VIEW_META: Record<
  DashboardView,
  { label: string; icon: LucideIcon }
> = {
  chat: { label: "Chat", icon: MessageSquare },
  summaries: { label: "Summaries", icon: BookMarked },
  flashcards: { label: "Flashcards", icon: Layers },
  quizzes: { label: "Quizzes", icon: ClipboardCheck },
};

function isView(value: string): value is DashboardView {
  return (DASHBOARD_VIEWS as readonly string[]).includes(value);
}

/** Segmented control: Chat / Summaries / Flashcards / Quizzes. Labels show from `sm` up. */
export function ViewSwitch() {
  const { view, setView } = useDashboardParams();

  return (
    <Tabs
      value={view}
      onValueChange={(value) => {
        if (isView(value)) setView(value);
      }}
    >
      <TabsList className="h-11 w-full sm:h-10" aria-label="Study views">
        {DASHBOARD_VIEWS.map((value) => {
          const { label, icon: Icon } = VIEW_META[value];
          return (
            <TabsTrigger key={value} value={value} className="flex-1 gap-1.5">
              <Icon aria-hidden="true" strokeWidth={1.75} className="size-4" />
              <span className="sr-only sm:not-sr-only">{label}</span>
            </TabsTrigger>
          );
        })}
      </TabsList>
    </Tabs>
  );
}
