/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./frontend/index.html",
    "./frontend/src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          primary: '#050816',
          secondary: '#0a1020',
        },
        panel: {
          bg: '#0f1a2c',
          border: '#1c2a44',
        },
        text: {
          primary: '#dbe7ff',
        },
        alert: {
          red: '#ef4444',
        },
      },
      boxShadow: {
        'blue-glow': '0 0 15px rgba(59, 130, 246, 0.15)',
      }
    },
  },
  plugins: [],
}
