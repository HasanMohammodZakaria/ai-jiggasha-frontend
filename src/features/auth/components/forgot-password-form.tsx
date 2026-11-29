"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { InlineAlert } from "../../../components/shared/inline-alert";
import { Button, buttonVariants } from "../../../components/ui/button";
import { getErrorMessage, normalizeApiError } from "../../../lib/api/errors";
import { applyFieldErrors } from "../../../lib/api/form-errors";
import { cn } from "../../../lib/utils";
import { useForgotPassword } from "../queries";
import { forgotPasswordSchema, type ForgotPasswordValues } from "../schemas";
import { AuthField } from "./auth-field";

export function ForgotPasswordForm() {
  const forgotPassword = useForgotPassword();
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = handleSubmit(async (values) => {
    setFormError(null);
    try {
      await forgotPassword.mutateAsync(values);
      setSubmitted(true);
    } catch (error) {
      const apiError = normalizeApiError(error);
      if (!applyFieldErrors(apiError, setError, ["email"])) {
        setFormError(getErrorMessage(apiError));
      }
    }
  });

  if (submitted) {
    return (
      <div className="space-y-5">
        <InlineAlert variant="success">
          If an account exists for that email address, a password reset link is on its way. The
          link works for a limited time.
        </InlineAlert>
        <Link
          href="/login"
          className={cn(buttonVariants({ variant: "outline" }), "h-11 w-full md:h-10")}
        >
          Back to log in
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <AuthField
        id="forgot-email"
        label="Email"
        type="email"
        autoComplete="email"
        inputMode="email"
        error={errors.email?.message}
        {...register("email")}
      />

      {formError ? <InlineAlert variant="error">{formError}</InlineAlert> : null}

      <Button type="submit" className="h-11 w-full md:h-10" disabled={forgotPassword.isPending}>
        {forgotPassword.isPending ? "Sending…" : "Send reset link"}
      </Button>
    </form>
  );
}
