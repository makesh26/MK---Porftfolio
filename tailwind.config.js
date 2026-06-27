/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0B0D0F',
          50: '#F4F2EE',
          100: '#E8E5DE',
          200: '#C9C5BB',
          300: '#9B968B',
          400: '#5C5850',
          500: '#33312C',
          600: '#222019',
          700: '#17150F',
          800: '#100E0A',
          900: '#0B0D0F',
        },
        copper: {
          DEFAULT: '#D97B3F',
          50: '#FCEEE2',
          100: '#F8DBC2',
          200: '#F0B585',
          300: '#E89548',
          400: '#D97B3F',
          500: '#B85F2C',
          600: '#8F4A23',
        },
        slatery: {
          DEFAULT: '#5B7C99',
          300: '#8BA8BE',
          400: '#5B7C99',
          500: '#3F5C76',
        },
        paper: '#F4F2EE',
        bone: '#EDEAE3',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'grid-pattern': 'linear-gradient(to right, rgba(237,234,227,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(237,234,227,0.04) 1px, transparent 1px)',
      },
      animation: {
        'fade-up': 'fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'blink': 'blink 1.4s step-end infinite',
        'scan': 'scan 8s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        scan: {
          '0%': { backgroundPosition: '0% 0%' },
          '100%': { backgroundPosition: '0% 100%' },
        },
      },
    },
  },
  plugins: [],
}

