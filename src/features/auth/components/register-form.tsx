"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type ChangeEvent } from "react";
import { useForm } from "react-hook-form";

import { InlineAlert } from "../../../components/shared/inline-alert";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { ERROR_CODES, getErrorMessage, normalizeApiError } from "../../../lib/api/errors";
import { applyFieldErrors } from "../../../lib/api/form-errors";
import { LIMITS } from "../../../lib/constants";
import { formatFileSize } from "../../../lib/format";
import { useRegister } from "../queries";
import { registerSchema, type RegisterValues } from "../schemas";
import { AuthField } from "./auth-field";
import { GoogleSignInButton } from "./google-sign-in-button";

const AVATAR_LIMIT_MESSAGE = `Choose an image up to ${formatFileSize(LIMITS.avatarMaxBytes)}.`;

function validateAvatar(file: File): string | null {
  if (!file.type.startsWith("image/")) {
    return "Choose an image file.";
  }
  if (file.size > LIMITS.avatarMaxBytes) {
    return AVATAR_LIMIT_MESSAGE;
  }
  return null;
}

export function RegisterForm() {
  const router = useRouter();
  const registerUser = useRegister();
  const [formError, setFormError] = useState<string | null>(null);
  const [avatar, setAvatar] = useState<File | null>(null);
  const [avatarError, setAvatarError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { fullName: "", email: "", password: "", confirmPassword: "" },
  });

  function handleAvatarChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null;
    if (!file) {
      setAvatar(null);
      setAvatarError(null);
      return;
    }
    const problem = validateAvatar(file);
    if (problem) {
      setAvatar(null);
      setAvatarError(problem);
      event.target.value = "";
      return;
    }
    setAvatar(file);
    setAvatarError(null);
  }

  function clearAvatar() {
    setAvatar(null);
    setAvatarError(null);
  }

  const onSubmit = handleSubmit(async (values) => {
    setFormError(null);
    try {
      await registerUser.mutateAsync({ ...values, avatar });
      router.replace("/login?registered=1");
    } catch (error) {
      const apiError = normalizeApiError(error);

      if (apiError.code === ERROR_CODES.EMAIL_ALREADY_USED) {
        setError("email", { type: "server", message: "An account with this email already exists." });
        return;
      }
      if (
        apiError.code === ERROR_CODES.PAYLOAD_TOO_LARGE ||
        apiError.code === ERROR_CODES.UNSUPPORTED_FILE_TYPE
      ) {
        setAvatarError(getErrorMessage(apiError, AVATAR_LIMIT_MESSAGE));
        return;
      }

      const avatarDetail = apiError.details?.find((detail) => detail.path === "avatar");
      if (avatarDetail) {
        setAvatarError(avatarDetail.message);
      }
      const applied = applyFieldErrors(apiError, setError, [
        "fullName",
        "email",
        "password",
        "confirmPassword",
      ]);
      if (!applied && !avatarDetail) {
        setFormError(getErrorMessage(apiError));
      }
    }
  });

  return (
    <div className="space-y-5">
      <form onSubmit={onSubmit} noValidate className="space-y-4">
        <AuthField
          id="register-name"
          label="Full name"
          autoComplete="name"
          error={errors.fullName?.message}
          {...register("fullName")}
        />
        <AuthField
          id="register-email"
          label="Email"
          type="email"
          autoComplete="email"
          inputMode="email"
          error={errors.email?.message}
          {...register("email")}
        />
        <AuthField
          id="register-password"
          label="Password"
          type="password"
          autoComplete="new-password"
          hint={`Use ${LIMITS.password.min} to ${LIMITS.password.max} characters.`}
          error={errors.password?.message}
          {...register("password")}
        />
        <AuthField
          id="register-confirm-password"
          label="Confirm password"
          type="password"
          autoComplete="new-password"
          error={errors.confirmPassword?.message}
          {...register("confirmPassword")}
        />

        <div className="space-y-2">
          <Label htmlFor="register-avatar">Profile photo (optional)</Label>
          <Input
            id="register-avatar"
            type="file"
            accept="image/*"
            className="h-11 md:h-9"
            aria-invalid={avatarError ? true : undefined}
            aria-describedby={avatarError ? "register-avatar-error" : "register-avatar-hint"}
            onChange={handleAvatarChange}
          />
          {avatar ? (
            <div className="flex items-center justify-between gap-2 rounded-md border border-border px-3 py-2 text-sm">
              <span className="min-w-0 truncate">
                {avatar.name} · {formatFileSize(avatar.size)}
              </span>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="size-8"
                aria-label="Remove selected photo"
                onClick={clearAvatar}
              >
                <X aria-hidden="true" strokeWidth={1.75} className="size-4" />
              </Button>
            </div>
          ) : null}
          {avatarError ? (
            <p id="register-avatar-error" className="text-sm text-destructive">
              {avatarError}
            </p>
          ) : (
            <p id="register-avatar-hint" className="text-sm text-muted-foreground">
              {AVATAR_LIMIT_MESSAGE}
            </p>
          )}
        </div>

        {formError ? <InlineAlert variant="error">{formError}</InlineAlert> : null}

        <Button type="submit" className="h-11 w-full md:h-10" disabled={registerUser.isPending}>
          {registerUser.isPending ? "Creating account…" : "Create account"}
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
