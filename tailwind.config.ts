import type { Config } from "tailwindcss";

// Palette sampled from the Fashion Home logo.
const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        surface: { light: "#FAF1E8", dark: "#3A2A1A" }, // cream / deep walnut
        content: { DEFAULT: "#3A2A1A", inverse: "#FAF1E8", secondary: "#7A6148" },
        walnut: "#5E4429", // logo brown
        accent: { DEFAULT: "#BA9F83", mid: "#8A7050", dark: "#7A6148" }, // logo tan
        sand: "#F1E3D3",
        hairline: "rgba(94,68,41,0.16)",
        "hairline-dark": "rgba(250,241,232,0.16)",
      },
      fontFamily: {
        display: ["var(--font-sans)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: { tightest: "-0.035em", wideish: "0.14em" },
      transitionTimingFunction: { apple: "cubic-bezier(0.22, 1, 0.36, 1)" },
    },
  },
  plugins: [],
};
export default config;
