/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#030712',
          900: '#050B16',
          800: '#0A1324',
        },
        navy: {
          950: '#040914',
          900: '#081224',
          800: '#0E1C36',
          700: '#162A4D',
        },
        neon: {
          blue: '#3B82F6',
          blueBright: '#60A5FA',
          cyan: '#22D3EE',
          cyanDeep: '#06B6D4',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        glass: '0 8px 32px rgba(2, 6, 23, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.06)',
        'glass-hover':
          '0 12px 40px rgba(2, 6, 23, 0.7), 0 0 28px -6px rgba(34, 211, 238, 0.25), inset 0 1px 0 rgba(34, 211, 238, 0.2)',
        'neon-blue': '0 0 24px -4px rgba(59, 130, 246, 0.55)',
        'neon-cyan': '0 0 26px -4px rgba(34, 211, 238, 0.45)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        'pulse-slow': {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '0.8' },
        },
      },
      animation: {
        shimmer: 'shimmer 7s ease-in-out infinite',
        'pulse-slow': 'pulse-slow 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
