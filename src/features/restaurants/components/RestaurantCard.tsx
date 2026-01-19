//src/features/restaurants/components/RestaurantCard.tsx
import React, { memo, useCallback } from "react";
import { Pressable, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Image } from "expo-image";

import { Restaurant } from "../type";
import { useTheme } from "../../../components/useTheme";
import { Text } from "../../../components/Text";
import { Chip } from "../../../components/Chip";
import { useToggleFavoriteMutation } from "../queries";
import { FavoriteIconButton } from "./FavoriteIconButton";
import {
  resolveRestaurantImage,
  restaurantPlaceholder,
} from "../restaurantImages";

function RestaurantCardInner({ restaurant }: { restaurant: Restaurant }) {
  const { colors, radius } = useTheme();
  const router = useRouter();
  const toggleFav = useToggleFavoriteMutation();

  const onOpen = useCallback(() => {
    router.push(`/restaurant/${restaurant.id}` as any);
  }, [router, restaurant.id]);

  return (
    <Pressable
      testID={`restaurant-card-${restaurant.id}`}
      accessibilityLabel={`restaurant-card-${restaurant.id}`}
      onPress={onOpen}
      style={({ pressed }) => [
        {
          backgroundColor: colors.card,
          borderRadius: radius.lg,
          borderWidth: 1,
          borderColor: colors.border,
          overflow: "hidden",
          opacity: pressed ? 0.92 : 1,
        },
      ]}
    >
      <View style={{ position: "relative" }}>
        <Image
          source={resolveRestaurantImage(restaurant.image, restaurant.imageUrl)}
          placeholder={restaurantPlaceholder()}
          transition={180}
          contentFit="cover"
          style={{
            width: "100%",
            height: 150,
            backgroundColor: colors.border,
          }}
        />

        <View style={{ position: "absolute", top: 10, right: 10 }}>
          <View
            style={{
              backgroundColor: "rgba(0,0,0,0.35)",
              borderRadius: 999,
              paddingHorizontal: 8,
              paddingVertical: 6,
            }}
          >
            <FavoriteIconButton
              isFavorite={restaurant.isFavorite}
              onPress={() => toggleFav.mutate({ id: restaurant.id })}
            />
          </View>
        </View>
      </View>

      <View style={{ padding: 12, gap: 8 }}>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
          }}
        >
          <Text variant="h2" numberOfLines={1} style={{ flex: 1 }}>
            {restaurant.name}
          </Text>

          <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
            <Ionicons name="star" size={16} color={colors.warning} />
            <Text variant="body">{restaurant.rating.toFixed(1)}</Text>
          </View>
        </View>

        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
          {restaurant.tags.slice(0, 3).map((t) => (
            <Chip key={t} label={t} />
          ))}
        </View>

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 10,
            flexWrap: "wrap",
          }}
        >
          <Text variant="body" style={{ color: colors.muted }}>
            {restaurant.priceLabel}
          </Text>

          <Text variant="body" style={{ color: colors.muted }}>
            • {restaurant.distanceKm.toFixed(1)} km
          </Text>

          <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
            <View
              style={{
                width: 8,
                height: 8,
                borderRadius: 999,
                backgroundColor: restaurant.openNow
                  ? colors.success
                  : colors.muted,
              }}
            />
            <Text variant="body" style={{ color: colors.muted }}>
              {restaurant.openNow ? "Abierto" : "Cerrado"}
            </Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

export const RestaurantCard = memo(RestaurantCardInner);
