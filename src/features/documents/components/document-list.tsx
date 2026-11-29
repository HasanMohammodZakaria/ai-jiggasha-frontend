"use client";

import { ChevronLeft, ChevronRight, FileText, Upload } from "lucide-react";
import { useState } from "react";

import { EmptyState } from "../../../components/shared/empty-state";
import { PanelError } from "../../../components/shared/panel-error";
import { Button } from "../../../components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../components/ui/select";
import { Skeleton } from "../../../components/ui/skeleton";
import { getErrorMessage } from "../../../lib/api/errors";
import type { DocumentStatus } from "../../../types/document";
import { useDashboardParams } from "../../dashboard/use-dashboard-params";
import { useSubjects } from "../../subjects/queries";
import { useDocuments } from "../queries";
import { DocumentRow } from "./document-row";
import { UploadDocumentDialog } from "./upload-document-dialog";

type StatusFilter = "ALL" | DocumentStatus;

const STATUS_OPTIONS: { value: StatusFilter; label: string }[] = [
  { value: "ALL", label: "All statuses" },
  { value: "READY", label: "Ready" },
  { value: "PROCESSING", label: "Processing" },
  { value: "FAILED", label: "Failed" },
];

export function DocumentList() {
  const { subjectId, docId, setDocId } = useDashboardParams();
  const subjects = useSubjects();

  const [uploadOpen, setUploadOpen] = useState(false);
  const [status, setStatus] = useState<StatusFilter>("ALL");
  const [pageState, setPageState] = useState({ key: "", page: 1 });

  // The page goes back to 1 whenever a filter changes, without needing an effect.
  const filterKey = `${subjectId ?? ""}|${status}`;
  const page = pageState.key === filterKey ? pageState.page : 1;

  const query = useDocuments({
    subjectId,
    status: status === "ALL" ? null : status,
    page,
  });

  const activeSubject = subjects.data?.find(
    (subject) => subject.id === subjectId,
  );
  const hasFilters = subjectId !== null || status !== "ALL";
  const totalPages = query.data
    ? Math.max(1, Math.ceil(query.data.total / query.data.limit))
    : 1;

  function goToPage(next: number) {
    setPageState({ key: filterKey, page: next });
  }

  return (
    <section aria-labelledby="documents-heading" className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <h3 id="documents-heading" className="text-sm font-medium">
            Documents
          </h3>
          {activeSubject ? (
            <p dir="auto" className="truncate text-xs text-muted-foreground">
              in {activeSubject.name}
            </p>
          ) : null}
        </div>
        <Button
          type="button"
          size="sm"
          className="h-11 lg:h-8"
          onClick={() => setUploadOpen(true)}
        >
          <Upload aria-hidden="true" strokeWidth={1.75} className="size-4" />
          Upload
        </Button>
      </div>

      <Select
        value={status}
        onValueChange={(value) => setStatus(value as StatusFilter)}
      >
        <SelectTrigger
          className="w-full"
          aria-label="Filter documents by status"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {STATUS_OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {query.isPending ? (
        <div
          className="space-y-2"
          aria-busy="true"
          aria-label="Loading documents"
        >
          <Skeleton className="h-20 w-full rounded-lg" />
          <Skeleton className="h-20 w-full rounded-lg" />
          <Skeleton className="h-20 w-full rounded-lg" />
        </div>
      ) : query.isError ? (
        <PanelError
          message={getErrorMessage(
            query.error,
            "Could not load your documents.",
          )}
          onRetry={() => void query.refetch()}
        />
      ) : query.data.documents.length === 0 ? (
        page > 1 ? (
          <EmptyState
            icon={FileText}
            title="No documents on this page"
            action={
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => goToPage(1)}
              >
                Back to first page
              </Button>
            }
          />
        ) : hasFilters ? (
          <EmptyState
            icon={FileText}
            title="No matching documents"
            description="Try another subject or status."
          />
        ) : (
          <EmptyState
            icon={FileText}
            title="No documents yet"
            description="Upload a PDF or DOCX file to start asking questions about your notes."
            action={
              <Button
                type="button"
                size="sm"
                onClick={() => setUploadOpen(true)}
              >
                <Upload
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="size-4"
                />
                Upload a document
              </Button>
            }
          />
        )
      ) : (
        <>
          <ul className="space-y-2">
            {query.data.documents.map((item) => (
              <DocumentRow
                key={item.id}
                item={item}
                isActive={docId === item.id}
                onSelect={(selected) =>
                  setDocId(docId === selected.id ? null : selected.id)
                }
                onDeleted={(deleted) => {
                  if (docId === deleted.id) setDocId(null);
                }}
              />
            ))}
          </ul>

          {totalPages > 1 ? (
            <nav
              aria-label="Document pages"
              className="flex items-center justify-between"
            >
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="size-11 lg:size-8"
                aria-label="Previous page"
                disabled={page <= 1}
                onClick={() => goToPage(page - 1)}
              >
                <ChevronLeft
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="size-4"
                />
              </Button>
              <span className="text-xs text-muted-foreground">
                Page {page} of {totalPages}
              </span>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="size-11 lg:size-8"
                aria-label="Next page"
                disabled={page >= totalPages}
                onClick={() => goToPage(page + 1)}
              >
                <ChevronRight
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="size-4"
                />
              </Button>
            </nav>
          ) : null}
        </>
      )}

      <UploadDocumentDialog
        open={uploadOpen}
        onOpenChange={setUploadOpen}
        defaultSubjectId={subjectId}
      />
    </section>
  );
}
