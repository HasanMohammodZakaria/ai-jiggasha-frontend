import {
  ERROR_CODES,
  getErrorMessage,
  normalizeApiError,
} from "../../lib/api/errors";

export type SendErrorKind = "rate" | "retry" | "other";

export type SendErrorInfo = {
  kind: SendErrorKind;
  message: string;
};

/** Send errors from section 10.3 and the error matrix in section 11. */
export function getSendErrorInfo(error: unknown): SendErrorInfo {
  const apiError = normalizeApiError(error);

  if (
    apiError.status === 429 ||
    apiError.code === ERROR_CODES.RATE_LIMITED ||
    apiError.code === ERROR_CODES.AI_BUSY
  ) {
    return { kind: "rate", message: "You're asking too fast. Wait a moment." };
  }

  if (apiError.status === 503) {
    return {
      kind: "retry",
      message: "The AI service is busy. Try again in a moment.",
    };
  }
  if (apiError.status === 502) {
    return {
      kind: "retry",
      message: "The AI returned an unexpected answer. Try again.",
    };
  }
  if (apiError.isNetworkError || apiError.isTimeout) {
    return { kind: "retry", message: getErrorMessage(error) };
  }

  if (apiError.code === ERROR_CODES.DOCUMENT_NOT_READY) {
    return {
      kind: "other",
      message:
        "These documents are still processing. Wait until they are ready.",
    };
  }

  return {
    kind: "other",
    message: getErrorMessage(error, "Could not send your message."),
  };
}
