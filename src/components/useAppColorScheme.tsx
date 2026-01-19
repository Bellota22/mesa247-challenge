//src/components/useAppColorScheme.tsx
import { useColorScheme } from "react-native";
import { ColorSchemeName } from "./theme";

export function useAppColorScheme(): ColorSchemeName {
  const scheme = useColorScheme();
  return scheme === "dark" ? "dark" : "light";
}
