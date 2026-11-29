"use client";

import { useDashboardParams } from "../../../dashboard/use-dashboard-params";
import { FlashcardSetDetail } from "./flashcard-set-detail";
import { FlashcardSetList } from "./flashcard-set-list";

/** Centre zone of the Flashcards view: the list, or one set when `item` is set. */
export function FlashcardsView() {
  const { itemId } = useDashboardParams();
  return itemId ? (
    <FlashcardSetDetail key={itemId} itemId={itemId} />
  ) : (
    <FlashcardSetList />
  );
}
