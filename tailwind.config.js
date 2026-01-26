/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'neon-cyan': '#00d4ff',
        'neon-blue': '#0099ff',
        'electric-blue': '#4d9fff',
        'neon-red': '#ff3366',
        'dark-bg': '#050a1a',
        'dark-panel': '#0a1428',
      },
      fontFamily: {
        'mono': ['JetBrains Mono', 'Fira Code', 'monospace'],
        'futuristic': ['Orbitron', 'Rajdhani', 'sans-serif'],
      },
      boxShadow: {
        'neon-cyan': '0 0 10px #00ff9d, 0 0 20px #00ff9d',
        'neon-blue': '0 0 10px #00d4ff, 0 0 20px #00d4ff',
      },
    },
  },
  plugins: [],
}
