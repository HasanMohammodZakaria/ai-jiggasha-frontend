"use client";

import { FolderOpen, MessageSquare } from "lucide-react";

import { EmptyState } from "../../../components/shared/empty-state";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../../../components/ui/tabs";

/** Library (subjects and documents) and Chats. Placeholder content until steps 3C and 3D. */
export function LeftPanel() {
  return (
    <Tabs defaultValue="library" className="flex h-full min-h-0 flex-col gap-0">
      <div className="border-b border-border p-3">
        <TabsList className="h-10 w-full">
          <TabsTrigger value="library" className="flex-1 gap-1.5">
            <FolderOpen
              aria-hidden="true"
              strokeWidth={1.75}
              className="size-4"
            />
            Library
          </TabsTrigger>
          <TabsTrigger value="chats" className="flex-1 gap-1.5">
            <MessageSquare
              aria-hidden="true"
              strokeWidth={1.75}
              className="size-4"
            />
            Chats
          </TabsTrigger>
        </TabsList>
      </div>

      <TabsContent
        value="library"
        className="min-h-0 flex-1 overflow-y-auto p-3"
      >
        <EmptyState
          icon={FolderOpen}
          title="Your library"
          description="Subjects and uploaded notes will appear here."
        />
      </TabsContent>
      <TabsContent value="chats" className="min-h-0 flex-1 overflow-y-auto p-3">
        <EmptyState
          icon={MessageSquare}
          title="Your chats"
          description="Past conversations will appear here."
        />
      </TabsContent>
    </Tabs>
  );
}
