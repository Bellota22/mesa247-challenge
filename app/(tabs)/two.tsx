//app/(tabs)/two.tsx
import React, { useMemo } from "react";
import { View } from "react-native";
import { FlashList } from "@shopify/flash-list";

import { useFavoriteRestaurantsQuery } from "../../src/features/restaurants/queries";
import { RestaurantCard } from "../../src/features/restaurants/components/RestaurantCard";

import { useOnlineStatus } from "../../src/hooks/useOnlineStatus";
import { Screen } from "@/src/components/Screen";
import { OfflineBanner } from "@/src/components/OfflineBanner";
import { SkeletonCard } from "@/src/components/Skeleton";
import { ErrorState } from "@/src/components/ErrorState";
import { EmptyState } from "@/src/features/restaurants/components/EmptyState";

export default function FavoritesScreen() {
  const { isOnline } = useOnlineStatus();

  const { data, isLoading, isError, error, refetch } =
    useFavoriteRestaurantsQuery();

  const items = useMemo(() => data?.items ?? [], [data]);

  return (
    <Screen>
      <OfflineBanner visible={!isOnline && items.length > 0} />

      <View style={{ flex: 1, paddingTop: 12 }}>
        {isLoading ? (
          <FlashList
            data={[1, 2, 3, 4]}
            keyExtractor={(x) => String(x)}
            renderItem={() => (
              <View style={{ paddingHorizontal: 16, paddingBottom: 12 }}>
                <SkeletonCard />
              </View>
            )}
          />
        ) : isError ? (
          <View style={{ paddingHorizontal: 16, paddingTop: 24 }}>
            <ErrorState
              title="No pudimos cargar tus favoritos"
              description={
                error instanceof Error ? error.message : "Error inesperado"
              }
              onRetry={refetch}
            />
          </View>
        ) : items.length === 0 ? (
          <View style={{ paddingHorizontal: 16, paddingTop: 24 }}>
            <EmptyState
              title="Aún no tienes favoritos"
              description="Marca restaurantes con el corazón para verlos aquí."
            />
          </View>
        ) : (
          <FlashList
            data={items}
            keyExtractor={(r) => r.id}
            contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 24 }}
            renderItem={({ item }) => (
              <View style={{ paddingBottom: 12 }}>
                <RestaurantCard restaurant={item} />
              </View>
            )}
          />
        )}
      </View>
    </Screen>
  );
}
