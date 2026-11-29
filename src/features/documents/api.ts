import {
  apiClient,
  apiGet,
  apiPatch,
  apiPost,
  LONG_REQUEST,
} from "../../lib/api/client";
import type {
  DocumentDownloadResponse,
  DocumentFilters,
  DocumentListResponse,
  DocumentResponse,
  DocumentUpdateInput,
  DocumentUploadInput,
  StudyDocument,
} from "../../types/document";

export function listDocuments(
  filters: DocumentFilters,
): Promise<DocumentListResponse> {
  return apiGet<DocumentListResponse>("/documents", {
    params: {
      subjectId: filters.subjectId ?? undefined,
      status: filters.status ?? undefined,
      page: filters.page,
      limit: filters.limit,
    },
  });
}

/** multipart upload. Content-Type is left to the browser so it writes the boundary. */
export async function uploadDocument(
  input: DocumentUploadInput,
  onProgress?: (percent: number) => void,
): Promise<StudyDocument> {
  const body = new FormData();
  body.append("file", input.file);
  if (input.title) {
    body.append("title", input.title);
  }
  if (input.subjectId) {
    body.append("subjectId", input.subjectId);
  }

  const result = await apiPost<DocumentResponse>("/documents", body, {
    ...LONG_REQUEST,
    onUploadProgress: (event) => {
      if (event.total) {
        onProgress?.(Math.round((event.loaded * 100) / event.total));
      }
    },
  });
  return result.document;
}

export async function updateDocument(
  id: string,
  input: DocumentUpdateInput,
): Promise<StudyDocument> {
  const result = await apiPatch<DocumentResponse>(`/documents/${id}`, input);
  return result.document;
}

export async function deleteDocument(id: string): Promise<void> {
  await apiClient.delete(`/documents/${id}`);
}

/** The link is valid for 5 minutes, so request it only when the student clicks. */
export function getDocumentDownloadLink(
  id: string,
): Promise<DocumentDownloadResponse> {
  return apiGet<DocumentDownloadResponse>(`/documents/${id}/download`);
}
