import { downloadFile } from "../../lib/api/download";

/** Markdown file. The name comes from the server, "summary.md" is only the fallback. */
export function exportSummary(id: string): Promise<void> {
  return downloadFile(`/exports/summaries/${id}`, "summary.md");
}
