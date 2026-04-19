/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        display: ['"Outfit"', 'system-ui', 'sans-serif'],
      },
      colors: {
        surface: {
          DEFAULT: '#0a0e17',
          raised: '#111827',
          card: 'rgba(17, 24, 39, 0.55)',
        },
        neon: {
          cyan: '#22d3ee',
          blue: '#38bdf8',
          purple: '#a78bfa',
          pink: '#f472b6',
        },
      },
      backgroundImage: {
        'grid-glow':
          'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(56, 189, 248, 0.25), transparent), radial-gradient(ellipse 60% 40% at 100% 0%, rgba(167, 139, 250, 0.12), transparent)',
        'mesh-gradient':
          'linear-gradient(135deg, rgba(14, 165, 233, 0.08) 0%, transparent 40%), linear-gradient(225deg, rgba(139, 92, 246, 0.1) 0%, transparent 45%)',
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(34, 211, 238, 0.35)',
        'glow-purple': '0 0 40px -10px rgba(167, 139, 250, 0.35)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'pulse-slow': 'pulseSlow 4s ease-in-out infinite',
        float: 'float 8s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSlow: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
    },
  },
  plugins: [],
};
