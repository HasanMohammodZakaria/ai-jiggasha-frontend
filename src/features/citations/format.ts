import type { Source } from "../../types/conversation";

/** "Page 3", "Pages 3 to 4", the section heading, or null when the source has no location. */
export function formatSourceLocation(source: Source): string | null {
  if (source.pageStart !== null) {
    if (source.pageEnd !== null && source.pageEnd !== source.pageStart) {
      return `Pages ${source.pageStart} to ${source.pageEnd}`;
    }
    return `Page ${source.pageStart}`;
  }
  return source.sectionLabel;
}

/** 0.683 becomes 68. */
export function formatMatchPercent(score: number): number {
  return Math.round(Math.min(1, Math.max(0, score)) * 100);
}
