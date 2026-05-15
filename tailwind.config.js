/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html","./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    screens: {
      'xs': '480px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        navy: {
          950: '#04090F',
          900: '#07111F',
          800: '#0B1730',
        },
        violet: { 400: '#A78BFF', 600: '#7C5CFF' },
        cyan:   { 400: '#7EE8FF', 500: '#4FD1FF' },
      },
      fontFamily: {
        display: ["'Plus Jakarta Sans'", 'system-ui', 'sans-serif'],
      },
      keyframes: {
        spin: {
          from: { transform: 'rotate(0deg)' },
          to:   { transform: 'rotate(360deg)' },
        },
        bounce: {
          '0%,100%': { transform: 'translateY(0)', animationTimingFunction: 'cubic-bezier(0.8,0,1,1)' },
          '50%':     { transform: 'translateY(-4px)', animationTimingFunction: 'cubic-bezier(0,0,0.2,1)' },
        },
        pulse: {
          '0%,100%': { opacity: 1 },
          '50%':     { opacity: .5 },
        },
      },
      animation: {
        spin:   'spin 14s linear infinite',
        bounce: 'bounce 1.4s infinite',
        pulse:  'pulse 2s cubic-bezier(0.4,0,0.6,1) infinite',
      },
    },
  },
  plugins: [],
}
