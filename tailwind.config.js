/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        spotify: '#1DB954',
        'spotify-dark': '#158A3E',
        surface: {
          DEFAULT: '#121212',
          card: '#181818',
          hover: '#282828',
          elevated: '#2A2A2A'
        }
      },
      fontFamily: {
        circular: ['Circular', 'Inter', 'sans-serif']
      }
    },
  },
}
