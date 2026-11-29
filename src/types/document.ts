export type DocumentStatus = "PROCESSING" | "READY" | "FAILED";
export type DocumentFileType = "PDF" | "DOCX";

/** Named StudyDocument so it never clashes with the DOM `Document` type. */
export type StudyDocument = {
  id: string;
  subjectId: string | null;
  title: string;
  originalName: string;
  fileType: DocumentFileType;
  mimeType: string;
  sizeBytes: number;
  status: DocumentStatus;
  errorMessage: string | null;
  pageCount: number | null;
  language: string | null;
  createdAt: string;
  updatedAt: string;
};

export type DocumentFilters = {
  subjectId?: string | null;
  status?: DocumentStatus | null;
  page?: number;
  limit?: number;
};

export type DocumentListResponse = {
  documents: StudyDocument[];
  total: number;
  page: number;
  limit: number;
};

export type DocumentResponse = { document: StudyDocument };

export type DocumentUploadInput = {
  file: File;
  title?: string;
  subjectId?: string | null;
};

/** `subjectId: null` removes the document from its subject. */
export type DocumentUpdateInput = {
  title?: string;
  subjectId?: string | null;
};

export type DocumentDownloadResponse = {
  url: string;
  expiresAt: string;
};
