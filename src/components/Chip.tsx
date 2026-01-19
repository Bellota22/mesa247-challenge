//src/ui/components/Chip.tsx
import React from "react";
import { Pressable, ViewStyle } from "react-native";
import { Text } from "./Text";
import { useTheme } from "./useTheme";

export function Chip({
  label,
  selected,
  onPress,
  style,
}: {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  style?: ViewStyle;
}) {
  const { colors, radius } = useTheme();

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        {
          paddingHorizontal: 10,
          paddingVertical: 8,
          borderRadius: radius.xl,
          borderWidth: 1,
          borderColor: selected ? colors.primary : colors.border,
          backgroundColor: selected ? colors.primary : "transparent",
          opacity: pressed ? 0.85 : 1,
          maxWidth: 170,
        },
        style,
      ]}
    >
      <Text
        numberOfLines={1}
        variant="caption"
        style={{ color: selected ? colors.bg : colors.text }}
      >
        {label}
      </Text>
    </Pressable>
  );
}
