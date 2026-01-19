//src/providers/AppProviders.tsx
import React from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { PersistQueryClientProvider } from "@tanstack/react-query-persist-client";
import { createAsyncStoragePersister } from "@tanstack/query-async-storage-persister";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { queryClient } from "../services/queryClient";
import { logger } from "../services/logger";

const persister = createAsyncStoragePersister({
  storage: AsyncStorage,
  throttleTime: 1000,
});

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <SafeAreaProvider>
      <PersistQueryClientProvider
        client={queryClient}
        persistOptions={{
          persister,
          maxAge: 1000 * 60 * 60 * 24,
          buster: "mesa247-v1",
          dehydrateOptions: {
            shouldDehydrateQuery: (q) => {
              return (
                Array.isArray(q.queryKey) && typeof q.queryKey[0] === "string"
              );
            },
          },
        }}
        onSuccess={() => {
          logger.info("React Query cache rehydrated");
        }}
      >
        {children}
      </PersistQueryClientProvider>
    </SafeAreaProvider>
  );
}
