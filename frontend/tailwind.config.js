/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#C8102E',
        accent: '#FFD700',
        secondary: '#008000',
        neutral: '#F5F5F5',
        dark: '#333333',
      },
      fontFamily: {
        sans: ['Noto Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
  extend: { boxShadow: { xl: '0 10px 30px rgba(0,0,0,0.1)' } }
}