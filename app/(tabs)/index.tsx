//app/(tabs)/index.tsx
import React, { useMemo, useState } from "react";
import { RefreshControl, View } from "react-native";
import { FlashList } from "@shopify/flash-list";

import { useTheme } from "../../src/components/useTheme";
import { useLayout } from "../../src/components/useLayout";
import { Screen } from "@/src/components/Screen";
import { OfflineBanner } from "@/src/components/OfflineBanner";
import { useDebouncedValue } from "@/src/hooks/useDebounceValue";
import { useOnlineStatus } from "@/src/hooks/useOnlineStatus";
import { SortKey } from "@/src/features/restaurants/type";
import { RestaurantCard } from "@/src/features/restaurants/components/RestaurantCard";
import { useRestaurantsInfiniteQuery } from "@/src/features/restaurants/queries";
import { FiltersBar } from "@/src/features/restaurants/components/FiltersBar";
import { SearchBar } from "@/src/features/restaurants/components/SearchBar";
import { EmptyState } from "@/src/features/restaurants/components/EmptyState";
import { ErrorState } from "@/src/components/ErrorState";
import { SkeletonCard } from "@/src/components/Skeleton";

export default function HomeScreen() {
  const { colors } = useTheme();
  const { isOnline } = useOnlineStatus();
  const { container, listContent } = useLayout();

  const [q, setQ] = useState("");
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const [priceRange, setPriceRange] = useState<number | null>(null);
  const [openNow, setOpenNow] = useState(false);
  const [sort, setSort] = useState<SortKey>("recommended");

  const debouncedQ = useDebouncedValue(q, 350);

  const params = useMemo(
    () => ({
      q: debouncedQ.trim() || undefined,
      categoryId: categoryId || undefined,
      priceRange: priceRange || undefined,
      openNow: openNow || undefined,
      sort,
    }),
    [debouncedQ, categoryId, priceRange, openNow, sort]
  );

  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isRefetching,
  } = useRestaurantsInfiniteQuery(params);

  const items = useMemo(() => {
    const pages = data?.pages ?? [];
    return pages.flatMap((p) => p.items);
  }, [data]);

  const showSavedDataBanner = !isOnline && items.length > 0;

  return (
    <Screen padded={false}>
      <View style={[container, { paddingTop: 12 }]}>
        <OfflineBanner visible={showSavedDataBanner} />
      </View>

      <View style={[container, { paddingTop: 10 }]}>
        <SearchBar value={q} onChange={setQ} />
        <View style={{ height: 10 }} />
        <FiltersBar
          categoryId={categoryId}
          onChangeCategory={setCategoryId}
          priceRange={priceRange}
          onChangePriceRange={setPriceRange}
          openNow={openNow}
          onToggleOpenNow={() => setOpenNow((v) => !v)}
          sort={sort}
          onChangeSort={setSort}
        />
      </View>

      <View style={{ flex: 1, paddingTop: 10 }}>
        {isLoading ? (
          <FlashList
            data={[1, 2, 3, 4, 5, 6]}
            keyExtractor={(x) => String(x)}
            contentContainerStyle={listContent}
            renderItem={() => (
              <View style={{ paddingBottom: 12 }}>
                <SkeletonCard />
              </View>
            )}
          />
        ) : isError && items.length === 0 ? (
          <View style={[container, { paddingTop: 24 }]}>
            <ErrorState
              title="No pudimos cargar el feed"
              description={
                error instanceof Error ? error.message : "Error inesperado"
              }
              onRetry={refetch}
            />
          </View>
        ) : items.length === 0 ? (
          <View style={[container, { paddingTop: 24 }]}>
            <EmptyState
              title="Sin resultados"
              description="Prueba ajustando tu búsqueda o filtros."
              onAction={() => {
                setQ("");
                setCategoryId(null);
                setPriceRange(null);
                setOpenNow(false);
                setSort("recommended");
              }}
              actionLabel="Limpiar filtros"
            />
          </View>
        ) : (
          <FlashList
            data={items}
            keyExtractor={(r) => r.id}
            contentContainerStyle={listContent}
            renderItem={({ item }) => (
              <View style={{ paddingBottom: 12 }}>
                <RestaurantCard restaurant={item} />
              </View>
            )}
            onEndReached={() => {
              if (hasNextPage && !isFetchingNextPage) fetchNextPage();
            }}
            onEndReachedThreshold={0.4}
            ListFooterComponent={
              isFetchingNextPage ? (
                <View style={{ paddingTop: 8, paddingBottom: 16 }}>
                  <SkeletonCard />
                </View>
              ) : null
            }
            refreshControl={
              <RefreshControl
                tintColor={colors.text}
                refreshing={isRefetching}
                onRefresh={refetch}
              />
            }
          />
        )}
      </View>
    </Screen>
  );
}
