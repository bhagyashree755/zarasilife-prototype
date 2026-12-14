/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        plum: "#4a1238",
        burgundy: "#5c183d",
        rose: "#b85c82",
        cream: "#fbf7f3",
        ivory: "#fffdfc",
        ink: "#211a20",
        muted: "#6f646c",
        gold: "#b88a52",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["Cormorant", "Georgia", "serif"],
      },
      maxWidth: {
        site: "84rem",
      },
      boxShadow: {
        card: "0 24px 60px -32px rgba(74, 18, 56, 0.45)",
      },
    },
  },
  plugins: [],
};
