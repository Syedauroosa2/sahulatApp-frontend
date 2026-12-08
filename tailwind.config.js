/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Pastel palette: lavender (brand), peach (gold), soft ink, milky paper
        brand: { DEFAULT: "#7C6CF0", deep: "#5B4BD6", soft: "#EEEAFE" },
        gold: { DEFAULT: "#FFB38A", soft: "#FFF1E8" },
        blush: { DEFAULT: "#FF9EC4", soft: "#FFE8F1" },
        mint: { DEFAULT: "#7DDCC4", soft: "#E3F8F2" },
        ink: "#2B2250",
        paper: "#FBF9FF",
      },
      fontFamily: {
        display: ['"Outfit"', "sans-serif"],
        body: ["Nunito", "sans-serif"],
      },
      boxShadow: {
        glow: "0 14px 30px -12px rgba(124,108,240,0.55)",
        gold: "0 14px 30px -12px rgba(255,158,110,0.6)",
        soft: "0 10px 40px -18px rgba(124,108,240,0.35)",
      },
    },
  },
  plugins: [],
};