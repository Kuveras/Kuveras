/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        kuveras: {
          bg: '#FAF6EF',
          'bg-secondary': '#FAF6EF',
          cream: '#FAF6EF',
          beige: '#C6A15B',
          text: '#4A291C',
          muted: '#70432E',
          gold: '#C6A15B',
          'gold-luxury': '#C6A15B',
          champagne: '#C6A15B',
          chestnut: '#70432E',
          'chestnut-deep': '#4A291C',
          ivory: '#FAF6EF',
          emerald: '#70432E',
          'emerald-deep': '#4A291C',
          blue: '#70432E',
          'blue-deep': '#4A291C',
          maroon: '#70432E',
          white: '#FAF6EF',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'luxury-sm': '0 4px 20px -5px rgba(74, 41, 28, 0.12)',
        'luxury': '0 10px 30px -10px rgba(74, 41, 28, 0.18)',
        'luxury-lg': '0 20px 40px -15px rgba(198, 161, 91, 0.22)',
      }
    },
  },
  plugins: [],
}
