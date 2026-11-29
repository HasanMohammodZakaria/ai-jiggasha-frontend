"use client";

import {
  EllipsisVertical,
  Folder,
  FolderOpen,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { ConfirmDialog } from "../../../components/shared/confirm-dialog";
import { PanelError } from "../../../components/shared/panel-error";
import { Button } from "../../../components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../../../components/ui/dropdown-menu";
import { Skeleton } from "../../../components/ui/skeleton";
import { getErrorMessage } from "../../../lib/api/errors";
import { cn } from "../../../lib/utils";
import type { Subject } from "../../../types/subject";
import { useDashboardParams } from "../../dashboard/use-dashboard-params";
import { useDeleteSubject, useSubjects } from "../queries";
import { SubjectFormDialog } from "./subject-form-dialog";

const ROW_BASE =
  "flex min-h-11 min-w-0 flex-1 items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm lg:min-h-9";

export function SubjectList() {
  const { subjectId, setSubjectId } = useDashboardParams();
  const subjects = useSubjects();
  const deleteSubject = useDeleteSubject();

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Subject | null>(null);
  const [deleting, setDeleting] = useState<Subject | null>(null);

  function openCreate() {
    setEditing(null);
    setFormOpen(true);
  }

  function openEdit(subject: Subject) {
    setEditing(subject);
    setFormOpen(true);
  }

  function confirmDelete() {
    if (!deleting) return;
    const target = deleting;
    deleteSubject.mutate(target.id, {
      onSuccess: () => {
        toast.success("Subject deleted. Its documents were kept.");
        if (subjectId === target.id) setSubjectId(null);
        setDeleting(null);
      },
      onError: (error) =>
        toast.error(
          getErrorMessage(
            error,
            "Could not delete the subject. Please try again.",
          ),
        ),
    });
  }

  return (
    <section aria-labelledby="subjects-heading" className="space-y-2">
      <div className="flex items-center justify-between">
        <h3 id="subjects-heading" className="text-sm font-medium">
          Subjects
        </h3>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="size-11 lg:size-8"
          aria-label="New subject"
          onClick={openCreate}
        >
          <Plus aria-hidden="true" strokeWidth={1.75} className="size-4" />
        </Button>
      </div>

      {subjects.isPending ? (
        <div
          className="space-y-1.5"
          aria-busy="true"
          aria-label="Loading subjects"
        >
          <Skeleton className="h-9 w-full rounded-md" />
          <Skeleton className="h-9 w-full rounded-md" />
        </div>
      ) : subjects.isError ? (
        <PanelError
          message={getErrorMessage(
            subjects.error,
            "Could not load your subjects.",
          )}
          onRetry={() => void subjects.refetch()}
        />
      ) : (
        <ul className="max-h-56 space-y-0.5 overflow-y-auto">
          <li className="flex items-center">
            <button
              type="button"
              aria-pressed={subjectId === null}
              onClick={() => setSubjectId(null)}
              className={cn(
                ROW_BASE,
                subjectId === null
                  ? "bg-accent-soft font-medium"
                  : "hover:bg-surface-hover",
              )}
            >
              <FolderOpen
                aria-hidden="true"
                strokeWidth={1.75}
                className="size-4 shrink-0"
              />
              <span className="truncate">All documents</span>
            </button>
          </li>

          {subjects.data.map((subject) => (
            <li key={subject.id} className="flex items-center gap-0.5">
              <button
                type="button"
                aria-pressed={subjectId === subject.id}
                onClick={() => setSubjectId(subject.id)}
                className={cn(
                  ROW_BASE,
                  subjectId === subject.id
                    ? "bg-accent-soft font-medium"
                    : "hover:bg-surface-hover",
                )}
              >
                <Folder
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="size-4 shrink-0"
                />
                <span dir="auto" className="min-w-0 flex-1 truncate">
                  {subject.name}
                </span>
                <span className="shrink-0 text-xs text-muted-foreground">
                  {subject.documentCount}
                </span>
              </button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="size-11 shrink-0 lg:size-8"
                    aria-label={`Actions for ${subject.name}`}
                  >
                    <EllipsisVertical
                      aria-hidden="true"
                      strokeWidth={1.75}
                      className="size-4"
                    />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onSelect={() => openEdit(subject)}>
                    <Pencil
                      aria-hidden="true"
                      strokeWidth={1.75}
                      className="size-4"
                    />
                    Edit
                  </DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => setDeleting(subject)}>
                    <Trash2
                      aria-hidden="true"
                      strokeWidth={1.75}
                      className="size-4"
                    />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </li>
          ))}

          {subjects.data.length === 0 ? (
            <li className="px-2 py-2 text-xs text-muted-foreground">
              No subjects yet. Create one to group your notes.
            </li>
          ) : null}
        </ul>
      )}

      <SubjectFormDialog
        open={formOpen}
        onOpenChange={setFormOpen}
        subject={editing}
      />

      <ConfirmDialog
        open={deleting !== null}
        onOpenChange={(open) => {
          if (!open) setDeleting(null);
        }}
        title={deleting ? `Delete "${deleting.name}"?` : "Delete subject?"}
        description="The documents in this subject are kept and move to no subject. Chats scoped to this subject lose that scope."
        confirmLabel="Delete subject"
        pendingLabel="Deleting…"
        destructive
        isPending={deleteSubject.isPending}
        onConfirm={confirmDelete}
      />
    </section>
  );
}
