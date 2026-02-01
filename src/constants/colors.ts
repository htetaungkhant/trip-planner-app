/**
 * Color palette for Travel Planner app
 * Based on Figma design tokens
 */
export const colors = {
  primary: {
    DEFAULT: "#3B82F6",
    dark: "#2563EB",
    light: "#60A5FA",
  },
  background: "#FFFFFF",
  surface: "#F8FAFC",
  text: {
    DEFAULT: "#1E293B",
    secondary: "#64748B",
  },
  border: "#E2E8F0",
  success: "#22C55E",
  warning: "#F59E0B",
  error: "#EF4444",
} as const;

export type ColorKey = keyof typeof colors;
