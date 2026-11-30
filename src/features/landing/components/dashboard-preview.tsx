import {
  BookMarked,
  ClipboardCheck,
  FileText,
  FolderOpen,
  Layers,
  MessageSquare,
  type LucideIcon,
} from "lucide-react";

import { StatusBadge } from "../../../components/shared/status-badge";
import { cn } from "../../../lib/utils";
import type { DocumentStatus } from "../../../types/document";
import { MockWindow } from "./mock-window";
import { ChatPreview, SourcePreview } from "./previews";

const VIEWS: { label: string; icon: LucideIcon }[] = [
  { label: "Chat", icon: MessageSquare },
  { label: "Summaries", icon: BookMarked },
  { label: "Flashcards", icon: Layers },
  { label: "Quizzes", icon: ClipboardCheck },
];

const DOCS: { title: string; status: DocumentStatus; active: boolean }[] = [
  { title: "Photosynthesis notes", status: "READY", active: true },
  { title: "Cell biology", status: "READY", active: false },
  { title: "Lecture 5 handout", status: "PROCESSING", active: false },
];

/** The study workspace as a static illustration: library, chat and sources side by side. */
export function DashboardPreview({ className }: { className?: string }) {
  return (
    <MockWindow title="Jiggasha · Study workspace" className={className}>
      <div className="grid md:grid-cols-[12rem_minmax(0,1fr)] lg:grid-cols-[12rem_minmax(0,1fr)_15rem]">
        <aside className="hidden space-y-3 border-r border-border bg-sidebar p-3 md:block">
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-surface-hover p-1 text-xs">
            <span className="flex items-center justify-center gap-1.5 rounded-md bg-surface py-1.5 font-medium">
              <FolderOpen
                aria-hidden="true"
                strokeWidth={1.75}
                className="size-3.5"
              />
              Library
            </span>
            <span className="flex items-center justify-center gap-1.5 py-1.5 text-muted-foreground">
              <MessageSquare
                aria-hidden="true"
                strokeWidth={1.75}
                className="size-3.5"
              />
              Chats
            </span>
          </div>
          <p className="px-1 text-xs font-medium">Documents</p>
          <ul className="space-y-1.5">
            {DOCS.map((doc) => (
              <li
                key={doc.title}
                className={cn(
                  "space-y-1.5 rounded-md border p-2",
                  doc.active
                    ? "border-primary bg-accent-soft"
                    : "border-border bg-surface",
                )}
              >
                <p className="flex items-center gap-1.5 text-xs font-medium">
                  <FileText
                    aria-hidden="true"
                    strokeWidth={1.75}
                    className="size-3.5 shrink-0 text-muted-foreground"
                  />
                  <span className="truncate">{doc.title}</span>
                </p>
                <StatusBadge status={doc.status} />
              </li>
            ))}
          </ul>
        </aside>

        <div className="min-w-0">
          <div className="border-b border-border p-2">
            <div className="grid grid-cols-4 gap-1 rounded-lg bg-surface-hover p-1 text-xs">
              {VIEWS.map(({ label, icon: Icon }, index) => (
                <span
                  key={label}
                  className={cn(
                    "flex items-center justify-center gap-1.5 rounded-md py-1.5",
                    index === 0
                      ? "bg-surface font-medium"
                      : "text-muted-foreground",
                  )}
                >
                  <Icon
                    aria-hidden="true"
                    strokeWidth={1.75}
                    className="size-3.5"
                  />
                  <span className="hidden sm:inline">{label}</span>
                </span>
              ))}
            </div>
          </div>
          <ChatPreview withBangla />
        </div>

        <aside className="hidden border-l border-border bg-sidebar p-3 lg:block">
          <p className="mb-2 text-xs font-medium">Sources</p>
          <SourcePreview />
        </aside>
      </div>
    </MockWindow>
  );
}
