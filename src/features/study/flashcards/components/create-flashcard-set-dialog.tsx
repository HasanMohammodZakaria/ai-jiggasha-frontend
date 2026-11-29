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
import { Input } from "../../../../components/ui/input";
import { Label } from "../../../../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../../components/ui/select";
import { DOCUMENT_PICKER_LIMIT } from "../../../../lib/constants";
import { useDashboardParams } from "../../../dashboard/use-dashboard-params";
import { useDocuments } from "../../../documents/queries";
//import { getGenerationErrorInfo, type GenerationErrorInfo } from "../../errors";
import { FLASHCARD_COUNT } from "../limits";
import { useCreateFlashcardSet } from "../queries";
import { GenerationErrorInfo, getGenerationErrorInfo } from "../../error";

type CreateFlashcardSetDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function CreateFlashcardSetDialog({
  open,
  onOpenChange,
}: CreateFlashcardSetDialogProps) {
  const create = useCreateFlashcardSet();

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        // Closing while the cards are being written would hide the result.
        if (!create.isPending) onOpenChange(next);
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>New flashcard set</DialogTitle>
          <DialogDescription>
            Pick a ready document and how many cards to create.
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
  create: ReturnType<typeof useCreateFlashcardSet>;
  onDone: () => void;
}) {
  const { docId, setItemId } = useDashboardParams();
  const readyDocuments = useDocuments({
    status: "READY",
    limit: DOCUMENT_PICKER_LIMIT,
  });
  const documents = readyDocuments.data?.documents ?? [];

  const [selectedDoc, setSelectedDoc] = useState(docId ?? "");
  const [countText, setCountText] = useState(String(FLASHCARD_COUNT.initial));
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
    const count = Number(countText);
    if (
      !Number.isInteger(count) ||
      count < FLASHCARD_COUNT.min ||
      count > FLASHCARD_COUNT.max
    ) {
      setError({
        kind: "other",
        message: `Enter a whole number from ${FLASHCARD_COUNT.min} to ${FLASHCARD_COUNT.max}.`,
      });
      return;
    }

    setError(null);
    try {
      const set = await create.mutateAsync({
        documentId: documentValue,
        count,
      });
      toast.success("Flashcard set created");
      onDone();
      setItemId(set.id);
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
        <Label htmlFor="flashcards-document">Document</Label>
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
            <SelectTrigger id="flashcards-document" className="w-full">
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

      <div className="grid gap-1.5">
        <Label htmlFor="flashcards-count">
          Number of cards ({FLASHCARD_COUNT.min} to {FLASHCARD_COUNT.max})
        </Label>
        <Input
          id="flashcards-count"
          type="number"
          inputMode="numeric"
          min={FLASHCARD_COUNT.min}
          max={FLASHCARD_COUNT.max}
          value={countText}
          disabled={isGenerating}
          onChange={(event) => setCountText(event.target.value)}
        />
      </div>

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
          Writing your flashcards. This can take up to 30 seconds.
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
