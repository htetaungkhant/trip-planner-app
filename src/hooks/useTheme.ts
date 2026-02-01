import { colors } from "@/constants/Colors";
import { useColorScheme } from "react-native";

/**
 * Custom hook for theming
 * Provides access to current theme colors based on color scheme
 */
export function useTheme() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  // For now, return the same colors regardless of theme
  // Can be extended to support dark mode colors
  return {
    isDark,
    colors,
    // Semantic colors that can change based on theme
    background: isDark ? "#1E293B" : colors.background,
    text: isDark ? "#F8FAFC" : colors.text.DEFAULT,
    textSecondary: isDark ? "#94A3B8" : colors.text.secondary,
    surface: isDark ? "#334155" : colors.surface,
    border: isDark ? "#475569" : colors.border,
  };
}
