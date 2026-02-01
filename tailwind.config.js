/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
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
      },
      fontFamily: {
        sans: ["FunnelSans-Regular", "System"],
        "sans-medium": ["FunnelSans-Medium", "System"],
        "sans-semibold": ["FunnelSans-SemiBold", "System"],
      },
      boxShadow: {
        card: "0 0 12px rgba(0, 0, 0, 0.04)",
        small: "0 2px 4px rgba(0, 0, 0, 0.24)",
      },
    },
  },
  plugins: [],
};
