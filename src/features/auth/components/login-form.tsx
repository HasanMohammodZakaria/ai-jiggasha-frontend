"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { InlineAlert } from "../../../components/shared/inline-alert";
import { Button } from "../../../components/ui/button";
import { ERROR_CODES, getErrorMessage, normalizeApiError } from "../../../lib/api/errors";
import { applyFieldErrors } from "../../../lib/api/form-errors";
import { useLogin } from "../queries";
import { loginSchema, type LoginValues } from "../schemas";
import { AuthField } from "./auth-field";
import { GoogleSignInButton } from "./google-sign-in-button";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sessionExpired = searchParams.get("reason") === "expired";
  const justRegistered = searchParams.get("registered") === "1";
  const login = useLogin();
  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = handleSubmit(async (values) => {
    setFormError(null);
    try {
      await login.mutateAsync(values);
      router.replace("/dashboard");
    } catch (error) {
      const apiError = normalizeApiError(error);
      if (apiError.code === ERROR_CODES.INVALID_CREDENTIALS) {
        setFormError("Incorrect email or password");
      } else if (!applyFieldErrors(apiError, setError, ["email", "password"])) {
        setFormError(getErrorMessage(apiError));
      }
    }
  });

  return (
    <div className="space-y-5">
      {sessionExpired ? (
        <InlineAlert variant="info">Your session expired. Please log in again.</InlineAlert>
      ) : null}
      {justRegistered ? (
        <InlineAlert variant="success">Your account has been created. Log in to continue.</InlineAlert>
      ) : null}

      <form onSubmit={onSubmit} noValidate className="space-y-4">
        <AuthField
          id="login-email"
          label="Email"
          type="email"
          autoComplete="email"
          inputMode="email"
          error={errors.email?.message}
          {...register("email")}
        />
        <AuthField
          id="login-password"
          label="Password"
          type="password"
          autoComplete="current-password"
          error={errors.password?.message}
          {...register("password")}
        />

        <div className="text-right">
          <Link
            href="/forgot-password"
            className="rounded-md text-sm text-primary underline-offset-4 hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        {formError ? <InlineAlert variant="error">{formError}</InlineAlert> : null}

        <Button type="submit" className="h-11 w-full md:h-10" disabled={login.isPending}>
          {login.isPending ? "Logging in…" : "Log in"}
        </Button>
      </form>

      <div className="flex items-center gap-3 text-xs text-subtle-foreground">
        <span className="h-px flex-1 bg-border" />
        <span>or</span>
        <span className="h-px flex-1 bg-border" />
      </div>

      <GoogleSignInButton />
    </div>
  );
}
