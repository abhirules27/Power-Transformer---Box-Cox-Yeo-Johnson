/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      keyframes: {
        'slide-up':    { from: { transform: 'translateY(100%)' }, to: { transform: 'translateY(0)' } },
        'slide-left':  { from: { transform: 'translateX(100%)' }, to: { transform: 'translateX(0)' } },
        'slide-right': { from: { transform: 'translateX(-100%)' }, to: { transform: 'translateX(0)' } },
      },
      animation: {
        'slide-up':    'slide-up 0.25s ease-out',
        'slide-left':  'slide-left 0.22s ease-out',
        'slide-right': 'slide-right 0.22s ease-out',
      },
    },
  },
  plugins: [],
}

