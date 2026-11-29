import {
  ERROR_CODES,
  getErrorMessage,
  normalizeApiError,
} from "../../lib/api/errors";
import { LIMITS } from "../../lib/constants";

const UUID_PATTERN =
  /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i;

/** First UUID found anywhere inside a value of unknown shape. */
function findUuid(value: unknown, depth = 0): string | null {
  if (depth > 4) {
    return null;
  }
  if (typeof value === "string") {
    return UUID_PATTERN.exec(value)?.[0] ?? null;
  }
  if (Array.isArray(value)) {
    for (const item of value) {
      const found = findUuid(item, depth + 1);
      if (found) return found;
    }
    return null;
  }
  if (typeof value === "object" && value !== null) {
    for (const item of Object.values(value)) {
      const found = findUuid(item, depth + 1);
      if (found) return found;
    }
  }
  return null;
}

/**
 * The id of the document the student already uploaded, taken from the `details` of a
 * DOCUMENT_ALREADY_EXISTS error. The exact shape of `details` is not documented in the
 * backend README, so the id is searched for instead of read from a fixed key.
 */
export function getExistingDocumentId(error: unknown): string | null {
  const apiError = normalizeApiError(error);
  if (apiError.code !== ERROR_CODES.DOCUMENT_ALREADY_EXISTS) {
    return null;
  }
  return findUuid(apiError.rawDetails);
}

/** Upload errors from section 10.2 and the error matrix in section 11. */
export function getDocumentUploadErrorMessage(error: unknown): string {
  const apiError = normalizeApiError(error);

  if (
    apiError.status === 413 ||
    apiError.code === ERROR_CODES.PAYLOAD_TOO_LARGE
  ) {
    return `This file is too large. The limit is ${LIMITS.documentMaxMb} MB.`;
  }
  if (
    apiError.status === 415 ||
    apiError.code === ERROR_CODES.UNSUPPORTED_FILE_TYPE
  ) {
    return "Only PDF and DOCX files are supported.";
  }

  switch (apiError.code) {
    case ERROR_CODES.DOCUMENT_ALREADY_EXISTS:
      return "You have already uploaded this file.";
    case ERROR_CODES.NO_READABLE_TEXT:
      return `${apiError.message} Scanned documents are not supported yet.`;
    case ERROR_CODES.DOCUMENT_UPLOAD_FAILED:
      return "Could not store the file. Please try again.";
    default:
      return getErrorMessage(
        error,
        "Could not upload the file. Please try again.",
      );
  }
}
