/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["DM Sans", "sans-serif"],
        display: ["Space Grotesk", "sans-serif"],
        mono: ["DM Mono", "monospace"],
      },
      colors: {
        ink: "#ececee",
        paper: "#1b1c21",
        surface: "#23242a",
        muted: "#9a9ba3",
        line: "#3a3b43",
        accent: "#ececee",
      },
      boxShadow: {
        soft: "0 14px 50px rgba(24, 31, 55, 0.08)",
      },
    },
  },
  plugins: [],
};
