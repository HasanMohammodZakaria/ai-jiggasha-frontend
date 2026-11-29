"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { InlineAlert } from "../../../components/shared/inline-alert";
import { Button } from "../../../components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../../../components/ui/dialog";
import { ERROR_CODES, getErrorMessage, normalizeApiError } from "../../../lib/api/errors";
import { applyFieldErrors } from "../../../lib/api/form-errors";
import { LIMITS } from "../../../lib/constants";
import { useChangePassword } from "../queries";
import { changePasswordSchema, type ChangePasswordValues } from "../schemas";
import { AuthField } from "./auth-field";

type ChangePasswordDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const EMPTY_VALUES: ChangePasswordValues = {
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};

export function ChangePasswordDialog({ open, onOpenChange }: ChangePasswordDialogProps) {
  const changePassword = useChangePassword();
  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors },
  } = useForm<ChangePasswordValues>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: EMPTY_VALUES,
  });

  function handleOpenChange(next: boolean) {
    if (!next) {
      reset(EMPTY_VALUES);
      setFormError(null);
      changePassword.reset();
    }
    onOpenChange(next);
  }

  const onSubmit = handleSubmit(async (values) => {
    setFormError(null);
    try {
      await changePassword.mutateAsync(values);
      toast.success("Password changed.");
      handleOpenChange(false);
    } catch (error) {
      const apiError = normalizeApiError(error);
      // A wrong current password comes back as 400, not 401, so it never triggers a refresh.
      if (apiError.code === ERROR_CODES.INCORRECT_CURRENT_PASSWORD) {
        setError("currentPassword", { type: "server", message: "Your current password is incorrect." });
      } else if (
        !applyFieldErrors(apiError, setError, ["currentPassword", "newPassword", "confirmPassword"])
      ) {
        setFormError(getErrorMessage(apiError));
      }
    }
  });

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Change password</DialogTitle>
          <DialogDescription>Enter your current password, then choose a new one.</DialogDescription>
        </DialogHeader>

        <form onSubmit={onSubmit} noValidate className="space-y-4">
          <AuthField
            id="change-current-password"
            label="Current password"
            type="password"
            autoComplete="current-password"
            error={errors.currentPassword?.message}
            {...register("currentPassword")}
          />
          <AuthField
            id="change-new-password"
            label="New password"
            type="password"
            autoComplete="new-password"
            hint={`Use ${LIMITS.password.min} to ${LIMITS.password.max} characters.`}
            error={errors.newPassword?.message}
            {...register("newPassword")}
          />
          <AuthField
            id="change-confirm-password"
            label="Confirm new password"
            type="password"
            autoComplete="new-password"
            error={errors.confirmPassword?.message}
            {...register("confirmPassword")}
          />

          {formError ? <InlineAlert variant="error">{formError}</InlineAlert> : null}

          <DialogFooter className="gap-2 sm:gap-2">
            <Button
              type="button"
              variant="outline"
              className="h-11 md:h-9"
              onClick={() => handleOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" className="h-11 md:h-9" disabled={changePassword.isPending}>
              {changePassword.isPending ? "Saving…" : "Change password"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
