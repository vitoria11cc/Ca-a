/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sand: {
          50: '#FAF7F2',
          100: '#F5EFE6',
          200: '#EADFCF',
          300: '#DDD0BF',
          400: '#C7B49E',
          500: '#A89279',
          600: '#846F58',
          700: '#645341',
          800: '#483C2F',
          900: '#2E261E',
        },
        treasure: {
          50: '#FFF8F0',
          100: '#FEEDDC',
          200: '#FDD5B3',
          300: '#FBB784',
          400: '#F89351',
          500: '#F97316', // Main orange
          600: '#EA580C', // Deep orange
          700: '#C2410C', // Terracotta
          800: '#9A3412',
          900: '#7C2D12',
          950: '#431407',
        },
        gold: {
          400: '#FBBF24',
          500: '#F59E0B',
          600: '#D97706',
          700: '#B45309',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'Plus Jakarta Sans', 'sans-serif'],
      },
      boxShadow: {
        'warm': '0 4px 20px -2px rgba(138, 90, 43, 0.08), 0 2px 6px -1px rgba(138, 90, 43, 0.04)',
        'warm-lg': '0 10px 25px -3px rgba(138, 90, 43, 0.12), 0 4px 10px -2px rgba(138, 90, 43, 0.06)',
        'warm-xl': '0 20px 30px -4px rgba(138, 90, 43, 0.15), 0 8px 16px -3px rgba(138, 90, 43, 0.08)',
        'orange-glow': '0 0 25px -5px rgba(249, 115, 22, 0.4)',
      }
    },
  },
  plugins: [],
}
