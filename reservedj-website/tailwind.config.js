/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          300: "#e3c67a",
          400: "#d6b65f",
          500: "#c8a64b",
          600: "#9f7f32"
        },
        ink: "#070707"
      },
      boxShadow: {
        gold: "0 0 45px rgba(200,166,75,.18)"
      }
    }
  },
  plugins: []
};
