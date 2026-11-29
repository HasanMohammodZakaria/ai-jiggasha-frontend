/**
 * One factory for every query key (architecture document, section 8.3), so invalidation
 * never relies on hand-typed arrays. `all()` keys are prefixes that match every variant.
 */
type DocumentListParams = {
  subjectId?: string | null;
  status?: string | null;
  page?: number;
  limit?: number;
};

type PageParams = {
  page?: number;
  limit?: number;
};

type DocumentScopedParams = {
  documentId?: string | null;
};

export const queryKeys = {
  auth: {
    me: () => ["auth", "me"] as const,
  },
  subjects: {
    all: () => ["subjects"] as const,
    detail: (id: string) => ["subjects", id] as const,
  },
  documents: {
    all: () => ["documents"] as const,
    list: (params: DocumentListParams) => ["documents", params] as const,
    detail: (id: string) => ["documents", "detail", id] as const,
  },
  conversations: {
    all: () => ["conversations"] as const,
    list: (params: PageParams) => ["conversations", params] as const,
    detail: (id: string) => ["conversations", "detail", id] as const,
  },
  summaries: {
    all: () => ["summaries"] as const,
    list: (params: DocumentScopedParams) => ["summaries", params] as const,
    detail: (id: string) => ["summaries", "detail", id] as const,
  },
  flashcardSets: {
    all: () => ["flashcard-sets"] as const,
    list: (params: DocumentScopedParams) => ["flashcard-sets", params] as const,
    detail: (id: string) => ["flashcard-sets", "detail", id] as const,
  },
  quizzes: {
    all: () => ["quizzes"] as const,
    list: (params: DocumentScopedParams) => ["quizzes", params] as const,
    detail: (id: string) => ["quizzes", "detail", id] as const,
    attempts: (id: string) => ["quizzes", id, "attempts"] as const,
  },
} as const;
