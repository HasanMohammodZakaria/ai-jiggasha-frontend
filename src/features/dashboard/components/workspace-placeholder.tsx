"use client";

import { EmptyState } from "../../../components/shared/empty-state";
import { ChatView } from "../../conversations/components/chat-view";
import {
  useDashboardParams,
  type DashboardView,
} from "../use-dashboard-params";
import { ViewSwitch, VIEW_META } from "./view-switch";

const PLACEHOLDER_TEXT: Record<Exclude<DashboardView, "chat">, string> = {
  summaries:
    "Generate and read summaries of your documents. Coming in the study tools step.",
  flashcards:
    "Study flashcards made from your notes. Coming in the study tools step.",
  quizzes:
    "Test yourself with quizzes from your notes. Coming in the study tools step.",
};

/** Centre zone: the view switch and the active view. Study views are filled in by step 4. */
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
            <EmptyState
              icon={VIEW_META[view].icon}
              title={VIEW_META[view].label}
              description={PLACEHOLDER_TEXT[view]}
            />
          </div>
        </div>
      )}
    </div>
  );
}
