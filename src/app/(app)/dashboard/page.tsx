import type { Metadata } from "next";

import { DashboardShell } from "../../../features/dashboard/components/dashboard-shell";
import { DashboardUiProvider } from "../../../features/dashboard/dashboard-context";

export const metadata: Metadata = { title: "Dashboard" };

export default function DashboardPage() {
  return (
    <DashboardUiProvider>
      <DashboardShell />
    </DashboardUiProvider>
  );
}
