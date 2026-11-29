import type { FieldValues, Path, UseFormSetError } from "react-hook-form";

import { ERROR_CODES, type ApiError } from "./errors";

/**
 * Maps a VALIDATION_ERROR `details` list onto form fields. Only paths listed in
 * `fields` are applied. Returns true when at least one field message was set,
 * so the caller can fall back to a general message otherwise.
 */
export function applyFieldErrors<T extends FieldValues>(
  error: ApiError,
  setError: UseFormSetError<T>,
  fields: readonly Path<T>[],
): boolean {
  if (error.code !== ERROR_CODES.VALIDATION_ERROR || !error.details) {
    return false;
  }

  let applied = false;
  for (const detail of error.details) {
    const field = fields.find((name) => name === detail.path);
    if (field) {
      setError(field, { type: "server", message: detail.message });
      applied = true;
    }
  }
  return applied;
}
