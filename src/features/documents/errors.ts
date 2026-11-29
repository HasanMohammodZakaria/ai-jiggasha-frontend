import {
  ERROR_CODES,
  getErrorMessage,
  normalizeApiError,
} from "../../lib/api/errors";
import { LIMITS } from "../../lib/constants";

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
