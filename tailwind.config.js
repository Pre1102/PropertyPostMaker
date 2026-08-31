/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        display: ['"Playfair Display"', 'serif'],
      },
      colors: {
        cream: {
          50: '#FDFCF7',
          100: '#FBF9F0',
          200: '#F5F2E0',
          300: '#EDE9D0',
        },
        terracotta: {
          50: '#FAF2F0',
          100: '#F2DFDA',
          500: '#C05C46',
          600: '#A74A36',
          700: '#8E3F2E',
        },
        forest: {
          50: '#F0F5F2',
          500: '#1A3A2B',
          600: '#142E21',
          700: '#0F2218',
        },
        sand: {
          50: '#FAF8F5',
          100: '#F4EFE6',
          300: '#E2D9C8',
          500: '#C5B7A0',
        },
        plum: {
          50: '#FAF0F2',
          500: '#4A2E35',
          600: '#3D252B',
          700: '#301C21',
        },
        mustard: {
          500: '#D4A373',
        },
        gold: {
          500: '#D4AF37',
        },
        charcoal: {
          800: '#222222',
          900: '#1A1A1A',
        }
      }
    },
  },
  plugins: [],
}
