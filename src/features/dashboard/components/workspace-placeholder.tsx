"use client";

import { ChatView } from "../../conversations/components/chat-view";
import { FlashcardsView } from "../../study/flashcards/components/flashcards-view";
import { QuizzesView } from "../../study/quizzes/components/quizzes-view";
import { SummariesView } from "../../study/summaries/components/summaries-view";
import { useDashboardParams } from "../use-dashboard-params";
import { ViewSwitch } from "./view-switch";

/** Centre zone: the view switch and the active view. */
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
              <QuizzesView />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
