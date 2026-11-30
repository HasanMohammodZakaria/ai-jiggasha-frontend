"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { NavItem } from "./nav-item";

import { useCurrentUser } from "../../features/auth/queries";
import { cn } from "../../lib/utils";
import { JiggashaLogo } from "../brand/jiggasha-logo";
import { Button, buttonVariants } from "../ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";
import { NAV_LINKS } from "./nav-links";

/**
 * Menu drawer for widths below `lg`. Built on shadcn Sheet (Radix Dialog), so focus is
 * trapped while open, Escape and the backdrop close it, and focus returns to the trigger.
 */
export function MobileNav() {
  const { data: user } = useCurrentUser();

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="size-11 lg:hidden"
          aria-label="Open menu"
        >
          <Menu aria-hidden="true" strokeWidth={1.75} className="size-5" />
        </Button>
      </SheetTrigger>

      <SheetContent
        side="right"
        className="flex w-72 max-w-[85vw] flex-col gap-0 border-border-strong p-0 ease-out data-open:duration-300 data-closed:duration-200"
      >
        <SheetHeader className="border-b border-border p-4 pr-14">
          <JiggashaLogo />
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <SheetDescription className="sr-only">
            Site navigation and account actions.
          </SheetDescription>
        </SheetHeader>

        <nav aria-label="Mobile" className="flex flex-col gap-1 p-4">
          {NAV_LINKS.map((link) => (
            <SheetClose asChild key={link.href}>
              <NavItem
                link={link}
                className="flex h-11 items-center rounded-md px-3 text-base transition-colors"
                activeClassName="bg-accent-soft font-medium text-foreground"
                inactiveClassName="text-foreground hover:bg-accent"
              />
            </SheetClose>
          ))}
        </nav>

        <div className="mt-auto flex flex-col gap-2 border-t border-border p-4 sm:hidden">
          {user ? (
            <SheetClose asChild>
              <Link
                href="/dashboard"
                className={cn(buttonVariants(), "h-11 w-full")}
              >
                Dashboard
              </Link>
            </SheetClose>
          ) : (
            <>
              <SheetClose asChild>
                <Link
                  href="/register"
                  className={cn(buttonVariants(), "h-11 w-full")}
                >
                  Get started
                </Link>
              </SheetClose>
              <SheetClose asChild>
                <Link
                  href="/login"
                  className={cn(
                    buttonVariants({ variant: "outline" }),
                    "h-11 w-full",
                  )}
                >
                  Log in
                </Link>
              </SheetClose>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
