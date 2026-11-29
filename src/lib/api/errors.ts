import axios from "axios";

import type { ValidationDetail } from "../../types/api";

/** Error codes the client reacts to. Others are passed through as plain strings. */
export const ERROR_CODES = {
  NETWORK_ERROR: "NETWORK_ERROR",
  TIMEOUT: "TIMEOUT",
  UNKNOWN_ERROR: "UNKNOWN_ERROR",
  UNAUTHENTICATED: "UNAUTHENTICATED",
  SESSION_EXPIRED: "SESSION_EXPIRED",
  INVALID_CREDENTIALS: "INVALID_CREDENTIALS",
  VALIDATION_ERROR: "VALIDATION_ERROR",
  INCORRECT_CURRENT_PASSWORD: "INCORRECT_CURRENT_PASSWORD",
  INVALID_RESET_TOKEN: "INVALID_RESET_TOKEN",
  EMAIL_ALREADY_USED: "EMAIL_ALREADY_USED",
  SUBJECT_NAME_TAKEN: "SUBJECT_NAME_TAKEN",
  DOCUMENT_ALREADY_EXISTS: "DOCUMENT_ALREADY_EXISTS",
  DOCUMENT_NOT_READY: "DOCUMENT_NOT_READY",
  DOCUMENT_UPLOAD_FAILED: "DOCUMENT_UPLOAD_FAILED",
  NO_READABLE_TEXT: "NO_READABLE_TEXT",
  CSRF_BLOCKED: "CSRF_BLOCKED",
  PAYLOAD_TOO_LARGE: "PAYLOAD_TOO_LARGE",
  UNSUPPORTED_FILE_TYPE: "UNSUPPORTED_FILE_TYPE",
  RATE_LIMITED: "RATE_LIMITED",
  AI_BUSY: "AI_BUSY",
  INTERNAL_ERROR: "INTERNAL_ERROR",
} as const;

type ApiErrorInit = {
  status: number;
  code: string;
  message: string;
  details?: ValidationDetail[];
  rawDetails?: unknown;
  isNetworkError?: boolean;
  isTimeout?: boolean;
};

/** The one error shape every failed request is turned into. `status` is 0 when no response arrived. */
export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  /** Validation list, only when `details` has the { path, message } shape. */
  readonly details?: ValidationDetail[];
  /** `details` exactly as the server sent it, for errors that carry other data (for example a document id). */
  readonly rawDetails?: unknown;
  readonly isNetworkError: boolean;
  readonly isTimeout: boolean;

  constructor(init: ApiErrorInit) {
    super(init.message);
    this.name = "ApiError";
    this.status = init.status;
    this.code = init.code;
    this.details = init.details;
    this.rawDetails = init.rawDetails;
    this.isNetworkError = init.isNetworkError ?? false;
    this.isTimeout = init.isTimeout ?? false;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function readDetails(value: unknown): ValidationDetail[] | undefined {
  if (!Array.isArray(value)) {
    return undefined;
  }
  const details: ValidationDetail[] = [];
  for (const item of value) {
    if (!isRecord(item) || typeof item.message !== "string") {
      continue;
    }
    const rawPath = item.path;
    const path = Array.isArray(rawPath)
      ? rawPath.map(String).join(".")
      : typeof rawPath === "string"
        ? rawPath
        : "";
    details.push({ path, message: item.message });
  }
  return details.length > 0 ? details : undefined;
}

/** Turns anything that can be thrown into an ApiError. */
export function normalizeApiError(error: unknown): ApiError {
  if (error instanceof ApiError) {
    return error;
  }

  if (axios.isCancel(error)) {
    return new ApiError({
      status: 0,
      code: "CANCELLED",
      message: "The request was cancelled.",
    });
  }

  if (axios.isAxiosError(error)) {
    if (error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
      return new ApiError({
        status: 0,
        code: ERROR_CODES.TIMEOUT,
        message: "The request took too long.",
        isTimeout: true,
      });
    }

    if (!error.response) {
      return new ApiError({
        status: 0,
        code: ERROR_CODES.NETWORK_ERROR,
        message: "Can't reach the server.",
        isNetworkError: true,
      });
    }

    const { status, data } = error.response;
    const body: unknown = isRecord(data) ? data.error : undefined;

    if (isRecord(body) && typeof body.code === "string") {
      return new ApiError({
        status,
        code: body.code,
        message:
          typeof body.message === "string" ? body.message : "Request failed.",
        details: readDetails(body.details),
        rawDetails: body.details,
      });
    }

    return new ApiError({
      status,
      code:
        status >= 500 ? ERROR_CODES.INTERNAL_ERROR : ERROR_CODES.UNKNOWN_ERROR,
      message: "Request failed.",
    });
  }

  return new ApiError({
    status: 0,
    code: ERROR_CODES.UNKNOWN_ERROR,
    message: error instanceof Error ? error.message : "Unexpected error.",
  });
}

const GENERIC_MESSAGE = "Something went wrong. Please try again.";

/** A string that is safe to show to a student. */
export function getErrorMessage(
  error: unknown,
  fallback: string = GENERIC_MESSAGE,
): string {
  const apiError = normalizeApiError(error);

  switch (apiError.code) {
    case ERROR_CODES.NETWORK_ERROR:
      return "Can't reach the server. Check your connection and try again.";
    case ERROR_CODES.TIMEOUT:
      return "The request took too long. Please try again.";
    case ERROR_CODES.CSRF_BLOCKED:
      return "The API rejected this origin. Check FRONTEND_ORIGIN.";
    case ERROR_CODES.RATE_LIMITED:
      return "Too many requests. Please wait a moment and try again.";
    case ERROR_CODES.AI_BUSY:
      return "The AI service is busy right now. Please try again in a moment.";
    case ERROR_CODES.INTERNAL_ERROR:
      return "Something went wrong on our side. Please try again.";
    default:
      break;
  }

  if (apiError.status >= 400 && apiError.status < 500 && apiError.message) {
    return apiError.message;
  }

  return fallback;
}
