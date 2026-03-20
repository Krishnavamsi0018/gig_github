/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        amber: { 400: '#FBBF24', 500: '#F59E0B', 600: '#D97706' },
        zinc: {
          950: '#08080A', 900: '#101013', 850: '#18181C',
          800: '#222228', 700: '#3F3F46', 600: '#52525B',
          500: '#71717A', 400: '#A1A1AA', 300: '#D4D4D8',
          200: '#E4E4E7', 100: '#F4F4F5',
        }
      },
      fontFamily: {
        display: ['Bricolage Grotesque', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      backgroundImage: {
        'dot-grid': 'radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)',
      },
      backgroundSize: { 'dot-28': '28px 28px' },
      keyframes: {
        shimmer: { '0%': { backgroundPosition: '-200% center' }, '100%': { backgroundPosition: '200% center' } },
        float: { '0%,100%': { transform: 'translateY(0px)' }, '50%': { transform: 'translateY(-8px)' } },
        'glow-pulse': {
          '0%,100%': { boxShadow: '0 0 20px rgba(245,158,11,0.15)' },
          '50%': { boxShadow: '0 0 40px rgba(245,158,11,0.3), 0 0 80px rgba(245,158,11,0.1)' }
        }
      },
      animation: {
        shimmer: 'shimmer 4s linear infinite',
        float: 'float 4s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
      },
      letterSpacing: { tightest: '-0.04em', tighter: '-0.03em', tight: '-0.02em' },
    }
  },
  plugins: []
}
