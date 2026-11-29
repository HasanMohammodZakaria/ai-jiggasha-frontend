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
