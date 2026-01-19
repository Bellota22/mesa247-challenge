//src/features/restaurants/components/FavoriteIconButton.tsx
import React, { useEffect } from "react";
import { Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { useTheme } from "../../../components/useTheme";

export function FavoriteIconButton({
  isFavorite,
  onPress,
}: {
  isFavorite: boolean;
  onPress: () => void;
}) {
  const { colors } = useTheme();
  const s = useSharedValue(1);

  useEffect(() => {
    s.value = withSpring(isFavorite ? 1.15 : 1, {
      damping: 12,
      stiffness: 220,
    });
  }, [isFavorite, s]);

  const aStyle = useAnimatedStyle(() => ({
    transform: [{ scale: s.value }],
  }));

  return (
    <Pressable  testID="favorite-toggle" accessibilityLabel="favorite-toggle" onPress={onPress} hitSlop={10} style={{ paddingHorizontal: 6 }}>
      <Animated.View style={aStyle}>
        <Ionicons
          name={isFavorite ? "heart" : "heart-outline"}
          size={22}
          color={isFavorite ? colors.danger : colors.text}
        />
      </Animated.View>
    </Pressable>
  );
}
