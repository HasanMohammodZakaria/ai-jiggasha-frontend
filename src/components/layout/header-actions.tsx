"use client";

import Link from "next/link";

import { useCurrentUser } from "../../features/auth/queries";
import { cn } from "../../lib/utils";
import { buttonVariants } from "../ui/button";
import { UserMenu } from "./user-menu";

/**
 * Right side of the marketing header. Signed-out visitors (and everyone while the
 * session check is running) see Log in and Get started; signed-in students see
 * Dashboard and the account menu.
 */
export function HeaderActions() {
  const { data: user } = useCurrentUser();

  if (user) {
    return (
      <>
        <Link
          href="/dashboard"
          className={cn(buttonVariants({ variant: "ghost" }), "hidden h-10 px-4 sm:inline-flex")}
        >
          Dashboard
        </Link>
        <UserMenu user={user} />
      </>
    );
  }

  return (
    <div className="hidden items-center gap-2 sm:flex">
      <Link href="/login" className={cn(buttonVariants({ variant: "ghost" }), "h-10 px-4")}>
        Log in
      </Link>
      <Link href="/register" className={cn(buttonVariants(), "h-10 px-4")}>
        Get started
      </Link>
    </div>
  );
}
