//src/providers/ThemeModeProvider.tsx
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useColorScheme } from "react-native";

export type ThemeScheme = "light" | "dark";

type ThemeModeContextValue = {
  scheme: ThemeScheme;
  isDark: boolean;
  toggleScheme: () => void;
  setScheme: (scheme: ThemeScheme) => void;
};

const ThemeModeContext = createContext<ThemeModeContextValue | null>(null);

const STORAGE_KEY = "mesa247.themeScheme"; // "light" | "dark"

export function ThemeModeProvider({ children }: { children: React.ReactNode }) {
  const system = useColorScheme() === "dark" ? "dark" : "light";

  const [storedScheme, setStoredScheme] = useState<ThemeScheme | null>(null);
  const scheme: ThemeScheme = storedScheme ?? system;

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const v = await AsyncStorage.getItem(STORAGE_KEY);
        if (!mounted) return;
        if (v === "light" || v === "dark") setStoredScheme(v);
      } catch {
        // ignore
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const setScheme = useCallback(async (next: ThemeScheme) => {
    setStoredScheme(next);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore
    }
  }, []);

  const toggleScheme = useCallback(() => {
    const next: ThemeScheme = scheme === "dark" ? "light" : "dark";
    void setScheme(next);
  }, [scheme, setScheme]);

  const value = useMemo<ThemeModeContextValue>(
    () => ({
      scheme,
      isDark: scheme === "dark",
      toggleScheme,
      setScheme,
    }),
    [scheme, toggleScheme, setScheme]
  );

  return (
    <ThemeModeContext.Provider value={value}>
      {children}
    </ThemeModeContext.Provider>
  );
}

export function useThemeMode() {
  const ctx = useContext(ThemeModeContext);
  if (!ctx) {
    throw new Error("useThemeMode must be used within ThemeModeProvider");
  }
  return ctx;
}
