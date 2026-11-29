"use client";

import { EmptyState } from "../../../components/shared/empty-state";
import { ChatView } from "../../conversations/components/chat-view";
import { FlashcardsView } from "../../study/flashcards/components/flashcards-view";
import { SummariesView } from "../../study/summaries/components/summaries-view";
import { useDashboardParams } from "../use-dashboard-params";
import { ViewSwitch, VIEW_META } from "./view-switch";

/** Centre zone: the view switch and the active view. Quizzes come in 4C. */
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
            ) : view === "flashcards" ? (
              <FlashcardsView />
            ) : (
              <EmptyState
                icon={VIEW_META[view].icon}
                title={VIEW_META[view].label}
                description="Test yourself with quizzes from your notes. Coming in the next step."
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
