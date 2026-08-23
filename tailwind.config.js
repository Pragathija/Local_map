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
        college: {
          light: '#fef3c7',
          DEFAULT: '#f59e0b',
          dark: '#b45309',
        },
        cbse: {
          light: '#dbeafe',
          DEFAULT: '#2563eb',
          dark: '#1e40af',
        },
        matric: {
          light: '#d1fae5',
          DEFAULT: '#059669',
          dark: '#065f46',
        },
        dual: {
          light: '#f3e8ff',
          DEFAULT: '#7c3aed',
          dark: '#5b21b6',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
