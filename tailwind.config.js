/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        mystic: {
          900: '#1a1025',
          800: '#2d1b3e',
          700: '#4a2c66',
          500: '#8b5cf6',
          300: '#c4b5fd',
          100: '#ede9fe',
        },
        gold: {
          500: '#ffd700',
          400: '#ffeb3b',
        }
      },
      fontFamily: {
        serif: ['Cinzel', 'serif'], // We might need to import this font
      }
    },
  },
  plugins: [],
}
