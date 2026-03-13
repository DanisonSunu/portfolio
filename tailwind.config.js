/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        colors: {
          purple: '#7B2FBE',
          violet: '#9D4EDD',
          blue: '#0077B6',
          cyan: '#00B4D8',
          dark: '#050A14',
          darker: '#020508',
          card: '#0A1628',
          border: '#1A2744',
        },
      },
      fontFamily: {
        display: ['"Orbitron"', 'sans-serif'],
        body: ['"Rajdhani"', 'sans-serif'],
        mono: ['"Share Tech Mono"', 'monospace'],
      },
      animation: {
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'scan-line': 'scanLine 3s linear infinite',
        'flicker': 'flicker 0.15s infinite',
      },
      keyframes: {
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(123, 47, 190, 0.5)' },
          '50%': { boxShadow: '0 0 40px rgba(123, 47, 190, 0.9), 0 0 60px rgba(0, 180, 216, 0.3)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        scanLine: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        flicker: {
          '0%, 19%, 21%, 23%, 25%, 54%, 56%, 100%': { opacity: '1' },
          '20%, 24%, 55%': { opacity: '0.4' },
        },
      },
      backgroundImage: {
        'theme-gradient': 'linear-gradient(135deg, #050A14 0%, #0A1628 50%, #050A14 100%)',
        'purple-glow': 'radial-gradient(ellipse at center, rgba(123, 47, 190, 0.3) 0%, transparent 70%)',
      },
    },
  },
  plugins: [],
}
