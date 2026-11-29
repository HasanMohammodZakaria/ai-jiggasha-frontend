"use client";

import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "../../../components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../../../components/ui/dialog";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../components/ui/select";
import { getErrorMessage } from "../../../lib/api/errors";
import { LIMITS } from "../../../lib/constants";
import type { StudyDocument } from "../../../types/document";
import { useSubjects } from "../../subjects/queries";
import { useUpdateDocument } from "../queries";

const NO_SUBJECT = "none";

type EditDocumentDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  item: StudyDocument;
};

/** Rename a document and move it to another subject (or to none). */
export function EditDocumentDialog({
  open,
  onOpenChange,
  item,
}: EditDocumentDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit document</DialogTitle>
          <DialogDescription>
            Change the title or move it to another subject.
          </DialogDescription>
        </DialogHeader>
        <EditForm item={item} onDone={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}

function EditForm({
  item,
  onDone,
}: {
  item: StudyDocument;
  onDone: () => void;
}) {
  const update = useUpdateDocument();
  const subjects = useSubjects();

  const [title, setTitle] = useState(item.title);
  const [subjectValue, setSubjectValue] = useState(
    item.subjectId ?? NO_SUBJECT,
  );
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmed = title.trim();
    if (trimmed.length === 0) {
      setError("Enter a title.");
      return;
    }
    if (trimmed.length > LIMITS.documentTitle.max) {
      setError(
        `The title can have at most ${LIMITS.documentTitle.max} characters.`,
      );
      return;
    }

    const nextSubjectId = subjectValue === NO_SUBJECT ? null : subjectValue;
    const input = {
      ...(trimmed !== item.title ? { title: trimmed } : {}),
      ...(nextSubjectId !== item.subjectId ? { subjectId: nextSubjectId } : {}),
    };

    if (Object.keys(input).length === 0) {
      onDone();
      return;
    }

    setError(null);
    update.mutate(
      { id: item.id, input },
      {
        onSuccess: () => {
          toast.success("Document updated");
          onDone();
        },
        onError: (mutationError) =>
          setError(
            getErrorMessage(mutationError, "Could not update the document."),
          ),
      },
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-4">
      <div className="grid gap-1.5">
        <Label htmlFor="edit-title">Title</Label>
        <Input
          id="edit-title"
          autoComplete="off"
          maxLength={LIMITS.documentTitle.max}
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
      </div>

      <div className="grid gap-1.5">
        <Label htmlFor="edit-subject">Subject</Label>
        <Select value={subjectValue} onValueChange={setSubjectValue}>
          <SelectTrigger id="edit-subject" className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={NO_SUBJECT}>No subject</SelectItem>
            {(subjects.data ?? []).map((subject) => (
              <SelectItem key={subject.id} value={subject.id}>
                {subject.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {error ? (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      ) : null}

      <DialogFooter>
        <Button
          type="button"
          variant="outline"
          disabled={update.isPending}
          onClick={onDone}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={update.isPending}>
          {update.isPending ? "Saving…" : "Save"}
        </Button>
      </DialogFooter>
    </form>
  );
}
