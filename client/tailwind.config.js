/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f4f8',
          100: '#d9e2ec',
          200: '#bcccdc',
          600: '#274b78',
          700: '#1e3a5f',
          800: '#142842',
          900: '#0b192c',
          950: '#060e1a',
        },
        gold: {
          100: '#fdf3d7',
          200: '#fae3a3',
          300: '#f6cf6e',
          400: '#f0b83d',
          500: '#d49a2a',
          600: '#b37f1e',
          700: '#8f6213',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'Cambria', 'serif'],
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.65s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'float-slow': 'floatSlow 5s ease-in-out infinite',
      },
      boxShadow: {
        'gold-glow': '0 0 28px -6px rgba(212, 154, 42, 0.45)',
        'navy-lg': '0 20px 50px -12px rgba(11, 25, 44, 0.25)',
      },
    },
  },
  plugins: [],
};
