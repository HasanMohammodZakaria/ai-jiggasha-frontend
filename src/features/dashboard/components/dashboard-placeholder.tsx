"use client";

import Link from "next/link";

import { JiggashaLogo } from "../../../components/brand/jiggasha-logo";
import { ThemeToggle } from "../../../components/layout/theme-toggle";
import { UserMenu } from "../../../components/layout/user-menu";
import { PageContainer } from "../../../components/shared/page-container";
import { useAuth } from "../../auth/auth-gate";

/** Temporary page that proves the session works. Step 3B replaces it with the real shell. */
export function DashboardPlaceholder() {
  const { user } = useAuth();
  const firstName = user.fullName.trim().split(/\s+/)[0] ?? user.fullName;

  return (
    <div className="flex min-h-dvh flex-col overflow-x-clip">
      <header className="border-b border-border">
        <PageContainer className="flex h-16 items-center justify-between">
          <Link href="/" aria-label="Jiggasha home" className="rounded-md">
            <JiggashaLogo />
          </Link>
          <div className="flex items-center gap-1 sm:gap-2">
            <ThemeToggle />
            <UserMenu user={user} />
          </div>
        </PageContainer>
      </header>

      <main className="flex-1">
        <PageContainer className="py-10">
          <h1 className="text-2xl font-semibold tracking-tight">Welcome, {firstName}</h1>
          <p className="measure mt-2 text-muted-foreground">
            You are signed in. The study workspace is built in the next step.
          </p>
        </PageContainer>
      </main>
    </div>
  );
}
