import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        surface: {
          light: "#FAFAF8",
          dark: "#0B0B0C",
        },
        content: {
          DEFAULT: "#1D1D1F",
          inverse: "#F5F5F7",
          secondary: "#8A8A8E",
        },
        accent: {
          DEFAULT: "#C9A876",
          dark: "#B8955E",
        },
        hairline: "rgba(0,0,0,0.08)",
        "hairline-dark": "rgba(255,255,255,0.12)",
      },
      fontFamily: {
        display: [
          "-apple-system",
          "BlinkMacSystemFont",
          "SF Pro Display",
          "Segoe UI",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      letterSpacing: {
        tightest: "-0.04em",
        wideish: "0.08em",
      },
      transitionTimingFunction: {
        apple: "cubic-bezier(0.28, 0.11, 0.32, 1)",
      },
    },
  },
  plugins: [],
};
export default config;
