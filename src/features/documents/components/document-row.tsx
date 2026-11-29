"use client";

import {
  EllipsisVertical,
  ExternalLink,
  FileText,
  Pencil,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { ConfirmDialog } from "../../../components/shared/confirm-dialog";
import { StatusBadge } from "../../../components/shared/status-badge";
import { Button } from "../../../components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../../../components/ui/dropdown-menu";
import { getErrorMessage } from "../../../lib/api/errors";
import { formatFileSize, formatLanguage } from "../../../lib/format";
import { cn } from "../../../lib/utils";
import type { StudyDocument } from "../../../types/document";
import { useDeleteDocument, useDocumentDownloadLink } from "../queries";
import { EditDocumentDialog } from "./edit-document-dialog";

type DocumentRowProps = {
  item: StudyDocument;
  isActive: boolean;
  onSelect: (item: StudyDocument) => void;
  onDeleted: (item: StudyDocument) => void;
};

function buildMeta(item: StudyDocument): string {
  const parts: string[] = [item.fileType, formatFileSize(item.sizeBytes)];
  if (item.pageCount !== null) {
    parts.push(`${item.pageCount} ${item.pageCount === 1 ? "page" : "pages"}`);
  } else if (item.fileType === "DOCX") {
    parts.push("section-based");
  }
  if (item.language) {
    parts.push(formatLanguage(item.language));
  }
  return parts.join(" · ");
}

function openInNewTab(url: string) {
  const link = window.document.createElement("a");
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  window.document.body.appendChild(link);
  link.click();
  link.remove();
}

export function DocumentRow({
  item,
  isActive,
  onSelect,
  onDeleted,
}: DocumentRowProps) {
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const deleteDocument = useDeleteDocument();
  const downloadLink = useDocumentDownloadLink();

  const isReady = item.status === "READY";

  function handleOpenFile() {
    downloadLink.mutate(item.id, {
      onSuccess: (result) => openInNewTab(result.url),
      onError: (error) =>
        toast.error(
          getErrorMessage(error, "Could not open the file. Please try again."),
        ),
    });
  }

  function handleDelete() {
    deleteDocument.mutate(item.id, {
      onSuccess: () => {
        toast.success("Document deleted");
        setDeleteOpen(false);
        onDeleted(item);
      },
      onError: (error) =>
        toast.error(
          getErrorMessage(
            error,
            "Could not delete the document. Please try again.",
          ),
        ),
    });
  }

  return (
    <li
      className={cn(
        "rounded-lg border p-2.5",
        isActive ? "border-primary bg-accent-soft" : "border-border bg-surface",
      )}
    >
      <div className="flex items-start gap-1">
        <button
          type="button"
          disabled={!isReady}
          aria-pressed={isReady ? isActive : undefined}
          onClick={() => onSelect(item)}
          className="flex min-w-0 flex-1 items-start gap-2 rounded-md text-left disabled:cursor-default"
        >
          <FileText
            aria-hidden="true"
            strokeWidth={1.75}
            className="mt-0.5 size-4 shrink-0 text-muted-foreground"
          />
          <span className="min-w-0 flex-1">
            <span dir="auto" className="block truncate text-sm font-medium">
              {item.title}
            </span>
            <span className="block text-xs text-muted-foreground">
              {buildMeta(item)}
            </span>
          </span>
        </button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="-my-1 size-11 shrink-0 lg:size-8"
              aria-label={`Actions for ${item.title}`}
            >
              <EllipsisVertical
                aria-hidden="true"
                strokeWidth={1.75}
                className="size-4"
              />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onSelect={() => setEditOpen(true)}>
              <Pencil
                aria-hidden="true"
                strokeWidth={1.75}
                className="size-4"
              />
              Rename or move
            </DropdownMenuItem>
            <DropdownMenuItem
              onSelect={handleOpenFile}
              disabled={downloadLink.isPending}
            >
              <ExternalLink
                aria-hidden="true"
                strokeWidth={1.75}
                className="size-4"
              />
              Open file
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => setDeleteOpen(true)}>
              <Trash2
                aria-hidden="true"
                strokeWidth={1.75}
                className="size-4"
              />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="mt-2 space-y-1 pl-6">
        <StatusBadge status={item.status} />
        {item.errorMessage && item.status !== "READY" ? (
          <p
            className={cn(
              "text-xs",
              item.status === "FAILED"
                ? "text-destructive"
                : "text-muted-foreground",
            )}
          >
            {item.errorMessage}
          </p>
        ) : null}
      </div>

      <EditDocumentDialog
        open={editOpen}
        onOpenChange={setEditOpen}
        item={item}
      />

      <ConfirmDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title={`Delete "${item.title}"?`}
        description="The file and its index are removed. Old chats keep their answers, but their sources lose the link to this document."
        confirmLabel="Delete document"
        pendingLabel="Deleting…"
        destructive
        isPending={deleteDocument.isPending}
        onConfirm={handleDelete}
      />
    </li>
  );
}
