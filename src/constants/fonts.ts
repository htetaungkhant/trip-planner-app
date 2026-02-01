/**
 * Font configuration for Travel Planner app
 * Based on Figma design - Funnel Sans font family
 */
export const fonts = {
  regular: "FunnelSans-Regular",
  medium: "FunnelSans-Medium",
  semibold: "FunnelSans-SemiBold",
  bold: "FunnelSans-Bold",
} as const;

export const fontSizes = {
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  "2xl": 24,
  "3xl": 32,
} as const;

export const lineHeights = {
  tight: 1.25,
  normal: 1.5,
  relaxed: 1.75,
} as const;

export type FontFamily = keyof typeof fonts;
export type FontSize = keyof typeof fontSizes;
