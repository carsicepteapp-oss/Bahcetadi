/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        moss: '#3A7D44',
        'moss-lt': '#6ABF69',
        'moss-pl': '#E8F5E9',
        gold: '#F4C430',
        bark: '#3E2723',
        cream: '#FDF6EC',
      },
      fontFamily: {
        sans: ['var(--font-poppins)', 'Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
