const colors = require("./theme");

/** @type {import('tailwindcss').Config} */
module.exports = {
  // Hover styles only where there is a real pointer, so taps never stick
  future: { hoverOnlyWhenSupported: true },
  content: [
    "./components/**/*.{js,jsx}",
    "./app/**/*.{js,jsx}",
    "./data.js",
  ],
  theme: {
    extend: {
      colors,
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "var(--font-geist)",
          "system-ui",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};
