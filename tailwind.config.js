/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      colors: {
        ink: '#090a14',
        muted: '#667085',
        blush: '#fff3f8',
        pinkx: '#ff2e73',
        pinksoft: '#ffedf5',
      },
      boxShadow: {
        soft: '0 24px 80px rgba(255, 46, 115, 0.12)',
        card: '0 16px 60px rgba(15, 23, 42, 0.08)',
        pink: '0 16px 38px rgba(255, 46, 115, 0.28)',
      },
      backgroundImage: {
        'pink-gradient': 'linear-gradient(135deg, #ff4f8b 0%, #ff2e73 45%, #ff7ab0 100%)',
        'subtle-grid': 'radial-gradient(circle at 1px 1px, rgba(255,46,115,.12) 1px, transparent 0)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shine: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        shine: 'shine 2.8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
