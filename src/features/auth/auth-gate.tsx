"use client";

import { useRouter } from "next/navigation";
import { createContext, useContext, useEffect, type ReactNode } from "react";

import { ErrorState } from "../../components/shared/error-state";
import { Skeleton } from "../../components/ui/skeleton";
import { getErrorMessage } from "../../lib/api/errors";
import { consumeSessionExpiredFlag } from "../../lib/api/session";
import type { User } from "../../types/auth";
import { useCurrentUser } from "./queries";

type AuthContextValue = {
  user: User;
};

const AuthContext = createContext<AuthContextValue | null>(null);

/** The signed-in user. Only available below AuthGate. */
export function useAuth(): AuthContextValue {
  const value = useContext(AuthContext);
  if (!value) {
    throw new Error("useAuth must be used inside AuthGate.");
  }
  return value;
}

function AuthGateSkeleton() {
  return (
    <div className="min-h-dvh" aria-busy="true" aria-label="Loading your workspace">
      <div className="flex h-16 items-center justify-between border-b border-border px-4 sm:px-6">
        <Skeleton className="h-6 w-28 rounded-md" />
        <Skeleton className="size-9 rounded-full" />
      </div>
      <div className="mx-auto max-w-6xl space-y-4 px-4 py-10 sm:px-6">
        <Skeleton className="h-8 w-64 rounded-md" />
        <Skeleton className="h-4 w-full max-w-md rounded-md" />
        <Skeleton className="h-40 w-full rounded-xl" />
      </div>
    </div>
  );
}

/**
 * Wraps every signed-in route. Signed-out visitors are sent to /login, and a session
 * that died mid-use goes there with a short notice.
 */
export function AuthGate({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { data: user, isPending, isError, error, refetch } = useCurrentUser();

  useEffect(() => {
    if (!isPending && !isError && user === null) {
      router.replace(consumeSessionExpiredFlag() ? "/login?reason=expired" : "/login");
    }
  }, [isPending, isError, user, router]);

  if (isError) {
    return (
      <ErrorState
        title="Can't load your account"
        message={getErrorMessage(error)}
        onRetry={() => void refetch()}
      />
    );
  }

  if (isPending || !user) {
    return <AuthGateSkeleton />;
  }

  return <AuthContext.Provider value={{ user }}>{children}</AuthContext.Provider>;
}
