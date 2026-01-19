//src/ui/components/Skeleton.tsx
import React, { useEffect } from "react";
import { View, ViewStyle } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";
import { useTheme } from "./useTheme";

export function SkeletonBlock({
  height,
  radius = 14,
  widthPct = 1,
  style,
}: {
  height: number;
  radius?: number;
  widthPct?: number;
  style?: ViewStyle;
}) {
  const { colors } = useTheme();
  const opacity = useSharedValue(0.55);

  useEffect(() => {
    opacity.value = withRepeat(withTiming(0.95, { duration: 800 }), -1, true);
  }, [opacity]);

  const aStyle = useAnimatedStyle(() => ({ opacity: opacity.value }));

  return (
    <Animated.View
      style={[
        {
          height,
          width: `${Math.max(0.1, Math.min(1, widthPct)) * 100}%`,
          borderRadius: radius,
          backgroundColor: colors.border,
        },
        aStyle,
        style,
      ]}
    />
  );
}

export function SkeletonCard() {
  const { radius, colors } = useTheme();

  return (
    <View
      testID="skeleton-card"
      style={{
        backgroundColor: colors.card,
        borderRadius: radius.lg,
        borderWidth: 1,
        borderColor: colors.border,
        padding: 12,
        gap: 10,
      }}
    >
      <SkeletonBlock height={96} radius={radius.md} />
      <SkeletonBlock height={14} radius={8} widthPct={0.75} />
      <SkeletonBlock height={12} radius={6} widthPct={0.55} />
    </View>
  );
}
