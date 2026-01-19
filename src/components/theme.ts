//src/components/theme.ts
export type ColorSchemeName = "light" | "dark";

export type AppColors = {
  bg: string;
  card: string;
  text: string;
  muted: string;
  border: string;

  primary: string;
  primaryText: string;

  success: string;
  warning: string;
  danger: string;

  overlay: string;
};

export const radius = {
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
};

export const lightColors: AppColors = {
  bg: "#F7F7F8",
  card: "#FFFFFF",
  text: "#0F172A",
  muted: "#64748B",
  border: "#E2E8F0",

  // Brand-ish: naranja cálido (food)
  primary: "#F97316",
  primaryText: "#FFFFFF",

  success: "#16A34A",
  warning: "#F59E0B",
  danger: "#EF4444",

  overlay: "rgba(15, 23, 42, 0.40)",
};

export const darkColors: AppColors = {
  bg: "#0B1220",
  card: "#0F172A",
  text: "#E5E7EB",
  muted: "#94A3B8",
  border: "#1F2A44",

  primary: "#FB923C",
  primaryText: "#0B1220",

  success: "#22C55E",
  warning: "#FBBF24",
  danger: "#F87171",

  overlay: "rgba(0, 0, 0, 0.50)",
};
