/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#29251f',
        cream: '#fbf7ef',
        marigold: '#c98a32',
        peacock: '#176b68',
        rosewood: '#9b5b50',
      },
      fontFamily: {
        display: ['Georgia', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 16px 50px rgba(49, 39, 25, 0.08)',
      },
    },
  },
  plugins: [],
}
