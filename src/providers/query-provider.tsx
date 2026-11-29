"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect, useState, type ReactNode } from "react";

import { normalizeApiError } from "../lib/api/errors";
import { queryKeys } from "../lib/api/query-keys";
import { setSessionExpiredHandler } from "../lib/api/session";

function makeQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 30_000,
        // Window-focus refetching is switched on per query where it helps (documents only).
        refetchOnWindowFocus: false,
        retry: (failureCount, error) => {
          const { status } = normalizeApiError(error);
          if (status >= 400 && status < 500) {
            return false;
          }
          return failureCount < 1;
        },
      },
      mutations: {
        // Writes and AI calls must never run twice by themselves.
        retry: false,
      },
    },
  });
}

export function QueryProvider({ children }: { children: ReactNode }) {
  const [queryClient] = useState(makeQueryClient);

  useEffect(() => {
    // The refresh interceptor reports a dead session here. Everything except the auth
    // entry is dropped, and the current user becomes null so AuthGate can redirect.
    setSessionExpiredHandler(() => {
      void queryClient.cancelQueries();
      queryClient.removeQueries({ predicate: (query) => query.queryKey[0] !== "auth" });
      queryClient.setQueryData(queryKeys.auth.me(), null);
    });
    return () => setSessionExpiredHandler(null);
  }, [queryClient]);

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
