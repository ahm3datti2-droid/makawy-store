import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        burgundy: {
          DEFAULT: "#6E0F1C",
          dark: "#4A0A13",
          light: "#8E1B2C",
        },
        brand: {
          orange: "#E67E22",
          bright: "#F97316",
          gold: "#F5B301",
          amber: "#FFC107",
        },
        cream: "#FFF8F0",
        creamdark: "#FFF3E0",
        ink: "#2B1215",
      },
      fontFamily: {
        cairo: ["Cairo", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
