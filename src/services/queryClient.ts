//src/services/queryClient.ts
import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 30, // 30s "fresh"
      gcTime: 1000 * 60 * 30, // 30min en cache
      retry: (failureCount, error) => {
        // Evita loops eternos; suficiente para challenge.
        return failureCount < 2;
      },
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 0,
    },
  },
});
