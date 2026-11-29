"use client";

import { useDashboardParams } from "../../../dashboard/use-dashboard-params";
import { SummaryDetail } from "./summary-detail";
import { SummaryList } from "./summary-list";

/** Centre zone of the Summaries view: the list, or one summary when `item` is set. */
export function SummariesView() {
  const { itemId } = useDashboardParams();
  return itemId ? (
    <SummaryDetail key={itemId} itemId={itemId} />
  ) : (
    <SummaryList />
  );
}
