import type { SummaryLength } from "../../../types/study";

export const SUMMARY_LENGTHS: {
  value: SummaryLength;
  label: string;
  hint: string;
}[] = [
  { value: "SHORT", label: "Short", hint: "A brief overview." },
  { value: "MEDIUM", label: "Medium", hint: "A balanced overview." },
  { value: "DETAILED", label: "Detailed", hint: "The most thorough version." },
];

export function formatSummaryLength(length: SummaryLength): string {
  return SUMMARY_LENGTHS.find((item) => item.value === length)?.label ?? length;
}
