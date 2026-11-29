"use client";

import { EmptyState } from "../../../components/shared/empty-state";
import { ChatView } from "../../conversations/components/chat-view";
import { SummariesView } from "../../study/summaries/components/summaries-view";
import {
  useDashboardParams,
  type DashboardView,
} from "../use-dashboard-params";
import { ViewSwitch, VIEW_META } from "./view-switch";

const PLACEHOLDER_TEXT: Record<
  Exclude<DashboardView, "chat" | "summaries">,
  string
> = {
  flashcards: "Study flashcards made from your notes. Coming in the next step.",
  quizzes:
    "Test yourself with quizzes from your notes. Coming in the next step.",
};

/** Centre zone: the view switch and the active view. Flashcards and quizzes come in 4B and 4C. */
export function WorkspacePlaceholder() {
  const { view } = useDashboardParams();

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="border-b border-border px-3 py-2 sm:px-6">
        <div className="mx-auto w-full max-w-3xl">
          <ViewSwitch />
        </div>
      </div>

      {view === "chat" ? (
        <ChatView />
      ) : (
        <div className="min-h-0 flex-1 overflow-y-auto px-3 py-6 sm:px-6">
          <div className="mx-auto w-full max-w-3xl">
            {view === "summaries" ? (
              <SummariesView />
            ) : (
              <EmptyState
                icon={VIEW_META[view].icon}
                title={VIEW_META[view].label}
                description={PLACEHOLDER_TEXT[view]}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
