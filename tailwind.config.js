/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        space: {
          950: '#030305',
          900: '#0A0A0F',
          800: '#12121A',
          700: '#1A1A25',
          600: '#252536',
        },
        neon: {
          orange: '#FF6B35',
          pink: '#FF2E7D',
          purple: '#B829DD',
          blue: '#2E6BFF',
          cyan: '#00E5FF',
        },
        brand: {
          orange: '#FF6B35',
          pink: '#FF2E7D',
          purple: '#B829DD',
          blue: '#2E6BFF',
          cyan: '#00E5FF',
          dark: '#030305',
        },
      },
      fontFamily: {
        sans: ['Inter', 'SF Pro Display', 'system-ui', 'sans-serif'],
        display: ['Inter', 'SF Pro Display', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(3.5rem, 10vw, 8rem)', { lineHeight: '1.0', letterSpacing: '-0.04em' }],
        'display-lg': ['clamp(2.5rem, 7vw, 5.5rem)', { lineHeight: '1.05', letterSpacing: '-0.03em' }],
        'display-md': ['clamp(2rem, 5vw, 4rem)', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-sm': ['clamp(1.5rem, 3vw, 2.5rem)', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'hero-glow': 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(255, 107, 53, 0.3), transparent), radial-gradient(ellipse 60% 40% at 80% 50%, rgba(184, 41, 221, 0.2), transparent), radial-gradient(ellipse 50% 50% at 20% 80%, rgba(0, 229, 255, 0.15), transparent)',
        'brand-gradient': 'linear-gradient(135deg, #FF6B35 0%, #FF2E7D 35%, #B829DD 70%, #2E6BFF 100%)',
        'text-gradient': 'linear-gradient(135deg, #FF6B35 0%, #FF2E7D 35%, #B829DD 70%, #2E6BFF 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 3s infinite',
        'pulse-glow': 'pulseGlow 4s ease-in-out infinite',
        'gradient-shift': 'gradientShift 8s ease infinite',
        'spin-slow': 'spin 20s linear infinite',
        'reveal-up': 'revealUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'blur-in': 'blurIn 0.6s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(2deg)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        revealUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        blurIn: {
          '0%': { opacity: '0', filter: 'blur(10px)' },
          '100%': { opacity: '1', filter: 'blur(0)' },
        },
      },
      boxShadow: {
        'neon-orange': '0 0 40px rgba(255, 107, 53, 0.4)',
        'neon-pink': '0 0 40px rgba(255, 46, 125, 0.4)',
        'neon-purple': '0 0 40px rgba(184, 41, 221, 0.4)',
        'neon-blue': '0 0 40px rgba(46, 107, 255, 0.4)',
        'neon-cyan': '0 0 40px rgba(0, 229, 255, 0.4)',
        'glass': '0 8px 32px rgba(0, 0, 0, 0.3)',
      },
      backdropBlur: {
        'xs': '2px',
      },
    },
  },
  plugins: [
    function ({ addUtilities }) {
      addUtilities({
        '.text-gradient': {
          'background-image': 'linear-gradient(135deg, #FF6B35 0%, #FF2E7D 35%, #B829DD 70%, #2E6BFF 100%)',
          '-webkit-background-clip': 'text',
          'background-clip': 'text',
          '-webkit-text-fill-color': 'transparent',
        },
        '.bg-glass': {
          'background-color': 'rgba(255, 255, 255, 0.03)',
          'backdrop-filter': 'blur(20px)',
          '-webkit-backdrop-filter': 'blur(20px)',
          'border': '1px solid rgba(255, 255, 255, 0.08)',
        },
        '.bg-glass-dark': {
          'background-color': 'rgba(0, 0, 0, 0.4)',
          'backdrop-filter': 'blur(24px)',
          '-webkit-backdrop-filter': 'blur(24px)',
          'border': '1px solid rgba(255, 255, 255, 0.06)',
        },
      })
    },
  ],
}
