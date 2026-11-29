"use client";

import { PanelLeft, PanelRight } from "lucide-react";
import Link from "next/link";

import { JiggashaLogo } from "../../../components/brand/jiggasha-logo";
import { ThemeToggle } from "../../../components/layout/theme-toggle";
import { UserMenu } from "../../../components/layout/user-menu";
import { Button } from "../../../components/ui/button";
import { useAuth } from "../../auth/auth-gate";
import { useDashboardUi } from "../dashboard-context";

export function AppHeader() {
  const { user } = useAuth();
  const { isXl, leftOpen, rightOpen, rightCollapsed, toggleLeft, toggleRight } =
    useDashboardUi();

  const rightExpanded = isXl ? !rightCollapsed : rightOpen;
  const rightLabel = isXl
    ? rightCollapsed
      ? "Show sources panel"
      : "Hide sources panel"
    : "Open sources panel";

  return (
    <header className="flex h-14 shrink-0 items-center gap-1 border-b border-border bg-canvas px-2 sm:gap-2 sm:px-4">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="size-11 lg:hidden"
        aria-label="Open library and chats"
        aria-expanded={leftOpen}
        onClick={toggleLeft}
      >
        <PanelLeft aria-hidden="true" strokeWidth={1.75} className="size-5" />
      </Button>

      <Link href="/" aria-label="Jiggasha home" className="rounded-md">
        <JiggashaLogo variant="mark" className="sm:hidden" />
        <JiggashaLogo className="hidden sm:inline-flex" showSubtitle />
      </Link>

      <div className="ml-auto flex items-center gap-1 sm:gap-2">
        <ThemeToggle />
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="size-11 lg:size-9"
          aria-label={rightLabel}
          aria-expanded={rightExpanded}
          onClick={toggleRight}
        >
          <PanelRight
            aria-hidden="true"
            strokeWidth={1.75}
            className="size-5"
          />
        </Button>
        <UserMenu user={user} />
      </div>
    </header>
  );
}
