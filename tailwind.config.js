/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['"Inter Tight"', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'Menlo', 'Consolas', 'monospace'],
      },
      colors: {
        ink: '#0E0E10',
        paper: '#F4F1EA',
        cream: '#FFF8EC',
        // status colours: green = healthy / running, amber = warning, tomato = incident
        ok: { DEFAULT: '#1FC77E', deep: '#0B6B44' },
        warn: '#FFB020',
        tomato: '#F2542D',
        cobalt: '#2E5BFF',
        navy: '#141A3C',
        // sticker pastels
        butter: '#FFE066',
        sky: '#A8DBFF',
        mint: '#A9F0C9',
        lilac: '#D4C6FF',
        peach: '#FFC4A8',
        pink: '#FFB3DE',
        linkedin: '#0A66C2',
      },
      boxShadow: {
        'hard-sm': '0 2px 0 0 #0E0E10',
        hard: '0 4px 0 0 #0E0E10',
        'hard-md': '0 6px 0 0 #0E0E10',
        'hard-lg': '0 8px 0 0 #0E0E10',
      },
      keyframes: {
        blink: { '0%, 49%': { opacity: '1' }, '50%, 100%': { opacity: '0' } },
        bob: { '0%, 100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
      },
      animation: {
        blink: 'blink 1.1s steps(1) infinite',
        bob: 'bob 5s ease-in-out infinite',
        marquee: 'marquee 40s linear infinite',
      },
    },
  },
  plugins: [],
};
