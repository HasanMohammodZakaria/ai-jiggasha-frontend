"use client";

import { LoaderCircle } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "../../../../components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../../../../components/ui/dialog";
import { Label } from "../../../../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../../components/ui/select";
import { DOCUMENT_PICKER_LIMIT } from "../../../../lib/constants";
import type { SummaryLength } from "../../../../types/study";
import { useDashboardParams } from "../../../dashboard/use-dashboard-params";
import { useDocuments } from "../../../documents/queries";
//import { getGenerationErrorInfo, type GenerationErrorInfo } from "../../errors";
import { SUMMARY_LENGTHS } from "../lengths";
import { useCreateSummary } from "../queries";
import { GenerationErrorInfo, getGenerationErrorInfo } from "../../error";

type CreateSummaryDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function CreateSummaryDialog({
  open,
  onOpenChange,
}: CreateSummaryDialogProps) {
  const create = useCreateSummary();

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        // Closing while the summary is being written would hide the result.
        if (!create.isPending) onOpenChange(next);
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>New summary</DialogTitle>
          <DialogDescription>
            Pick a ready document and how long the summary should be.
          </DialogDescription>
        </DialogHeader>
        <CreateForm create={create} onDone={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}

function CreateForm({
  create,
  onDone,
}: {
  create: ReturnType<typeof useCreateSummary>;
  onDone: () => void;
}) {
  const { docId, setItemId } = useDashboardParams();
  const readyDocuments = useDocuments({
    status: "READY",
    limit: DOCUMENT_PICKER_LIMIT,
  });
  const documents = readyDocuments.data?.documents ?? [];

  const [selectedDoc, setSelectedDoc] = useState(docId ?? "");
  const [length, setLength] = useState<SummaryLength>("MEDIUM");
  const [error, setError] = useState<GenerationErrorInfo | null>(null);

  // The active document is only preselected when it is ready.
  const documentValue = documents.some((item) => item.id === selectedDoc)
    ? selectedDoc
    : "";
  const isGenerating = create.isPending;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!documentValue) {
      setError({ kind: "other", message: "Choose a document." });
      return;
    }

    setError(null);
    try {
      const summary = await create.mutateAsync({
        documentId: documentValue,
        length,
      });
      toast.success("Summary created");
      onDone();
      setItemId(summary.id);
    } catch (createError) {
      setError(getGenerationErrorInfo(createError));
    }
  }

  return (
    <form
      onSubmit={(event) => void handleSubmit(event)}
      noValidate
      className="grid gap-4"
    >
      <div className="grid gap-1.5">
        <Label htmlFor="summary-document">Document</Label>
        {documents.length === 0 && !readyDocuments.isPending ? (
          <p className="rounded-lg border border-border p-3 text-sm text-muted-foreground">
            No ready documents yet. Upload one in the library first.
          </p>
        ) : (
          <Select
            value={documentValue}
            onValueChange={setSelectedDoc}
            disabled={isGenerating}
          >
            <SelectTrigger id="summary-document" className="w-full">
              <SelectValue placeholder="Choose a document" />
            </SelectTrigger>
            <SelectContent>
              {documents.map((item) => (
                <SelectItem key={item.id} value={item.id}>
                  {item.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      </div>

      <fieldset className="grid gap-2" disabled={isGenerating}>
        <legend className="mb-1 text-sm font-medium">Length</legend>
        {SUMMARY_LENGTHS.map((option) => (
          <label
            key={option.value}
            className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-border p-2.5 has-checked:bg-accent-soft `has-checked:bg-accent-soft"
          >
            <input
              type="radio"
              name="summary-length"
              value={option.value}
              checked={length === option.value}
              onChange={() => setLength(option.value)}
              className="mt-1 size-4 accent-primary"
            />
            <span>
              <span className="block text-sm font-medium">{option.label}</span>
              <span className="block text-xs text-muted-foreground">
                {option.hint}
              </span>
            </span>
          </label>
        ))}
      </fieldset>

      {isGenerating ? (
        <div
          role="status"
          aria-live="polite"
          className="flex items-center gap-2 rounded-lg border border-border bg-surface p-3 text-sm text-muted-foreground"
        >
          <LoaderCircle
            aria-hidden="true"
            strokeWidth={1.75}
            className="size-4 shrink-0 animate-spin"
          />
          Writing your summary. This can take up to 30 seconds.
        </div>
      ) : null}

      {error ? (
        <p role="alert" className="text-sm text-destructive">
          {error.message}
        </p>
      ) : null}

      <DialogFooter>
        <Button
          type="button"
          variant="outline"
          disabled={isGenerating}
          onClick={onDone}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={isGenerating || documents.length === 0}>
          {isGenerating
            ? "Generating…"
            : error?.kind === "retry"
              ? "Try again"
              : "Generate"}
        </Button>
      </DialogFooter>
    </form>
  );
}
