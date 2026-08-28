/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50:  '#eef2f9',
          100: '#d5dff0',
          200: '#aabfe1',
          300: '#7a98cf',
          400: '#4e72ba',
          500: '#2d52a0',
          600: '#1e3d82',
          700: '#1a3370',
          800: '#162b5e',
          900: '#0f1f3d',
          950: '#091226',
        },
        gold: {
          50:  '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#e6b800',
          600: '#c9a200',
          700: '#a88600',
          800: '#876b00',
          900: '#6b5500',
        },
        cream: {
          50:  '#fdfaf3',
          100: '#f9f3e3',
          200: '#f2e8cc',
        },
        school: {
          yellow: '#e8d47a',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      boxShadow: {
        'card': '0 4px 20px rgba(15, 31, 61, 0.08)',
        'card-hover': '0 8px 32px rgba(15, 31, 61, 0.15)',
        'header': '0 2px 20px rgba(15, 31, 61, 0.12)',
      },
      animation: {
        'ticker': 'ticker 30s linear infinite',
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
      },
      keyframes: {
        ticker: {
          '0%':   { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
