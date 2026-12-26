/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: '#1a0f1e',
        panel: '#2a1830',
        mars: '#ff6b35',
        ember: '#ffb347',
        ice: '#9be7ff',
      },
      fontFamily: {
        display: ['Rajdhani', '"Segoe UI"', 'sans-serif'], orbitron: ['Orbitron', 'sans-serif'],
        mono: ['"Cascadia Code"', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
};
