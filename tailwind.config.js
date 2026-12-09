/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#1C1C1E',
        coral: '#E8634A',
        snow: '#FAFAFA',
        graphite: '#2D2D2D',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      transitionTimingFunction: {
        magnetic: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },
      boxShadow: {
        architectural: '0 20px 50px -15px rgba(28, 28, 30, 0.07), 0 4px 16px -4px rgba(28, 28, 30, 0.04)',
        'architectural-hover': '0 28px 65px -15px rgba(28, 28, 30, 0.13), 0 10px 24px -6px rgba(232, 99, 74, 0.10)',
      },
    },
  },
  plugins: [],
};
