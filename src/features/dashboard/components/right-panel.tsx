"use client";

import { BookMarked } from "lucide-react";

import { EmptyState } from "../../../components/shared/empty-state";

/** Sources inspector. Placeholder until step 3D. */
export function RightPanel() {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="min-h-0 flex-1 overflow-y-auto p-3">
        <EmptyState
          icon={BookMarked}
          title="No source selected"
          description="Select a citation to see where an answer came from."
        />
      </div>
    </div>
  );
}
