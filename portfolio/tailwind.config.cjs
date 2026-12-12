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
        // Neutro frío: blanco azulado (50) → negro profundo azulado (950)
        ink: {
          50: "#eef3fb", 100: "#dde6f3", 200: "#c3cfe0", 300: "#9aa8bd",
          400: "#74839b", 500: "#56637a", 600: "#3a4559", 700: "#262f40",
          800: "#181f2c", 900: "#10151f", 950: "#07090f",
        },
        // Acento elegible por el usuario (src/javascript/theme.js → variables CSS)
        accent: {
          300: "rgb(var(--accent-300) / <alpha-value>)",
          400: "rgb(var(--accent-400) / <alpha-value>)",
          500: "rgb(var(--accent-500) / <alpha-value>)",
          600: "rgb(var(--accent-600) / <alpha-value>)",
        },
      },
    },
  },
  plugins: [],
}