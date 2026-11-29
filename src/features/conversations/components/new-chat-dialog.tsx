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
import { DOCUMENT_PICKER_LIMIT, LIMITS } from "../../../lib/constants";
import type { ConversationScope } from "../../../types/conversation";
import { useDashboardUi } from "../../dashboard/dashboard-context";
import { useDashboardParams } from "../../dashboard/use-dashboard-params";
import { useDocuments } from "../../documents/queries";
import { useSubjects } from "../../subjects/queries";
import { useCreateConversation } from "../queries";

const SCOPE_OPTIONS: {
  value: ConversationScope;
  label: string;
  hint: string;
}[] = [
  { value: "ALL", label: "All my notes", hint: "Search every ready document." },
  {
    value: "SUBJECT",
    label: "One subject",
    hint: "Search the documents of one subject.",
  },
  {
    value: "DOCUMENTS",
    label: "Selected documents",
    hint: `Choose up to ${LIMITS.scopeDocumentsMax} documents.`,
  },
];

type NewChatDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function NewChatDialog({ open, onOpenChange }: NewChatDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-md">
        <DialogHeader>
          <DialogTitle>New chat</DialogTitle>
          <DialogDescription>
            Choose where answers are searched. This cannot be changed later.
          </DialogDescription>
        </DialogHeader>
        <NewChatForm onDone={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}

function NewChatForm({ onDone }: { onDone: () => void }) {
  const { subjectId: activeSubjectId, docId, setParams } = useDashboardParams();
  const { isLg, setLeftOpen } = useDashboardUi();
  const subjects = useSubjects();
  const readyDocuments = useDocuments({
    status: "READY",
    limit: DOCUMENT_PICKER_LIMIT,
  });
  const create = useCreateConversation();

  const [scope, setScope] = useState<ConversationScope>(
    docId ? "DOCUMENTS" : activeSubjectId ? "SUBJECT" : "ALL",
  );
  const [subjectValue, setSubjectValue] = useState(activeSubjectId ?? "");
  const [selectedDocs, setSelectedDocs] = useState<string[]>(
    docId ? [docId] : [],
  );
  const [title, setTitle] = useState("");
  const [error, setError] = useState<string | null>(null);

  const documents = readyDocuments.data?.documents ?? [];

  function toggleDocument(id: string, checked: boolean) {
    setSelectedDocs((current) => {
      if (!checked) return current.filter((item) => item !== id);
      if (current.includes(id) || current.length >= LIMITS.scopeDocumentsMax)
        return current;
      return [...current, id];
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (scope === "SUBJECT" && !subjectValue) {
      setError("Choose a subject.");
      return;
    }
    if (scope === "DOCUMENTS" && selectedDocs.length === 0) {
      setError("Select at least one document.");
      return;
    }
    const trimmedTitle = title.trim();
    if (trimmedTitle.length > LIMITS.conversationTitle.max) {
      setError(
        `The title can have at most ${LIMITS.conversationTitle.max} characters.`,
      );
      return;
    }

    setError(null);
    try {
      const conversation = await create.mutateAsync({
        ...(trimmedTitle ? { title: trimmedTitle } : {}),
        ...(scope === "SUBJECT" ? { subjectId: subjectValue } : {}),
        ...(scope === "DOCUMENTS" ? { documentIds: selectedDocs } : {}),
      });
      setParams({ chat: conversation.id, view: null, item: null });
      if (!isLg) setLeftOpen(false);
      toast.success("Chat created");
      onDone();
    } catch (createError) {
      setError(
        getErrorMessage(
          createError,
          "Could not create the chat. Please try again.",
        ),
      );
    }
  }

  return (
    <form
      onSubmit={(event) => void handleSubmit(event)}
      noValidate
      className="grid gap-4"
    >
      <fieldset className="grid gap-2">
        <legend className="mb-1 text-sm font-medium">Search in</legend>
        {SCOPE_OPTIONS.map((option) => (
          <label
            key={option.value}
            className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-border p-2.5 has-checked:border-primary has-checked:bg-accent-soft"
          >
            <input
              type="radio"
              name="chat-scope"
              value={option.value}
              checked={scope === option.value}
              onChange={() => setScope(option.value)}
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

      {scope === "SUBJECT" ? (
        <div className="grid gap-1.5">
          <Label htmlFor="chat-subject">Subject</Label>
          <Select value={subjectValue} onValueChange={setSubjectValue}>
            <SelectTrigger id="chat-subject" className="w-full">
              <SelectValue placeholder="Choose a subject" />
            </SelectTrigger>
            <SelectContent>
              {(subjects.data ?? []).map((subject) => (
                <SelectItem key={subject.id} value={subject.id}>
                  {subject.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {subjects.data?.length === 0 ? (
            <p className="text-xs text-muted-foreground">
              You have no subjects yet.
            </p>
          ) : null}
        </div>
      ) : null}

      {scope === "DOCUMENTS" ? (
        <div className="grid gap-1.5">
          <span className="text-sm font-medium">
            Documents ({selectedDocs.length}/{LIMITS.scopeDocumentsMax})
          </span>
          {documents.length === 0 ? (
            <p className="rounded-lg border border-border p-3 text-sm text-muted-foreground">
              {readyDocuments.isPending
                ? "Loading documents…"
                : "No ready documents yet. Upload one in the library first."}
            </p>
          ) : (
            <ul className="max-h-48 space-y-1 overflow-y-auto rounded-lg border border-border p-1">
              {documents.map((item) => {
                const checked = selectedDocs.includes(item.id);
                const limitReached =
                  !checked && selectedDocs.length >= LIMITS.scopeDocumentsMax;
                return (
                  <li key={item.id}>
                    <label className="flex min-h-11 cursor-pointer items-center gap-2.5 rounded-md px-2 py-1.5 hover:bg-surface-hover">
                      <input
                        type="checkbox"
                        checked={checked}
                        disabled={limitReached}
                        onChange={(event) =>
                          toggleDocument(item.id, event.target.checked)
                        }
                        className="size-4 accent-primary"
                      />
                      <span
                        dir="auto"
                        className="min-w-0 flex-1 truncate text-sm"
                      >
                        {item.title}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      ) : null}

      <div className="grid gap-1.5">
        <Label htmlFor="chat-title">Title (optional)</Label>
        <Input
          id="chat-title"
          autoComplete="off"
          maxLength={LIMITS.conversationTitle.max}
          placeholder="Defaults to your first question"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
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
          disabled={create.isPending}
          onClick={onDone}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={create.isPending}>
          {create.isPending ? "Creating…" : "Start chat"}
        </Button>
      </DialogFooter>
    </form>
  );
}
