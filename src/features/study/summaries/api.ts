import {
  apiClient,
  apiGet,
  apiPost,
  LONG_REQUEST,
} from "../../../lib/api/client";
import type {
  Summary,
  SummaryInput,
  SummaryListItem,
  SummaryListResponse,
  SummaryResponse,
} from "../../../types/study";

export async function listSummaries(
  documentId: string | null,
): Promise<SummaryListItem[]> {
  const result = await apiGet<SummaryListResponse>("/study/summaries", {
    params: { documentId: documentId ?? undefined },
  });
  return result.summaries;
}

export async function getSummary(id: string): Promise<Summary> {
  const result = await apiGet<SummaryResponse>(`/study/summaries/${id}`);
  return result.summary;
}

/** Generation can take several seconds, so this uses the long timeout. */
export async function createSummary(input: SummaryInput): Promise<Summary> {
  const result = await apiPost<SummaryResponse>(
    "/study/summaries",
    input,
    LONG_REQUEST,
  );
  return result.summary;
}

export async function deleteSummary(id: string): Promise<void> {
  await apiClient.delete(`/study/summaries/${id}`);
}
