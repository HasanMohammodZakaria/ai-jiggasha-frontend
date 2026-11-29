"use client";

import { BookMarked } from "lucide-react";

import { EmptyState } from "../../../components/shared/empty-state";
import { useConversation } from "../../conversations/queries";
import { useDashboardUi } from "../../dashboard/dashboard-context";
import { useDashboardParams } from "../../dashboard/use-dashboard-params";
import { SourceCard } from "./source-card";

/** Lists the sources of the message whose citation was selected. */
export function SourcesInspector() {
  const { chatId } = useDashboardParams();
  const { activeCitation, openSource } = useDashboardUi();
  const conversation = useConversation(chatId);

  const message = activeCitation
    ? conversation.data?.messages.find(
        (item) => item.id === activeCitation.messageId,
      )
    : undefined;

  if (!activeCitation || !message || message.sources.length === 0) {
    return (
      <div className="min-h-0 flex-1 overflow-y-auto p-3">
        <EmptyState
          icon={BookMarked}
          title="No source selected"
          description="Select a citation to see where an answer came from."
        />
      </div>
    );
  }

  return (
    <div className="min-h-0 flex-1 overflow-y-auto p-3">
      <ul className="space-y-2">
        {message.sources.map((source, position) => (
          <SourceCard
            key={source.id}
            source={source}
            index={position + 1}
            active={source.id === activeCitation.sourceId}
            onSelect={() => openSource(message.id, source.id)}
          />
        ))}
      </ul>
    </div>
  );
}
