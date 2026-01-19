//src/ui/useLayout.ts
import { useMemo } from "react";
import { useWindowDimensions, ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function useLayout() {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  // Gutters suaves para pantallas pequeñas
  const gutter = width < 360 ? 12 : 16;

  // Max width para tablet/web (evita UI "estirada" fea)
  const maxWidth = width >= 1024 ? 640 : width >= 768 ? 560 : 520;

  const bottomPad = insets.bottom + 24;

  const container = useMemo<ViewStyle>(
    () => ({
      width: "100%",
      maxWidth,
      alignSelf: "center",
      paddingHorizontal: gutter,
    }),
    [maxWidth, gutter]
  );

  // Útil para FlashList/FlatList contentContainerStyle
  const listContent = useMemo<ViewStyle>(
    () => ({
      width: "100%",
      maxWidth,
      alignSelf: "center",
      paddingHorizontal: gutter,
      paddingBottom: bottomPad,
    }),
    [maxWidth, gutter, bottomPad]
  );

  return { width, gutter, maxWidth, insets, bottomPad, container, listContent };
}
