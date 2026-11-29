export type SummaryLength = "SHORT" | "MEDIUM" | "DETAILED";

export type SummaryListItem = {
  id: string;
  /** Null if the document was deleted (summaries are kept after that). */
  documentId: string | null;
  documentTitle: string;
  length: SummaryLength;
  createdAt: string;
};

export type Summary = SummaryListItem & {
  /** Markdown. */
  content: string;
  provider: string | null;
  model: string | null;
};

export type SummaryInput = {
  documentId: string;
  length: SummaryLength;
};

export type SummaryListResponse = { summaries: SummaryListItem[] };
export type SummaryResponse = { summary: Summary };

export type FlashcardSetListItem = {
  id: string;
  /** Null if the document was deleted (sets are kept after that). */
  documentId: string | null;
  title: string;
  cardCount: number;
  createdAt: string;
};

export type Flashcard = {
  id: string;
  position: number;
  front: string;
  back: string;
};

export type FlashcardSet = {
  id: string;
  documentId: string | null;
  title: string;
  createdAt: string;
  cards: Flashcard[];
};

export type FlashcardSetInput = {
  documentId: string;
  /** 5 to 30. */
  count: number;
};

export type FlashcardExportFormat = "csv" | "json";

export type FlashcardSetListResponse = {
  flashcardSets: FlashcardSetListItem[];
};
export type FlashcardSetResponse = { flashcardSet: FlashcardSet };
