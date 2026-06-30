/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        coffee: {
          bean: '#6F4E37',
          roast: '#3E2723',
          cream: '#F5E6D3',
          porcelain: '#FFF8F0',
          caramel: '#C89B6D',
        },
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 24px 80px rgba(111, 78, 55, 0.22)',
        card: '0 22px 60px rgba(62, 39, 35, 0.12)',
        'card-dark': '0 24px 70px rgba(0, 0, 0, 0.28)',
      },
    },
  },
  plugins: [],
};
