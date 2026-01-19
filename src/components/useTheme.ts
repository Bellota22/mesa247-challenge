//src/components/useTheme.ts
import { useMemo } from "react";
import { darkColors, lightColors, radius } from "./theme";
import { useThemeMode } from "@/src/providers/ThemeModeProvider";

export function useTheme() {
  const { scheme, isDark, toggleScheme, setScheme } = useThemeMode();

  const colors = useMemo(() => {
    return scheme === "dark" ? darkColors : lightColors;
  }, [scheme]);

  return { scheme, isDark, toggleScheme, setScheme, colors, radius };
}
