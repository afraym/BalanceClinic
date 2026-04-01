/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'soft-canary': '#fef08a',
        'dark-blue': '#0f172a'
      },
      boxShadow: {
        glow: '0 0 40px rgba(254, 240, 138, 0.15)'
      }
    }
  },
  plugins: []
};