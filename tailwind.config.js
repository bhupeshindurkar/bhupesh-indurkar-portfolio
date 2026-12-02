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
        background: {
          main: '#070611',
          secondary: '#100C1C',
          card: 'rgba(255, 255, 255, 0.04)',
          cardHover: 'rgba(255, 255, 255, 0.07)'
        },
        dark: {
          bg: '#070611',
          card: '#100C1C',
        },
        primary: {
          purple: '#8B5CF6',
          pink: '#EC4899',
          blue: '#38BDF8',
          emerald: '#10B981',
          amber: '#F59E0B'
        },
        neon: {
          purple: '#8B5CF6',
          pink: '#EC4899',
          cyan: '#38BDF8',
        },
        text: {
          main: '#FFFFFF',
          muted: '#A6A0BB',
          dim: '#6D6785'
        }
      },
      fontFamily: {
        space: ['"Space Grotesk"', 'sans-serif'],
        display: ['"Space Grotesk"', 'sans-serif'],
        heading: ['"Space Grotesk"', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace']
      },
      boxShadow: {
        'glow-purple': '0 0 25px rgba(139, 92, 246, 0.35)',
        'glow-pink': '0 0 25px rgba(236, 72, 153, 0.35)',
        'glow-blue': '0 0 25px rgba(56, 189, 248, 0.35)',
        'glass-card': '0 20px 45px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.08)'
      },
      animation: {
        'spin-slow': 'spin 16s linear infinite',
        'spin-reverse': 'spinReverse 12s linear infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite alternate',
        'float-slow': 'floatSlow 4s ease-in-out infinite alternate',
        'fadeIn': 'fadeIn 0.25s ease-out forwards',
        'scaleUp': 'scaleUp 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'shimmer': 'shimmer 2.5s linear infinite'
      },
      keyframes: {
        floatSlow: {
          '0%': { transform: 'translateY(0px)' },
          '100%': { transform: 'translateY(-10px)' }
        },
        pulseGlow: {
          '0%': { opacity: '0.55', transform: 'scale(0.98)' },
          '100%': { opacity: '0.95', transform: 'scale(1.03)' }
        },
        spinReverse: {
          '0%': { transform: 'rotate(360deg)' },
          '100%': { transform: 'rotate(0deg)' }
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        scaleUp: {
          '0%': { opacity: '0', transform: 'scale(0.94) translateY(8px)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0)' }
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' }
        }
      }
    },
  },
  plugins: [],
};
