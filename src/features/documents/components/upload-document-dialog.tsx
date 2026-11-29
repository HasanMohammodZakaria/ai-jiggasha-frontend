"use client";

import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { FileDropzone } from "../../../components/shared/file-dropzone";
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
import { Progress } from "../../../components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../components/ui/select";
import { DOCUMENT_ACCEPT, LIMITS } from "../../../lib/constants";
import { useDashboardParams } from "../../dashboard/use-dashboard-params";
import { useSubjects } from "../../subjects/queries";
import {
  getDocumentUploadErrorMessage,
  getExistingDocumentId,
} from "../errors";
import { useUploadDocument } from "../queries";
import { validateDocumentFile } from "../validation";

/** Radix Select cannot use an empty string as a value. */
const NO_SUBJECT = "none";

type UploadDocumentDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Subject preselected in the form, usually the active filter. */
  defaultSubjectId: string | null;
};

export function UploadDocumentDialog({
  open,
  onOpenChange,
  defaultSubjectId,
}: UploadDocumentDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Upload a document</DialogTitle>
          <DialogDescription>
            PDF or DOCX, up to {LIMITS.documentMaxMb} MB. Text-based files only,
            scanned documents are not supported yet.
          </DialogDescription>
        </DialogHeader>
        <UploadForm
          defaultSubjectId={defaultSubjectId}
          onDone={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
}

function UploadForm({
  defaultSubjectId,
  onDone,
}: {
  defaultSubjectId: string | null;
  onDone: () => void;
}) {
  const { setParams } = useDashboardParams();
  const upload = useUploadDocument();
  const subjects = useSubjects();

  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [subjectValue, setSubjectValue] = useState(
    defaultSubjectId ?? NO_SUBJECT,
  );
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  /** Set when the server says this file was uploaded before (DOCUMENT_ALREADY_EXISTS). */
  const [existingId, setExistingId] = useState<string | null>(null);

  const isUploading = upload.isPending;

  function handleFileSelected(selected: File) {
    setExistingId(null);
    const problem = validateDocumentFile(selected);
    if (problem) {
      setFile(null);
      setError(problem);
      return;
    }
    setError(null);
    setFile(selected);
  }

  function handleSelectExisting(id: string) {
    // The subject filter is cleared so the existing document is not hidden by it.
    setParams({ doc: id, subject: null });
    toast.success("Selected your existing document");
    onDone();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!file) {
      setError("Choose a PDF or DOCX file.");
      return;
    }
    const trimmedTitle = title.trim();
    if (trimmedTitle.length > LIMITS.documentTitle.max) {
      setError(
        `The title can have at most ${LIMITS.documentTitle.max} characters.`,
      );
      return;
    }

    setError(null);
    setExistingId(null);
    setProgress(0);

    try {
      await upload.mutateAsync({
        input: {
          file,
          title: trimmedTitle || undefined,
          subjectId: subjectValue === NO_SUBJECT ? null : subjectValue,
        },
        onProgress: setProgress,
      });
      toast.success("Upload complete. Processing has started.");
      onDone();
    } catch (uploadError) {
      setProgress(null);
      setError(getDocumentUploadErrorMessage(uploadError));
      setExistingId(getExistingDocumentId(uploadError));
    }
  }

  return (
    <form
      onSubmit={(event) => void handleSubmit(event)}
      noValidate
      className="grid gap-4"
    >
      <FileDropzone
        file={file}
        accept={DOCUMENT_ACCEPT}
        hint="PDF or DOCX"
        disabled={isUploading}
        invalid={error !== null}
        onFileSelected={handleFileSelected}
      />

      <div className="grid gap-1.5">
        <Label htmlFor="upload-title">Title (optional)</Label>
        <Input
          id="upload-title"
          autoComplete="off"
          maxLength={LIMITS.documentTitle.max}
          placeholder="Defaults to the file name"
          value={title}
          disabled={isUploading}
          onChange={(event) => setTitle(event.target.value)}
        />
      </div>

      <div className="grid gap-1.5">
        <Label htmlFor="upload-subject">Subject (optional)</Label>
        <Select
          value={subjectValue}
          onValueChange={setSubjectValue}
          disabled={isUploading}
        >
          <SelectTrigger id="upload-subject" className="w-full">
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

      <p className="text-xs text-muted-foreground">
        Your notes are sent to third-party AI services for processing.
      </p>

      {progress !== null ? (
        <div className="grid gap-1.5" aria-live="polite">
          <Progress value={progress} aria-label="Upload progress" />
          <p className="text-xs text-muted-foreground">
            {progress < 100 ? `Uploading… ${progress}%` : "Finishing upload…"}
          </p>
        </div>
      ) : null}

      {error ? (
        <div role="alert" className="grid gap-2">
          <p className="text-sm text-destructive">{error}</p>
          {existingId ? (
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="w-fit"
              onClick={() => handleSelectExisting(existingId)}
            >
              Select the existing document
            </Button>
          ) : null}
        </div>
      ) : null}

      <DialogFooter>
        <Button
          type="button"
          variant="outline"
          disabled={isUploading}
          onClick={onDone}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={isUploading || !file}>
          {isUploading ? "Uploading…" : "Upload"}
        </Button>
      </DialogFooter>
    </form>
  );
}
