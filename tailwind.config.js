/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        deepBlue: "#0A2E5C",
        vibrantRed: "#D62828",
        gold: "#F4A11A",
        coolGray: "#F5F7FA",
      },
    },
  },
  plugins: [],
}

