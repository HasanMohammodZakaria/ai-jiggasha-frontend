"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";

export const DASHBOARD_VIEWS = [
  "chat",
  "summaries",
  "flashcards",
  "quizzes",
] as const;
export type DashboardView = (typeof DASHBOARD_VIEWS)[number];

type ParamKey = "view" | "chat" | "doc" | "subject" | "item";
export type ParamPatch = Partial<Record<ParamKey, string | null>>;

function isDashboardView(value: string | null): value is DashboardView {
  return (
    value !== null && (DASHBOARD_VIEWS as readonly string[]).includes(value)
  );
}

/**
 * Dashboard state kept in the URL (section 5.1): view, chat, doc, subject, item.
 * A null value removes the parameter. "chat" is the default view, so it is omitted.
 */
export function useDashboardParams() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const rawView = searchParams.get("view");
  const view: DashboardView = isDashboardView(rawView) ? rawView : "chat";

  const setParams = useCallback(
    (patch: ParamPatch) => {
      const next = new URLSearchParams(searchParams.toString());
      for (const [key, value] of Object.entries(patch)) {
        if (value) {
          next.set(key, value);
        } else {
          next.delete(key);
        }
      }
      const query = next.toString();
      router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
    },
    [pathname, router, searchParams],
  );

  const setView = useCallback(
    (nextView: DashboardView) =>
      setParams({ view: nextView === "chat" ? null : nextView, item: null }),
    [setParams],
  );
  const setChatId = useCallback(
    (id: string | null) => setParams({ chat: id }),
    [setParams],
  );
  const setDocId = useCallback(
    (id: string | null) => setParams({ doc: id }),
    [setParams],
  );
  const setSubjectId = useCallback(
    (id: string | null) => setParams({ subject: id }),
    [setParams],
  );
  const setItemId = useCallback(
    (id: string | null) => setParams({ item: id }),
    [setParams],
  );

  return {
    view,
    chatId: searchParams.get("chat"),
    docId: searchParams.get("doc"),
    subjectId: searchParams.get("subject"),
    itemId: searchParams.get("item"),
    setParams,
    setView,
    setChatId,
    setDocId,
    setSubjectId,
    setItemId,
  };
}
