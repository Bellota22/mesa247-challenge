//src/ui/components/OfflineBanner.tsx
import React from "react";
import { View, ViewStyle } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { Text } from "./Text";
import { useTheme } from "./useTheme";

export function OfflineBanner({
  visible,
  message = "Sin conexión, mostrando datos guardados",
  style,
}: {
  visible: boolean;
  message?: string;
  style?: ViewStyle;
}) {
  const { colors, radius } = useTheme();

  if (!visible) return null;

  return (
    <View
      style={[
        {
          backgroundColor: colors.card,
          borderRadius: radius.lg,
          borderWidth: 1,
          borderColor: colors.border,
          paddingVertical: 10,
          paddingHorizontal: 12,
          flexDirection: "row",
          alignItems: "center",
        },
        style,
      ]}
    >
      <Ionicons
        name="cloud-offline-outline"
        size={18}
        color={colors.muted}
        style={{ marginRight: 10 }}
      />
      <Text variant="caption" style={{ color: colors.muted, flex: 1 }}>
        {message}
      </Text>
    </View>
  );
}
