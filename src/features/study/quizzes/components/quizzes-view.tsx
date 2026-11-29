"use client";

import { useDashboardParams } from "../../../dashboard/use-dashboard-params";
import { QuizDetail } from "./quiz-detail";
import { QuizList } from "./quiz-list";

/** Centre zone of the Quizzes view: the list, or one quiz when `item` is set. */
export function QuizzesView() {
  const { itemId } = useDashboardParams();
  return itemId ? <QuizDetail key={itemId} itemId={itemId} /> : <QuizList />;
}
