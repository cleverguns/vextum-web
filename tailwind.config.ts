import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        midnight: '#090F15',
        mountainside: '#262E36',
        'apres-ski': '#6C6D74',
        slopes: '#B3B7BA',
        arctic: '#D3D1CE',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-cormorant)', 'Georgia', 'serif'],
      },
      animation: {
        'marquee': 'marquee 35s linear infinite',
        'marquee-reverse': 'marqueeReverse 35s linear infinite',
        'pulse-ring': 'pulseRing 2.5s ease-out infinite',
        'pulse-ring-delay': 'pulseRing 2.5s ease-out 1.2s infinite',
        'float': 'float 7s ease-in-out infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        marqueeReverse: {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(1)', opacity: '0.8' },
          '100%': { transform: 'scale(2.8)', opacity: '0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-18px) rotate(0.5deg)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 12px 2px rgba(211,209,206,0.15)' },
          '50%': { boxShadow: '0 0 28px 6px rgba(211,209,206,0.35)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
