/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        math: {
          light: '#fdf2f8',
          DEFAULT: '#f43f5e', // rose-500
          dark: '#be123c',
        },
        physics: {
          light: '#ecfeff',
          DEFAULT: '#06b6d4', // cyan-500
          dark: '#0e7490',
        },
        chemistry: {
          light: '#fffbeb',
          DEFAULT: '#f59e0b', // amber-500
          dark: '#b45309',
        }
      }
    },
  },
  plugins: [],
}
