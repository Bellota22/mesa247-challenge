//src/ui/components/Text.tsx
import React from "react";
import { Text as RNText, TextProps } from "react-native";
import { useTheme } from "./useTheme";

type Variant = "h1" | "h2" | "body" | "caption";

const stylesByVariant: Record<
  Variant,
  { fontSize: number; fontWeight?: any; lineHeight: number }
> = {
  h1: { fontSize: 24, fontWeight: "800", lineHeight: 30 },
  h2: { fontSize: 18, fontWeight: "800", lineHeight: 24 },
  body: { fontSize: 14, fontWeight: "500", lineHeight: 20 },
  caption: { fontSize: 12, fontWeight: "600", lineHeight: 16 },
};

export function Text({
  variant = "body",
  style,
  ...props
}: TextProps & { variant?: Variant }) {
  const { colors } = useTheme();
  const v = stylesByVariant[variant];

  return (
    <RNText
      {...props}
      style={[
        {
          color: colors.text,
          fontSize: v.fontSize,
          fontWeight: v.fontWeight,
          lineHeight: v.lineHeight,
          flexShrink: 1, // ✅ evita overflow en rows
        },
        style,
      ]}
    />
  );
}
