import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./pages/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        roast: {
          50: "#f8f5f2",
          100: "#efe7df",
          200: "#d8c7b1",
          300: "#b79a7f",
          400: "#9a775c",
          500: "#7a5944",
          600: "#5f4435",
          700: "#4b362b",
          800: "#3a2a22",
          900: "#2b201a"
        }
      },
      borderRadius: { "2xl": "1rem" },
      boxShadow: { roast: "0 10px 30px rgba(0,0,0,0.25)" }
    }
  },
  plugins: []
};

export default config;
