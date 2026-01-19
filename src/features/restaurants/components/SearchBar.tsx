//src/features/restaurants/components/SearchBar.tsx
import React from "react";
import { TextInput, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/src/components/useTheme";

export function SearchBar({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  const { colors, radius } = useTheme();

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        backgroundColor: colors.card,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: radius.xl,
        paddingHorizontal: 12,
        paddingVertical: 10,
      }}
    >
      <Ionicons name="search-outline" size={18} color={colors.muted} />
      <TextInput
        testID="search-input"
        value={value}
        onChangeText={onChange}
        placeholder="Busca restaurantes..."
        placeholderTextColor={colors.muted}
        style={{
          flex: 1,
          color: colors.text,
          fontSize: 14,
          fontWeight: "600",
        }}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
      />
      {value.length > 0 ? (
        <Ionicons
          name="close-circle"
          size={18}
          color={colors.muted}
          onPress={() => onChange("")}
        />
      ) : null}
    </View>
  );
}
