//src/features/restaurants/components/FiltersBar.tsx
import React, { useEffect, useMemo, useState } from "react";
import { ScrollView, View } from "react-native";
import { listCategories } from "../fakeApi";
import { SortKey } from "../type";
import { useTheme } from "../../../components/useTheme";
import { Chip } from "@/src/components/Chip";
import { Text } from "@/src/components/Text";

type Cat = { id: string; name: string };

export function FiltersBar({
  categoryId,
  onChangeCategory,
  priceRange,
  onChangePriceRange,
  openNow,
  onToggleOpenNow,
  sort,
  onChangeSort,
}: {
  categoryId: string | null;
  onChangeCategory: (id: string | null) => void;
  priceRange: number | null;
  onChangePriceRange: (v: number | null) => void;
  openNow: boolean;
  onToggleOpenNow: () => void;
  sort: SortKey;
  onChangeSort: (v: SortKey) => void;
}) {
  const { colors } = useTheme();
  const [cats, setCats] = useState<Cat[]>([]);

  useEffect(() => {
    listCategories().then(setCats);
  }, []);

  const prices = useMemo(() => [1, 2, 3, 4], []);

  return (
    <View style={{ gap: 10 , paddingRight: 12 }}>
      {/* Categories */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 8 }}
      >
        <Chip
          label="Todos"
          selected={!categoryId}
          onPress={() => onChangeCategory(null)}
        />
        {cats.map((c) => (
          <Chip
            key={c.id}
            label={c.name}
            selected={categoryId === c.id}
            onPress={() => onChangeCategory(categoryId === c.id ? null : c.id)}
          />
        ))}
      </ScrollView>

      {/* Price + Open Now */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 8 }}
      >
        <Chip
          label="Abierto ahora"
          selected={openNow}
          onPress={onToggleOpenNow}
        />
        {prices.map((p) => (
          <Chip
            key={p}
            label={"$".repeat(p)}
            selected={priceRange === p}
            onPress={() => onChangePriceRange(priceRange === p ? null : p)}
          />
        ))}
      </ScrollView>

      {/* Sort */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 8 }}
      >
        <Text
          variant="caption"
          style={{ color: colors.muted, paddingTop: 8, paddingRight: 6 }}
        >
          Orden:
        </Text>

        <Chip
          label="Recomendado"
          selected={sort === "recommended"}
          onPress={() => onChangeSort("recommended")}
        />
        <Chip
          label="Mejor rating"
          selected={sort === "rating"}
          onPress={() => onChangeSort("rating")}
        />
        <Chip
          label="Cerca"
          selected={sort === "nearby"}
          onPress={() => onChangeSort("nearby")}
        />
      </ScrollView>
    </View>
  );
}
