"use client";

import { Separator } from "../../../components/ui/separator";
import { DocumentList } from "../../documents/components/document-list";
import { SubjectList } from "../../subjects/components/subject-list";

/** Library tab: subjects on top, the documents of the selected subject below. */
export function LibraryTab() {
  return (
    <div className="space-y-4 p-3">
      <SubjectList />
      <Separator />
      <DocumentList />
    </div>
  );
}
