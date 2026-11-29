import { DOCUMENT_ACCEPT, LIMITS } from "../../lib/constants";

const EXTENSIONS = DOCUMENT_ACCEPT.split(",");

/** Mirrors the server checks so the student gets an answer before the upload starts. */
export function validateDocumentFile(file: File): string | null {
  const name = file.name.toLowerCase();
  if (!EXTENSIONS.some((extension) => name.endsWith(extension))) {
    return "Only PDF and DOCX files are supported.";
  }
  if (file.size === 0) {
    return "This file is empty.";
  }
  if (file.size > LIMITS.documentMaxBytes) {
    return `This file is larger than ${LIMITS.documentMaxMb} MB.`;
  }
  return null;
}
