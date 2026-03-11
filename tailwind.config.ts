import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Persefon Brand Colors
        mediterranean: {
          DEFAULT: "#1a3a5c",
          50: "#f0f5f9",
          100: "#d9e4ed",
          200: "#b3c9db",
          300: "#8daec9",
          400: "#6793b7",
          500: "#4178a5",
          600: "#1a3a5c",
          700: "#152e4a",
          800: "#102237",
          900: "#0b1625",
        },
        warmwhite: {
          DEFAULT: "#faf8f3",
          50: "#fefdfb",
          100: "#faf8f3",
          200: "#f5f1e7",
          300: "#f0eadb",
          400: "#ebe3cf",
        },
        terracotta: {
          DEFAULT: "#c9623f",
          50: "#fdf5f2",
          100: "#fae8e1",
          200: "#f5d1c3",
          300: "#e9a88e",
          400: "#d9835f",
          500: "#c9623f",
          600: "#b54e2d",
          700: "#963d22",
          800: "#7a331d",
          900: "#652d1c",
        },
        olive: {
          DEFAULT: "#b8a55a",
          50: "#faf9f2",
          100: "#f4f1df",
          200: "#e9e3bf",
          300: "#dcd296",
          400: "#cec16d",
          500: "#b8a55a",
          600: "#a18c45",
          700: "#86723a",
          800: "#6d5c33",
          900: "#5a4c2d",
        },
      },
      fontFamily: {
        heading: ["var(--font-playfair)", "serif"],
        body: ["var(--font-lato)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
