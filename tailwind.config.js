/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './lib/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        'pink-brand': '#c4408c',
        'purple-brand': '#7c3aed',
        blush: '#fdf6fb',
        'blush-border': '#e8d0e4',
        'muted-text': '#7a5570',
        'dark-text': '#1a0a12',
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'Playfair Display', 'serif'],
        sans: ['var(--font-dmsans)', 'DM Sans', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'pink-soft': '0 4px 32px rgba(196, 64, 140, 0.07)',
        'pink-glow': '0 8px 40px rgba(196, 64, 140, 0.18)',
      },
      backgroundImage: {
        'brand-gradient':
          'linear-gradient(135deg, #c4408c 0%, #7c3aed 100%)',
      },
      borderWidth: {
        hairline: '0.5px',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
          '50%': { transform: 'translateY(-24px) translateX(8px)' },
        },
        'float-slower': {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
          '50%': { transform: 'translateY(20px) translateX(-12px)' },
        },
        'bounce-dot': {
          '0%, 80%, 100%': { transform: 'scale(0.6)', opacity: '0.5' },
          '40%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.6s ease-out both',
        'slide-up': 'slide-up 0.6s ease-out both',
        'float-slow': 'float-slow 9s ease-in-out infinite',
        'float-slower': 'float-slower 12s ease-in-out infinite',
        'bounce-dot': 'bounce-dot 1.4s ease-in-out infinite both',
      },
    },
  },
  plugins: [],
};
