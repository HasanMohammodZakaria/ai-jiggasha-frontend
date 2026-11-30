import type { Metadata } from "next";
import { ChevronRight, FileText } from "lucide-react";
import Link from "next/link";

import { BrandMark, JiggashaLogo } from "../components/brand/jiggasha-logo";
import { NAV_LINKS } from "../components/layout/nav-links";
import { ThemeToggle } from "../components/layout/theme-toggle";
import { PageContainer } from "../components/shared/page-container";
import { buttonVariants } from "../components/ui/button";
import { cn } from "../lib/utils";

export const metadata: Metadata = { title: "Page not found" };

const NUMERAL_CLASSES =
  "bg-linear-to-b from-foreground to-foreground/15 bg-clip-text text-[6.5rem] font-semibold leading-none tracking-tighter text-transparent sm:text-[10rem] md:text-[12rem]";

const ENTER =
  "animate-in fade-in-0 slide-in-from-bottom-3 fill-mode-backwards duration-700";

const QUICK_LINKS = [...NAV_LINKS, { label: "Log in", href: "/login" }];

/** Shown for every address that does not exist. Built only from the theme tokens. */
export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col overflow-x-clip">
      <header className="relative z-10 border-b border-border">
        <PageContainer className="flex h-16 items-center justify-between">
          <Link href="/" aria-label="Jiggasha home" className="rounded-md">
            <JiggashaLogo />
          </Link>
          <ThemeToggle />
        </PageContainer>
      </header>

      <main className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-12 sm:py-16">
        {/* Dot grid that fades out towards the edges */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(var(--border-strong)_1px,transparent_1px)] opacity-60 mask-[radial-gradient(ellipse_at_center,black,transparent_70%)]"
        />
        {/* Soft accent glow from the top */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(60%_100%_at_50%_0%,var(--accent-soft),transparent)]"
        />

        <div className="relative w-full max-w-3xl text-center">
          {/* Decorative cards echo the product: a note and a "not found" chat answer */}
          <div
            aria-hidden="true"
            className="absolute -left-6 top-10 hidden w-44 -rotate-6 rounded-xl border border-border bg-card p-3 text-left lg:block"
          >
            <div className="mb-2.5 flex items-center gap-1.5 text-xs text-subtle-foreground">
              <FileText strokeWidth={1.75} className="size-3.5" />
              notes.pdf
            </div>
            <div className="space-y-1.5">
              <div className="h-1.5 w-full rounded-full bg-border" />
              <div className="h-1.5 w-5/6 rounded-full bg-border" />
              <div className="h-1.5 w-2/3 rounded-full bg-border" />
            </div>
          </div>
          <div
            aria-hidden="true"
            className="absolute -right-6 top-28 hidden w-56 rotate-3 rounded-xl border border-border bg-card p-3 text-left lg:block"
          >
            <p className="text-xs text-muted-foreground">
              Where did this page go?
            </p>
            <p className="mt-2 rounded-lg bg-accent-soft p-2 text-xs text-foreground">
              I could not find that in your notes.
              <span className="ml-1 inline-flex rounded-full border border-primary/40 px-1.5 text-[10px] text-primary">
                404
              </span>
            </p>
          </div>

          <p
            className={cn(
              ENTER,
              "inline-flex items-center gap-2 rounded-full border border-border-strong bg-accent-soft px-3 py-1 text-xs font-medium text-primary",
            )}
          >
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-primary"
            />
            Error 404
          </p>

          {/* 4 · book · 4: the open book of the logo stands in for the zero */}
          <div
            aria-hidden="true"
            className={cn(
              ENTER,
              "mt-6 flex select-none items-center justify-center gap-1 delay-100 sm:gap-3",
            )}
          >
            <span className={NUMERAL_CLASSES}>4</span>
            <span className="relative isolate flex items-center justify-center">
              <span className="absolute inset-0 -z-10 rounded-full bg-accent-soft blur-2xl" />
              <BrandMark size="lg" className="size-24 sm:size-36 md:size-44" />
            </span>
            <span className={NUMERAL_CLASSES}>4</span>
          </div>

          <div className={cn(ENTER, "delay-200")}>
            <h1 className="mt-6 text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl">
              We could not find that page
            </h1>
            <p className="mx-auto mt-3 max-w-md text-base text-muted-foreground">
              The address may be mistyped, or the page may have moved. Choose
              where to continue from below.
            </p>
            <p lang="bn" className="mt-2 text-sm text-muted-foreground">
              দুঃখিত, পৃষ্ঠাটি খুঁজে পাওয়া যায়নি।
            </p>
          </div>

          <div
            className={cn(
              ENTER,
              "mt-8 flex flex-col items-stretch justify-center gap-3 delay-300 sm:flex-row sm:items-center",
            )}
          >
            <Link
              href="/"
              className={cn(buttonVariants(), "h-11 gap-1.5 px-5")}
            >
              Back to home
              <ChevronRight
                aria-hidden="true"
                strokeWidth={1.75}
                className="size-4"
              />
            </Link>
            <Link
              href="/dashboard"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "h-11 px-5",
              )}
            >
              Open dashboard
            </Link>
          </div>

          <nav
            aria-label="Other pages"
            className={cn(
              ENTER,
              "mt-8 flex flex-wrap items-center justify-center gap-2 delay-500",
            )}
          >
            <span className="text-sm text-subtle-foreground">Or try:</span>
            {QUICK_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full border border-border px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </main>
    </div>
  );
}
