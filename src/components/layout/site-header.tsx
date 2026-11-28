import Link from "next/link";

import { cn } from "../../lib/utils";
import { JiggashaLogo } from "../brand/jiggasha-logo";
import { PageContainer } from "../shared/page-container";
import { buttonVariants } from "../ui/button";
import { MobileNav } from "./mobile-nav";
import { NAV_LINKS } from "./nav-links";
import { ThemeToggle } from "./theme-toggle";

/**
 * Marketing header. Signed-out actions only for now; the signed-in variant
 * (Dashboard and user menu) is added together with authentication in Step 3A.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <PageContainer className="flex h-16 items-center justify-between gap-3">
        <Link href="/" aria-label="Jiggasha home" className="rounded-md">
          <JiggashaLogo />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <ThemeToggle />
          <div className="hidden items-center gap-2 sm:flex">
            <Link
              href="/login"
              className={cn(buttonVariants({ variant: "ghost" }), "h-10 px-4")}
            >
              Log in
            </Link>
            <Link
              href="/register"
              className={cn(buttonVariants(), "h-10 px-4")}
            >
              Get started
            </Link>
          </div>
          <MobileNav />
        </div>
      </PageContainer>
    </header>
  );
}
