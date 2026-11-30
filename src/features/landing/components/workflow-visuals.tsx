import type { ReactNode } from "react";

import {
  ChatPreview,
  CreatePreview,
  LibraryPreview,
  UploadPreview,
} from "./previews";

/** The example shown next to each step of /how-it-works, in the same order as WORKFLOW_STEPS. */
export const WORKFLOW_VISUALS: { title: string; node: ReactNode }[] = [
  { title: "Uploading a document", node: <UploadPreview /> },
  { title: "Creating study materials", node: <CreatePreview /> },
  { title: "Chatting with citations", node: <ChatPreview /> },
  { title: "Organising the library", node: <LibraryPreview /> },
];
