/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#B9090B',
        secondary: '#3265D8',
        dark: '#1A1A2E',
        card: '#252542'
      }
    },
  },
  plugins: [],
}