import {
  apiClient,
  apiGet,
  apiPost,
  LONG_REQUEST,
} from "../../../lib/api/client";
import type {
  FlashcardSet,
  FlashcardSetInput,
  FlashcardSetListItem,
  FlashcardSetListResponse,
  FlashcardSetResponse,
} from "../../../types/study";

export async function listFlashcardSets(
  documentId: string | null,
): Promise<FlashcardSetListItem[]> {
  const result = await apiGet<FlashcardSetListResponse>(
    "/study/flashcard-sets",
    {
      params: { documentId: documentId ?? undefined },
    },
  );
  return result.flashcardSets;
}

export async function getFlashcardSet(id: string): Promise<FlashcardSet> {
  const result = await apiGet<FlashcardSetResponse>(
    `/study/flashcard-sets/${id}`,
  );
  return result.flashcardSet;
}

/** Generation can take several seconds, so this uses the long timeout. */
export async function createFlashcardSet(
  input: FlashcardSetInput,
): Promise<FlashcardSet> {
  const result = await apiPost<FlashcardSetResponse>(
    "/study/flashcard-sets",
    input,
    LONG_REQUEST,
  );
  return result.flashcardSet;
}

export async function deleteFlashcardSet(id: string): Promise<void> {
  await apiClient.delete(`/study/flashcard-sets/${id}`);
}
