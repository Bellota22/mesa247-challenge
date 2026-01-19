//app/index.tsx
import React, { useEffect } from "react";
import { View } from "react-native";
import { useRouter } from "expo-router";
import { Image } from "expo-image";

import { useTheme } from "@/src/components/useTheme";

const LOGO_URL =
  "https://img.mesa247.pe/archivos/mesa247/logo-horizontal-trans.png";

export default function WelcomeScreen() {
  const router = useRouter();
  const { colors } = useTheme();

  useEffect(() => {
    const t = setTimeout(() => {
      router.replace("/(tabs)");
    }, 2000);

    return () => clearTimeout(t);
  }, [router]);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.bg,
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
      }}
    >
      <Image
        source={{ uri: LOGO_URL }}
        contentFit="contain"
        transition={250}
        style={{
          width: "100%",
          maxWidth: 260,
          height: 70,
        }}
      />
    </View>
  );
}
