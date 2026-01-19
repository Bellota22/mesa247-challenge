//app/(tabs)/_layout.tsx
import React from "react";
import { Tabs, Link } from "expo-router";
import { Pressable, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { useTheme } from "@/src/components/useTheme";

function TabIcon({
  name,
  color,
}: {
  name: React.ComponentProps<typeof Ionicons>["name"];
  color: string;
}) {
  return <Ionicons size={22} name={name} color={color} />;
}

export default function TabLayout() {
  const { colors, isDark, toggleScheme } = useTheme();

  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: colors.bg },
        headerShadowVisible: false,
        headerTitleStyle: { color: colors.text, fontWeight: "800" },

        tabBarStyle: {
          backgroundColor: colors.bg,
          borderTopColor: colors.border,
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,

        // ✅ Botón global (aplica a todas las tabs, se puede override por pantalla)
        headerRight: () => (
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Pressable
              onPress={toggleScheme}
              style={{ paddingHorizontal: 12, paddingVertical: 8 }}
              hitSlop={8}
            >
              {({ pressed }) => (
                <Ionicons
                  name={isDark ? "sunny-outline" : "moon-outline"}
                  size={22}
                  color={colors.text}
                  style={{ opacity: pressed ? 0.6 : 1 }}
                />
              )}
            </Pressable>

            <Link href="/" asChild>
              <Pressable style={{ paddingHorizontal: 14, paddingVertical: 8 }}>
                {({ pressed }) => (
                  <Ionicons
                    name="information-circle-outline"
                    size={22}
                    color={colors.text}
                    style={{ opacity: pressed ? 0.6 : 1 }}
                  />
                )}
              </Pressable>
            </Link>
          </View>
        ),
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Mesa 24/7",
          tabBarLabel: "Explorar",
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              name={focused ? "compass" : "compass-outline"}
              color={color}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="two"
        options={{
          title: "Favoritos",
          tabBarLabel: "Favoritos",
          tabBarIcon: ({ color, focused }) => (
            <TabIcon name={focused ? "heart" : "heart-outline"} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
