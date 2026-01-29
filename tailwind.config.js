/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bbq: {
          orange: '#FF6B35',
          red: '#D32F2F',
          dark: '#1A1A1A',
          darker: '#0D0D0D',
          charcoal: '#2A2A2A',
        }
      },
      fontFamily: {
        'display': ['Bebas Neue', 'Impact', 'sans-serif'],
        'body': ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}