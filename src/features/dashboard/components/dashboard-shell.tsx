"use client";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "../../../components/ui/sheet";
import { DocumentStatusWatcher } from "../../documents/components/document-status-watcher";
import { useDashboardUi } from "../dashboard-context";
import { AppHeader } from "./app-header";
import { LeftPanel } from "./left-panel";
import { RightPanel } from "./right-panel";
import { WorkspacePlaceholder } from "./workspace-placeholder";

/** Slow open (about 300ms), quicker close (about 200ms), see section 3.4. */
const DRAWER_MOTION =
  "gap-0 p-0 data-open:duration-300 data-closed:duration-200";

/**
 * Three zones (section 6.2). The outer shell is fixed to the viewport height so each
 * pane scrolls on its own. A panel is either docked or a drawer, never both, so its
 * content is mounted once.
 */
export function DashboardShell() {
  const {
    isLg,
    isXl,
    leftOpen,
    setLeftOpen,
    rightOpen,
    setRightOpen,
    rightCollapsed,
  } = useDashboardUi();

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-canvas">
      {/* Always mounted, so polling and "ready" toasts also work while the drawer is closed. */}
      <DocumentStatusWatcher />
      <AppHeader />

      <div className="flex min-h-0 flex-1">
        {isLg ? (
          <aside
            aria-label="Library and chats"
            className="flex w-72 shrink-0 flex-col border-r border-border bg-sidebar xl:w-80"
          >
            <LeftPanel />
          </aside>
        ) : (
          <Sheet open={leftOpen} onOpenChange={setLeftOpen}>
            <SheetContent
              side="left"
              className={`${DRAWER_MOTION} bg-sidebar data-[side=left]:w-[85vw]`}
            >
              <SheetHeader className="border-b border-border pr-12">
                <SheetTitle>Library and chats</SheetTitle>
                <SheetDescription className="sr-only">
                  Your subjects, documents and conversations.
                </SheetDescription>
              </SheetHeader>
              <div className="min-h-0 flex-1">
                <LeftPanel />
              </div>
            </SheetContent>
          </Sheet>
        )}

        <main className="flex min-w-0 flex-1 flex-col">
          <WorkspacePlaceholder />
        </main>

        {isXl ? (
          rightCollapsed ? null : (
            <aside
              aria-label="Sources"
              className="flex w-88 shrink-0 flex-col border-l border-border bg-sidebar"
            >
              <div className="border-b border-border px-4 py-3">
                <h2 className="text-sm font-medium">Sources</h2>
              </div>
              <RightPanel />
            </aside>
          )
        ) : (
          <Sheet open={rightOpen} onOpenChange={setRightOpen}>
            <SheetContent
              side="right"
              className={`${DRAWER_MOTION} bg-sidebar data-[side=right]:w-[90vw]`}
            >
              <SheetHeader className="border-b border-border pr-12">
                <SheetTitle>Sources</SheetTitle>
                <SheetDescription className="sr-only">
                  Where the selected answer came from in your notes.
                </SheetDescription>
              </SheetHeader>
              <div className="min-h-0 flex-1">
                <RightPanel />
              </div>
            </SheetContent>
          </Sheet>
        )}
      </div>
    </div>
  );
}
