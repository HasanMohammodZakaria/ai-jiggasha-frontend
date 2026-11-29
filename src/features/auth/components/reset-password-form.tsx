"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { InlineAlert } from "../../../components/shared/inline-alert";
import { Button, buttonVariants } from "../../../components/ui/button";
import { ERROR_CODES, getErrorMessage, normalizeApiError } from "../../../lib/api/errors";
import { applyFieldErrors } from "../../../lib/api/form-errors";
import { LIMITS } from "../../../lib/constants";
import { cn } from "../../../lib/utils";
import { useResetPassword } from "../queries";
import { resetPasswordSchema, type ResetPasswordValues } from "../schemas";
import { AuthField } from "./auth-field";

function RequestNewLinkButton() {
  return (
    <Link
      href="/forgot-password"
      className={cn(buttonVariants(), "h-11 w-full md:h-10")}
    >
      Request a new link
    </Link>
  );
}

export function ResetPasswordForm() {
  const router = useRouter();
  const token = useSearchParams().get("token");
  const resetPassword = useResetPassword();
  const [formError, setFormError] = useState<string | null>(null);
  const [tokenRejected, setTokenRejected] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: "", confirmPassword: "" },
  });

  if (!token) {
    return (
      <div className="space-y-5">
        <InlineAlert variant="info">
          This page needs a reset link. Open the link from your email, or request a new one.
        </InlineAlert>
        <RequestNewLinkButton />
      </div>
    );
  }

  if (tokenRejected) {
    return (
      <div className="space-y-5">
        <InlineAlert variant="error">This link is invalid or has expired.</InlineAlert>
        <RequestNewLinkButton />
      </div>
    );
  }

  const onSubmit = handleSubmit(async (values) => {
    setFormError(null);
    try {
      await resetPassword.mutateAsync({ token, ...values });
      toast.success("Password updated. Log in with your new password.");
      router.replace("/login");
    } catch (error) {
      const apiError = normalizeApiError(error);
      if (apiError.code === ERROR_CODES.INVALID_RESET_TOKEN) {
        setTokenRejected(true);
      } else if (!applyFieldErrors(apiError, setError, ["password", "confirmPassword"])) {
        setFormError(getErrorMessage(apiError));
      }
    }
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <AuthField
        id="reset-password"
        label="New password"
        type="password"
        autoComplete="new-password"
        hint={`Use ${LIMITS.password.min} to ${LIMITS.password.max} characters.`}
        error={errors.password?.message}
        {...register("password")}
      />
      <AuthField
        id="reset-confirm-password"
        label="Confirm new password"
        type="password"
        autoComplete="new-password"
        error={errors.confirmPassword?.message}
        {...register("confirmPassword")}
      />

      {formError ? <InlineAlert variant="error">{formError}</InlineAlert> : null}

      <Button type="submit" className="h-11 w-full md:h-10" disabled={resetPassword.isPending}>
        {resetPassword.isPending ? "Updating…" : "Update password"}
      </Button>
    </form>
  );
}
