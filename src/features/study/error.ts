import {
  ERROR_CODES,
  getErrorMessage,
  normalizeApiError,
} from "../../lib/api/errors";

export type GenerationErrorInfo = {
  kind: "rate" | "retry" | "other";
  message: string;
};

/** Generation errors from sections 10.5 to 10.7 and the error matrix in section 11. */
export function getGenerationErrorInfo(error: unknown): GenerationErrorInfo {
  const apiError = normalizeApiError(error);

  if (
    apiError.status === 429 ||
    apiError.code === ERROR_CODES.RATE_LIMITED ||
    apiError.code === ERROR_CODES.AI_BUSY
  ) {
    return {
      kind: "rate",
      message: "You're generating too fast. Wait a minute and try again.",
    };
  }
  if (apiError.code === ERROR_CODES.DOCUMENT_NOT_READY) {
    return {
      kind: "other",
      message: "This document is still processing. Wait until it is ready.",
    };
  }
  if (apiError.status === 502) {
    return {
      kind: "retry",
      message: "The AI returned an unexpected answer. Try again.",
    };
  }
  if (apiError.status === 503) {
    return {
      kind: "retry",
      message: "The AI service is busy. Try again in a moment.",
    };
  }
  if (apiError.isNetworkError || apiError.isTimeout) {
    return { kind: "retry", message: getErrorMessage(error) };
  }

  return {
    kind: "other",
    message: getErrorMessage(error, "Could not generate. Please try again."),
  };
}
