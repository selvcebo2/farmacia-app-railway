/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-50': '#fdfaf5',
        'primary-100': '#f5e9d8',
        'primary-200': '#ecd8b2',
        'primary-300': '#e1bb74',
        'primary-400': '#d59643',
        'primary-500': '#c77d2f',
        'primary-600': '#a9621f',
        'primary-700': '#87501a',
        'primary-800': '#683d19',
        'primary-900': '#4a2d1a',
        'farmacia-green': '#2f7d5c',
        'farmacia-red': '#c65b46',
        'farmacia-yellow': '#f2c66d',
      },
    },
  },
  plugins: [],
}

