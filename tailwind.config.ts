import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: "#573011",
          deep: "#43240B",
          secondary: "#7A4820",
          light: "#F5EDE6",
          tint: "#FAF5F0",
        },
        sage: {
          50: "#FAF7F4",
          100: "#F5EDE6",
          200: "#EADBD0",
          300: "#D5BCA8",
          400: "#B8977D",
          500: "#987456",
          600: "#7A4820",
        },
        surface: {
          warm: "#F8F8F5",
          white: "#FFFFFF",
          muted: "#F3F4F1",
          border: "#EAE2DB",
        },
        ink: {
          primary: "#343A36",
          secondary: "#747B76",
          muted: "#9AA19C",
          dark: "#1A1F1C",
        },
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "Manrope", "system-ui", "sans-serif"],
        heading: ["var(--font-manrope)", "Manrope", "sans-serif"],
        body: ["var(--font-inter)", "Inter", "sans-serif"],
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
        "4xl": "2rem",
      },
      boxShadow: {
        subtle: "0 2px 12px -2px rgba(87, 48, 17, 0.05), 0 1px 4px -1px rgba(87, 48, 17, 0.03)",
        card: "0 4px 24px -4px rgba(87, 48, 17, 0.08), 0 1px 6px -1px rgba(0, 0, 0, 0.03)",
        elevated: "0 12px 36px -6px rgba(87, 48, 17, 0.12), 0 4px 12px -2px rgba(0, 0, 0, 0.04)",
      },
      maxWidth: {
        site: "1280px",
      },
    },
  },
  plugins: [],
};

export default config;
