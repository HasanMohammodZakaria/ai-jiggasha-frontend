import { env } from "./env";

const MB = 1024 * 1024;

/** Request timeouts (architecture document, section 8.1). */
export const REQUEST_TIMEOUT_MS = 20_000;
export const LONG_REQUEST_TIMEOUT_MS = 90_000;

/** Limits mirrored from the backend contract (section 9.4). Keep in step with the API. */
export const LIMITS = {
  fullName: { min: 2, max: 80 },
  password: { min: 8, max: 128 },
  subjectName: { max: 100 },
  subjectDescription: { max: 500 },
  documentTitle: { max: 255 },
  conversationTitle: { max: 200 },
  messageMax: 2000,
  scopeDocumentsMax: 20,
  avatarMaxBytes: 2 * MB,
  documentMaxMb: env.NEXT_PUBLIC_DOCUMENT_MAX_MB,
  documentMaxBytes: env.NEXT_PUBLIC_DOCUMENT_MAX_MB * MB,
} as const;

/** Library list and polling (architecture document, section 8.4). */
export const DOCUMENT_PAGE_SIZE = 20;
export const DOCUMENT_POLL_FAST_MS = 3_000;
export const DOCUMENT_POLL_SLOW_MS = 8_000;
export const DOCUMENT_POLL_SLOW_AFTER_MS = 60_000;

export const DOCUMENT_ACCEPT = ".pdf,.docx";

/** Chat list size (the API maximum) and the document picker in the new chat dialog. */
export const CHAT_PAGE_SIZE = 50;
export const DOCUMENT_PICKER_LIMIT = 50;

/** How long the composer stays disabled after a 429. */
export const RATE_COOLDOWN_MS = 8_000;
