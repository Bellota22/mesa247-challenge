//src/ui/components/Button.tsx
import React from "react";
import { Pressable, ViewStyle } from "react-native";
import { useTheme } from "./useTheme";
import { Text } from "./Text";

type Variant = "primary" | "secondary" | "ghost";

export function Button({
  label,
  onPress,
  disabled,
  variant = "primary",
  style,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  variant?: Variant;
  style?: ViewStyle;
}) {
  const { colors, radius } = useTheme();

  const bg =
    variant === "primary"
      ? colors.primary
      : variant === "secondary"
      ? colors.card
      : "transparent";

  const borderWidth = variant === "ghost" ? 0 : 1;
  const borderColor = variant === "primary" ? colors.primary : colors.border;
  const textColor = variant === "primary" ? colors.bg : colors.text;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        {
          backgroundColor: bg,
          borderWidth,
          borderColor,
          borderRadius: radius.lg,
          paddingVertical: 12,
          paddingHorizontal: 14,
          opacity: disabled ? 0.5 : pressed ? 0.85 : 1,
          alignItems: "center",
          justifyContent: "center",
        },
        style,
      ]}
    >
      <Text variant="body" style={{ color: textColor, fontWeight: "800" }}>
        {label}
      </Text>
    </Pressable>
  );
}
