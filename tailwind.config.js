/** @type {import('tailwindcss').Config} */
// eslint-disable-next-line
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        pizza: 'Roboto Mono, monospace',
      },
      height: {
        screen: '100dvh',
      },
      animation: {
        load: 'loading 1s infinite linear',
      },
      keyframes: {
        loading: {
          '20%': { backgroundPosition: '0% 0%, 50% 50%, 100% 50%' },
          '40%': { backgroundPosition: '0% 100%, 50% 0%, 100% 50%' },
          '60%': { backgroundPosition: '0% 50%, 50% 100%, 100% 0%' },
          '80%': { backgroundPosition: '0% 50%, 50% 50%, 100% 100%' },
        },
      },
    },
  },
  plugins: [],
};
