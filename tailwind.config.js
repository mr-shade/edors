/** @type {import('tailwindcss').Config} */
module.exports = {
  variants: {
    extend: {
      pointerEvents: ['group-hover'],
    },
  },
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-dark': '#080415',
      },
      linearGradients: {
        'bg-top': ['180deg', '#080415 0%', 'transparent 50%'],
        'bg-bottom': ['0deg', '#080415 0%', 'transparent 100%'],
      },
    },
  },
  plugins: [
    require('tailwind-scrollbar'),
  ],
}
