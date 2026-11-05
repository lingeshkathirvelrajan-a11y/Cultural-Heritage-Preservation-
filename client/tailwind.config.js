/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Cultural Heritage Theme
        primary: {
          50:  '#fefdf5',
          100: '#fdf9e3',
          200: '#faf0b8',
          300: '#f5e47a',
          400: '#f0dc82', // Buff
          500: '#e8c84a',
          600: '#d4a820',
          700: '#b08810',
          800: '#8c6c0d',
          900: '#6b520a',
        },
        accent: {
          50:  '#f5f0ee',
          100: '#e8ddd9',
          200: '#d0bab2',
          300: '#b3907f',
          400: '#8d6452',
          500: '#5C4033', // Dark Brown
          600: '#4a3229',
          700: '#3a2720',
          800: '#2a1c17',
          900: '#1a110e',
        },
        cream: {
          50:  '#ffffff',
          100: '#fffef9',
          200: '#fffcf0',
          300: '#FFF8E7', // Soft Cream
          400: '#fff0c8',
          500: '#ffe5a0',
        },
        charcoal: '#333333',
        buff: '#F0DC82',
        'dark-brown': '#5C4033',
        'soft-cream': '#FFF8E7',
      },
      fontFamily: {
        serif:  ['Georgia', 'Cambria', 'Times New Roman', 'serif'],
        sans:   ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      boxShadow: {
        'cultural': '0 4px 24px rgba(92, 64, 51, 0.10)',
        'cultural-lg': '0 8px 48px rgba(92, 64, 51, 0.15)',
        'cultural-xl': '0 16px 64px rgba(92, 64, 51, 0.20)',
        'glass': '0 8px 32px rgba(92, 64, 51, 0.10)',
      },
      backgroundImage: {
        'buff-gradient': 'linear-gradient(135deg, #F0DC82 0%, #e8c84a 100%)',
        'brown-gradient': 'linear-gradient(135deg, #5C4033 0%, #3a2720 100%)',
        'hero-pattern': "url('data:image/svg+xml,%3Csvg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"none\" fill-rule=\"evenodd\"%3E%3Cg fill=\"%23F0DC82\" fill-opacity=\"0.08\"%3E%3Cpath d=\"M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')",
        'mandala-pattern': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80'%3E%3Ccircle cx='40' cy='40' r='35' fill='none' stroke='%23F0DC82' stroke-width='0.5' stroke-opacity='0.15'/%3E%3Ccircle cx='40' cy='40' r='25' fill='none' stroke='%23F0DC82' stroke-width='0.5' stroke-opacity='0.1'/%3E%3C/svg%3E\")",
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'slide-down': 'slideDown 0.4s ease-out',
        'scale-in': 'scaleIn 0.4s ease-out',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'spin-slow': 'spin 8s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};
