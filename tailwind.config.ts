import type { Config } from "tailwindcss";

// Palette sampled from the Fashion Home logo.
const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Forest & Terracotta
        surface: { light: "#FAF8F4", dark: "#173B2C" }, // warm white / deep forest
        content: { DEFAULT: "#1A1A17", inverse: "#FAF8F4", secondary: "#5C584E" },
        walnut: "#173B2C", // forest: headings, links, outlines
        brand: { DEFAULT: "#B4491F", hover: "#963A14" }, // terracotta: primary buttons
        accent: { DEFAULT: "#EE9A70", mid: "#C65A33", dark: "#A8461F" }, // peach (on dark) / terracotta large / terracotta small text
        sand: "#F0EBE3", // light stone panels
        hairline: "rgba(23,59,44,0.14)",
        "hairline-dark": "rgba(250,248,244,0.16)",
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
