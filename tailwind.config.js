/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#F8FAFC",
        sidebar: "#FFFFFF",
        card: "#FFFFFF",
        border: "#E2E8F0",
        primary: {
          DEFAULT: "#4F46E5",
          foreground: "#FFFFFF",
        },
        text: {
          primary: "#0F172A",
          secondary: "#64748B",
        },
        status: {
          success: "#16A34A",
          warning: "#D97706",
          danger: "#DC2626",
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
