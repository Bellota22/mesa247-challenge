//src/ui/components/FullBleed.tsx
import React from "react";
import { View, ViewStyle } from "react-native";
import { useLayout } from "./useLayout";

export function FullBleed({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: ViewStyle;
}) {
  const { gutter } = useLayout();

  return (
    <View style={[{ marginHorizontal: -gutter }, style]}>
      {children}
    </View>
  );
}
