//src/ui/components/ErrorState.tsx
import React from "react";
import { View } from "react-native";
import { Text } from "./Text";
import { Button } from "./Button";
import { useTheme } from "./useTheme";

export function ErrorState({
  title,
  description,
  onRetry,
}: {
  title: string;
  description: string;
  onRetry: () => void;
}) {
  const { colors } = useTheme();

  return (
    <View style={{ gap: 10 }}>
      <Text variant="h2">{title}</Text>
      <Text variant="body" style={{ color: colors.muted }}>
        {description}
      </Text>
      <View style={{ paddingTop: 4 }}>
        <Button label="Reintentar" variant="primary" onPress={onRetry} />
      </View>
    </View>
  );
}
