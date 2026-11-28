import { z } from "zod";

/**
 * Accepts a full http(s) URL (direct API calls) or a same-origin path such as "/api"
 * (proxy topology, see the architecture document, section 13.2).
 */
function isApiUrl(value: string): boolean {
  if (value.startsWith("/")) {
    return value !== "/" && !value.startsWith("//");
  }

  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

const envSchema = z.object({
  NEXT_PUBLIC_API_URL: z
    .string()
    .min(1, "is required")
    .refine(
      isApiUrl,
      "must be a full http(s) URL or a same-origin path such as /api",
    )
    .transform((value) => value.replace(/\/+$/, "")),
  NEXT_PUBLIC_GOOGLE_CLIENT_ID: z.string().min(1, "is required"),
  NEXT_PUBLIC_DOCUMENT_MAX_MB: z.coerce
    .number()
    .int("must be a whole number")
    .positive("must be greater than zero"),
  NEXT_PUBLIC_APP_URL: z
    .url("must be a full URL such as http://localhost:3000")
    .transform((value) => value.replace(/\/+$/, "")),
});

export type Env = z.infer<typeof envSchema>;

/**
 * Next.js only inlines NEXT_PUBLIC_* values into the browser bundle when they are
 * read as literal `process.env.NAME` expressions, so every variable is listed
 * explicitly here instead of passing `process.env` as a whole.
 */
const parsed = envSchema.safeParse({
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  NEXT_PUBLIC_GOOGLE_CLIENT_ID: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID,
  NEXT_PUBLIC_DOCUMENT_MAX_MB: process.env.NEXT_PUBLIC_DOCUMENT_MAX_MB,
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
});

if (!parsed.success) {
  const problems = parsed.error.issues
    .map((issue) => `  - ${issue.path.join(".")}: ${issue.message}`)
    .join("\n");

  throw new Error(
    `Invalid environment configuration:\n${problems}\n` +
      "Copy .env.example to .env.local and fill in the values.",
  );
}

export const env: Env = parsed.data;
