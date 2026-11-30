import Link from "next/link";

import { JiggashaLogo } from "../brand/jiggasha-logo";
import { PageContainer } from "../shared/page-container";
import { HeaderActions } from "./header-actions";
import { MobileNav } from "./mobile-nav";
import { NAV_LINKS } from "./nav-links";
import { NavItem } from "./nav-item";
import { ThemeToggle } from "./theme-toggle";

/** Marketing header. The right-hand actions depend on whether a student is signed in. */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <PageContainer className="flex h-16 items-center justify-between gap-3">
        <Link href="/" aria-label="Jiggasha home" className="rounded-md">
          <JiggashaLogo />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <NavItem
              key={link.href}
              link={link}
              className="rounded-md px-3 py-2 text-sm transition-colors"
              activeClassName="bg-accent-soft font-medium text-foreground"
              inactiveClassName="text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            />
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <ThemeToggle />
          <HeaderActions />
          <MobileNav />
        </div>
      </PageContainer>
    </header>
  );
}
