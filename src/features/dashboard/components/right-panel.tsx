"use client";

import { SourcesInspector } from "../../citations/components/sources-inspector";

/** Sources inspector, shown docked (xl and up) or inside the right drawer. */
export function RightPanel() {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <SourcesInspector />
    </div>
  );
}
