/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        fairway: {
          dark: '#1B3D2B',
          mid: '#2A5A3B',
        },
        elite: {
          gold: '#C8A457',
          'gold-light': '#D4B96A',
        },
        charcoal: '#1A1A1A',
        'warm-gray': '#5A5A5A',
        'light-gray': '#F5F5F0',
        'off-white': '#FAFAF7',
      },
      fontFamily: {
        heading: ['Playfair Display', 'serif'],
        body: ['Montserrat', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 2px 12px rgba(27, 61, 43, 0.08)',
        'card-hov': '0 8px 24px rgba(27, 61, 43, 0.12)',
        'button': '0 2px 8px rgba(27, 61, 43, 0.15)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '8px',
        'lg': '12px',
      },
    },
  },
  plugins: [],
}
