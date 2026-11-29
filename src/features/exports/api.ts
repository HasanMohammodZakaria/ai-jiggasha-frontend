import { downloadFile } from "../../lib/api/download";
import type { FlashcardExportFormat } from "../../types/study";

/** Markdown file. The name comes from the server, "summary.md" is only the fallback. */
export function exportSummary(id: string): Promise<void> {
  return downloadFile(`/exports/summaries/${id}`, "summary.md");
}

/** CSV (UTF-8 with BOM, opens correctly in Excel) or JSON. */
export function exportFlashcardSet(
  id: string,
  format: FlashcardExportFormat,
): Promise<void> {
  return downloadFile(
    `/exports/flashcard-sets/${id}?format=${format}`,
    `flashcards.${format}`,
  );
}
