import { z } from "zod";

import { LIMITS } from "../../lib/constants";

export const subjectSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Enter a subject name")
    .max(
      LIMITS.subjectName.max,
      `Use at most ${LIMITS.subjectName.max} characters`,
    ),
  description: z
    .string()
    .trim()
    .max(
      LIMITS.subjectDescription.max,
      `Use at most ${LIMITS.subjectDescription.max} characters`,
    ),
});

export type SubjectFormValues = z.infer<typeof subjectSchema>;
