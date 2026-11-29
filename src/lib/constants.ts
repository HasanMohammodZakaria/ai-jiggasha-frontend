import { env } from "./env";

const MB = 1024 * 1024;

/** Request timeouts (architecture document, section 8.1). */
export const REQUEST_TIMEOUT_MS = 20_000;
export const LONG_REQUEST_TIMEOUT_MS = 90_000;

/** Limits mirrored from the backend contract (section 9.4). Keep in step with the API. */
export const LIMITS = {
  fullName: { min: 2, max: 80 },
  password: { min: 8, max: 128 },
  avatarMaxBytes: 2 * MB,
  documentMaxMb: env.NEXT_PUBLIC_DOCUMENT_MAX_MB,
  documentMaxBytes: env.NEXT_PUBLIC_DOCUMENT_MAX_MB * MB,
} as const;
