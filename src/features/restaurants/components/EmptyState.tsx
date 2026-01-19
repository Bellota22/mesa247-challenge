//src/ui/components/EmptyState.tsx
import { Text } from "@/src/components/Text";
import { Button } from "@/src/components/Button";
import { useTheme } from "@/src/components/useTheme";
import React from "react";
import { View } from "react-native";


export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  const { colors } = useTheme();

  return (
    <View style={{ gap: 10 }}>
      <Text variant="h2">{title}</Text>
      <Text variant="body" style={{ color: colors.muted }}>
        {description}
      </Text>

      {actionLabel && onAction ? (
        <View style={{ paddingTop: 4 }}>
          <Button label={actionLabel} variant="secondary" onPress={onAction} />
        </View>
      ) : null}
    </View>
  );
}
