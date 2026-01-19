//app/restaurant/[id].tsx
import React, { useMemo } from "react";
import { ScrollView, View } from "react-native";
import { Stack, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";

import {
  useRestaurantQuery,
  useToggleFavoriteMutation,
} from "../../src/features/restaurants/queries";
import {
  resolveRestaurantImage,
  restaurantPlaceholder,
} from "@/src/features/restaurants/restaurantImages";

import { useOnlineStatus } from "../../src/hooks/useOnlineStatus";
import { FavoriteIconButton } from "../../src/features/restaurants/components/FavoriteIconButton";
import { useTheme } from "@/src/components/useTheme";
import { Screen } from "@/src/components/Screen";
import { OfflineBanner } from "@/src/components/OfflineBanner";
import { SkeletonBlock } from "@/src/components/Skeleton";
import { ErrorState } from "@/src/components/ErrorState";
import { Text } from "@/src/components/Text";
import { Chip } from "@/src/components/Chip";
import { Button } from "@/src/components/Button";

export default function RestaurantDetailScreen() {
  const { colors } = useTheme();
  const { isOnline } = useOnlineStatus();

  const params = useLocalSearchParams<{ id: string }>();
  const id = params.id;

  const { data, isLoading, isError, error, refetch } = useRestaurantQuery(id);
  const toggleFav = useToggleFavoriteMutation();

  const isFavorite = data?.isFavorite ?? false;

  const headerRight = useMemo(() => {
    return (
      <FavoriteIconButton
        isFavorite={isFavorite}
        onPress={() => toggleFav.mutate({ id })}
      />
    );
  }, [isFavorite, toggleFav, id]);

  return (
    <Screen>
      <Stack.Screen
        options={{
          title: data?.name ?? "Restaurante",
          headerRight: () => headerRight,
        }}
      />

      <OfflineBanner visible={!isOnline && !!data} />

      {isLoading ? (
        <View style={{ padding: 16, gap: 12 }}>
          <SkeletonBlock height={220} radius={16} />
          <SkeletonBlock height={18} radius={8} />
          <SkeletonBlock height={18} radius={8} widthPct={0.7} />
          <SkeletonBlock height={12} radius={6} widthPct={0.9} />
          <SkeletonBlock height={12} radius={6} widthPct={0.85} />
        </View>
      ) : isError ? (
        <View style={{ padding: 16, paddingTop: 24 }}>
          <ErrorState
            title="No pudimos cargar el restaurante"
            description={
              error instanceof Error ? error.message : "Error inesperado"
            }
            onRetry={refetch}
          />
        </View>
      ) : !data ? null : (
        <ScrollView contentContainerStyle={{ paddingBottom: 28 }}>
          <Image
            source={resolveRestaurantImage(data.image, data.imageUrl)}
            placeholder={restaurantPlaceholder()}
            transition={200}
            contentFit="cover"
            style={{ width: "100%", height: 240, backgroundColor: colors.card }}
          />

          <View style={{ padding: 16, gap: 12 }}>
            <View style={{ gap: 6 }}>
              <Text variant="h1">{data.name}</Text>

              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
                {data.categories.map((c) => (
                  <Chip key={c.id} label={c.name} />
                ))}
              </View>

              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
              >
                <View
                  style={{ flexDirection: "row", alignItems: "center", gap: 6 }}
                >
                  <Ionicons name="star" size={16} color={colors.warning} />
                  <Text variant="body">
                    {data.rating.toFixed(1)} ({data.reviewCount})
                  </Text>
                </View>

                <Text variant="body" style={{ color: colors.muted }}>
                  • {data.priceLabel}
                </Text>

                <Text variant="body" style={{ color: colors.muted }}>
                  • {data.distanceKm.toFixed(1)} km
                </Text>

                <View
                  style={{ flexDirection: "row", alignItems: "center", gap: 6 }}
                >
                  <View
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: 999,
                      backgroundColor: data.openNow
                        ? colors.success
                        : colors.muted,
                    }}
                  />
                  <Text variant="body" style={{ color: colors.muted }}>
                    {data.openNow ? "Abierto" : "Cerrado"}
                  </Text>
                </View>
              </View>
            </View>

            {/* About */}
            <View style={{ gap: 6 }}>
              <Text variant="h2">Acerca de</Text>
              <Text variant="body" style={{ color: colors.muted }}>
                {data.about}
              </Text>
            </View>

            {/* Hours */}
            <View style={{ gap: 6 }}>
              <Text variant="h2">Horarios</Text>
              <Text variant="body" style={{ color: colors.muted }}>
                {data.hours}
              </Text>
            </View>

            {/* Reviews */}
            <View style={{ gap: 10 }}>
              <Text variant="h2">Reseñas</Text>

              {data.reviews.map((r) => (
                <View
                  key={r.id}
                  style={{
                    backgroundColor: colors.card,
                    borderRadius: 14,
                    padding: 12,
                    borderWidth: 1,
                    borderColor: colors.border,
                    gap: 6,
                  }}
                >
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 10,
                    }}
                  >
                    <Text variant="body" style={{ fontWeight: "700" }}>
                      {r.author}
                    </Text>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 4,
                      }}
                    >
                      <Ionicons name="star" size={14} color={colors.warning} />
                      <Text variant="body" style={{ color: colors.muted }}>
                        {r.rating.toFixed(1)}
                      </Text>
                    </View>
                    <Text variant="body" style={{ color: colors.muted }}>
                      • {r.date}
                    </Text>
                  </View>

                  <Text variant="body" style={{ color: colors.muted }}>
                    {r.comment}
                  </Text>
                </View>
              ))}
            </View>

            {/* CTA */}
            <View style={{ paddingTop: 8 }}>
              <Button
                label="Reservar"
                variant="primary"
                disabled
                onPress={() => {}}
              />
              <Text
                variant="caption"
                style={{ color: colors.muted, marginTop: 8 }}
              >
                * CTA mockeado para el challenge.
              </Text>
            </View>
          </View>
        </ScrollView>
      )}
    </Screen>
  );
}
