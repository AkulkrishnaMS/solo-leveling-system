/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'neon-cyan': '#00ff9d',
        'neon-blue': '#00d4ff',
        'neon-red': '#ff3366',
        'dark-bg': '#0a0e14',
        'dark-panel': '#1a1f2e',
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
