/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        syne: ['var(--font-syne)', 'sans-serif'],
        dm: ['var(--font-dm-sans)', 'sans-serif'],
      },
      colors: {
        navy: {
          DEFAULT: '#060f1e',
          50: '#f0f4fa',
          100: '#d9e4f2',
          200: '#a8c0de',
          300: '#6e96c8',
          400: '#3d70b2',
          500: '#1a4a8a',
          600: '#0f3166',
          700: '#0b1a2e',
          800: '#081422',
          900: '#060f1e',
        },
        gold: {
          DEFAULT: '#e8a020',
          light: '#f5b942',
          dark: '#c4821a',
        },
        ocean: {
          DEFAULT: '#1254a4',
          light: '#1a6bc9',
          dark: '#0d3f7a',
        },
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(ellipse 70% 60% at 70% 50%, rgba(18,84,164,0.25) 0%, transparent 70%), radial-gradient(ellipse 40% 40% at 20% 80%, rgba(232,160,32,0.08) 0%, transparent 60%)',
        'grid-pattern': "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
      },
      backgroundSize: {
        'grid': '60px 60px',
      },
      animation: {
        'pulse-dot': 'pulseDot 2s ease-in-out infinite',
        'float': 'float 4s ease-in-out infinite',
        'float-delayed': 'float 5s ease-in-out infinite 2s',
        'map-pulse': 'mapPulse 2s ease-in-out infinite',
      },
      keyframes: {
        pulseDot: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.5', transform: 'scale(1.4)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        mapPulse: {
          '0%, 100%': { boxShadow: '0 0 0 6px rgba(232,160,32,0.2), 0 0 0 12px rgba(232,160,32,0.1)' },
          '50%': { boxShadow: '0 0 0 10px rgba(232,160,32,0.15), 0 0 0 20px rgba(232,160,32,0.05)' },
        },
      },
      boxShadow: {
        'card': '0 4px 24px rgba(6,15,30,0.08)',
        'card-hover': '0 20px 50px rgba(18,84,164,0.12)',
        'gold': '0 12px 30px rgba(232,160,32,0.35)',
        'blue': '0 12px 30px rgba(18,84,164,0.3)',
        'sticky': '0 8px 24px rgba(0,0,0,0.2)',
      },
    },
  },
  plugins: [],
}
