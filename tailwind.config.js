/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--zd-bg)",
        surface: "var(--zd-surface)",
        ink: "var(--zd-ink)",
        muted: "var(--zd-muted)",
        accent: "var(--zd-accent)",
        tint: "var(--zd-tint)",
        line: "var(--zd-line)",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["Newsreader", "Georgia", "serif"],
      },
      maxWidth: {
        site: "72rem",
        measure: "65ch",
      },
    },
  },
  plugins: [],
};
