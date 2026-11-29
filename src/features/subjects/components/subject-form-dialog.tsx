"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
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
import { Textarea } from "../../../components/ui/textarea";
import {
  ERROR_CODES,
  getErrorMessage,
  normalizeApiError,
} from "../../../lib/api/errors";
import { applyFieldErrors } from "../../../lib/api/form-errors";
import { LIMITS } from "../../../lib/constants";
import type { Subject } from "../../../types/subject";
import { useCreateSubject, useUpdateSubject } from "../queries";
import { subjectSchema, type SubjectFormValues } from "../schemas";

type SubjectFormDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Null creates a new subject, otherwise the subject is renamed. */
  subject: Subject | null;
};

export function SubjectFormDialog({
  open,
  onOpenChange,
  subject,
}: SubjectFormDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{subject ? "Edit subject" : "New subject"}</DialogTitle>
          <DialogDescription>
            Subjects group your documents, for example one subject per course.
          </DialogDescription>
        </DialogHeader>
        <SubjectForm
          key={subject?.id ?? "new"}
          subject={subject}
          onDone={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
}

function SubjectForm({
  subject,
  onDone,
}: {
  subject: Subject | null;
  onDone: () => void;
}) {
  const create = useCreateSubject();
  const update = useUpdateSubject();
  const isPending = create.isPending || update.isPending;

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<SubjectFormValues>({
    resolver: zodResolver(subjectSchema),
    defaultValues: {
      name: subject?.name ?? "",
      description: subject?.description ?? "",
    },
  });

  async function onSubmit(values: SubjectFormValues) {
    try {
      if (subject) {
        // An empty string lets the student clear the description.
        await update.mutateAsync({
          id: subject.id,
          input: { name: values.name, description: values.description },
        });
        toast.success("Subject updated");
      } else {
        await create.mutateAsync({
          name: values.name,
          ...(values.description ? { description: values.description } : {}),
        });
        toast.success("Subject created");
      }
      onDone();
    } catch (error) {
      const apiError = normalizeApiError(error);
      if (apiError.code === ERROR_CODES.SUBJECT_NAME_TAKEN) {
        setError("name", {
          type: "server",
          message: "You already have a subject with this name.",
        });
        return;
      }
      if (applyFieldErrors(apiError, setError, ["name", "description"])) {
        return;
      }
      toast.error(
        getErrorMessage(error, "Could not save the subject. Please try again."),
      );
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-4">
      <div className="grid gap-1.5">
        <Label htmlFor="subject-name">Name</Label>
        <Input
          id="subject-name"
          autoComplete="off"
          maxLength={LIMITS.subjectName.max}
          aria-invalid={errors.name ? true : undefined}
          {...register("name")}
        />
        {errors.name ? (
          <p role="alert" className="text-xs text-destructive">
            {errors.name.message}
          </p>
        ) : null}
      </div>

      <div className="grid gap-1.5">
        <Label htmlFor="subject-description">Description (optional)</Label>
        <Textarea
          id="subject-description"
          rows={3}
          maxLength={LIMITS.subjectDescription.max}
          aria-invalid={errors.description ? true : undefined}
          {...register("description")}
        />
        {errors.description ? (
          <p role="alert" className="text-xs text-destructive">
            {errors.description.message}
          </p>
        ) : null}
      </div>

      <DialogFooter>
        <Button
          type="button"
          variant="outline"
          disabled={isPending}
          onClick={onDone}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={isPending}>
          {isPending ? "Saving…" : "Save"}
        </Button>
      </DialogFooter>
    </form>
  );
}
