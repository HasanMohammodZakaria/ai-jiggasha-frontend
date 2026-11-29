"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";

import { useCurrentUser } from "../queries";

/** The reset link must keep working for someone who happens to be signed in. */
const EXEMPT_PATHS = ["/reset-password"];

/** Sends signed-in visitors from the auth pages to the dashboard. */
export function RedirectIfAuthenticated({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: user } = useCurrentUser();

  const exempt = EXEMPT_PATHS.includes(pathname);
  const shouldRedirect = Boolean(user) && !exempt;

  useEffect(() => {
    if (shouldRedirect) {
      router.replace("/dashboard");
    }
  }, [shouldRedirect, router]);

  if (shouldRedirect) {
    return null;
  }

  return <>{children}</>;
}
