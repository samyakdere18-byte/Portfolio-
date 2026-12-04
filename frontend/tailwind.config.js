/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        editorial: {
          bg: '#FAFAFC',
          surface: '#FFFFFF',
          navy: '#0F172A',
          blue: '#2563EB',
          charcoal: '#111827',
          muted: '#64748B',
          border: '#E2E8F0',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        editorial: '0 20px 50px -20px rgba(15, 23, 42, 0.08)',
        cardHover: '0 24px 60px -15px rgba(37, 99, 235, 0.14)',
      },
    },
  },
  plugins: [],
};
