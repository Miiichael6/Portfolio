/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"DM Sans Variable"', '"Segoe UI Variable Text"', '"Segoe UI"', "system-ui", "sans-serif"],
        display: ['"EB Garamond Variable"', "Georgia", '"Times New Roman"', "serif"],
      },
      colors: {
        // Neutro cálido: crema (50) → negro cálido (950)
        ink: {
          50: "#ede7d6", 100: "#e2dbc8", 200: "#cfc8b5", 300: "#b3ad9c",
          400: "#938e80", 500: "#747065", 600: "#57544c", 700: "#3e3c37",
          800: "#2c2b28", 900: "#222120", 950: "#191917",
        },
        // Acento terracota
        accent: { 300: "#e9a888", 400: "#d9825b", 500: "#c86d45", 600: "#a95634" },
      },
    },
  },
  plugins: [],
}