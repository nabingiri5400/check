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
        cyber: {
          bg: "#060608",
          card: "rgba(10, 10, 14, 0.7)",
          cardHover: "rgba(16, 16, 24, 0.85)",
          purple: "#a855f7",
          blue: "#06b6d4",
          pink: "#ec4899",
          border: "rgba(168, 85, 247, 0.15)",
          borderHover: "rgba(6, 182, 212, 0.4)",
          text: "#94a3b8",
          textLight: "#f8fafc",
          grid: "rgba(168, 85, 247, 0.04)"
        }
      },
      fontFamily: {
        sans: ["Outfit", "sans-serif"],
        mono: ["Share Tech Mono", "Courier New", "monospace"],
      },
      boxShadow: {
        'neon-purple': '0 0 20px rgba(168, 85, 247, 0.25)',
        'neon-blue': '0 0 20px rgba(6, 182, 212, 0.25)',
        'neon-pink': '0 0 20px rgba(236, 72, 153, 0.25)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
      backgroundImage: {
        'cyber-grid': 'linear-gradient(to right, rgba(168, 85, 247, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(168, 85, 247, 0.04) 1px, transparent 1px)',
        'cyber-radial': 'radial-gradient(circle at 50% 50%, rgba(6, 182, 212, 0.1) 0%, transparent 80%)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'matrix': 'matrix 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
