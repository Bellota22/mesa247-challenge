//src/ui/components/Screen.tsx
import React from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  View,
  StyleProp,
  ViewStyle,
  ScrollViewProps,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useLayout } from "./useLayout";
import { useTheme } from "./useTheme";

type Preset = "fixed" | "scroll";

type Props = {
  children: React.ReactNode;
  preset?: Preset;

  /**
   * Si true: centra contenido + maxWidth + paddingHorizontal (gutter)
   * Si false: te deja manejar layout manualmente (útil para listas)
   */
  padded?: boolean;

  /** Evita que el teclado tape inputs (search) */
  keyboardAvoiding?: boolean;

  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;

  scrollProps?: Omit<ScrollViewProps, "contentContainerStyle">;
  scrollContentStyle?: StyleProp<ViewStyle>;
};

export function Screen({
  children,
  preset = "fixed",
  padded = true,
  keyboardAvoiding = true,
  style,
  contentStyle,
  scrollProps,
  scrollContentStyle,
}: Props) {
  const { colors } = useTheme();
  const { container, bottomPad } = useLayout();

  const Wrapper = keyboardAvoiding ? KeyboardAvoidingView : View;

  const wrapperProps = keyboardAvoiding
    ? ({
        style: { flex: 1 },
        behavior: Platform.OS === "ios" ? "padding" : undefined,
        keyboardVerticalOffset: Platform.OS === "ios" ? 0 : 0,
      } as const)
    : ({ style: { flex: 1 } } as const);

  if (preset === "scroll") {
    return (
      <SafeAreaView
        style={[{ flex: 1, backgroundColor: colors.bg }, style]}
        edges={["top", "left", "right"]}
      >
        <Wrapper {...wrapperProps}>
          <ScrollView
            {...scrollProps}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={[
              { paddingBottom: bottomPad, flexGrow: 1 },
              scrollContentStyle,
            ]}
          >
            <View style={[padded ? container : null, contentStyle]}>{children}</View>
          </ScrollView>
        </Wrapper>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={[{ flex: 1, backgroundColor: colors.bg }, style]}
      edges={["top", "left", "right"]}
    >
      <Wrapper {...wrapperProps}>
        <View style={{ flex: 1 }}>
          <View style={[{ flex: 1 }, padded ? container : null, contentStyle]}>
            {children}
          </View>
        </View>
      </Wrapper>
    </SafeAreaView>
  );
}
