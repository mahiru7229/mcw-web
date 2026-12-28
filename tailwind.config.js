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
        surface: {
          canvas: '#090B10',
          inset: '#0C1018',
          panel: '#111622',
          elevated: '#182030',
          border: '#263044',
          borderStrong: '#3B4863',
        },
        brand: {
          violet: '#7C3AED',
          violetHover: '#6D28D9',
          violetSoft: '#A78BFA',
          emerald: '#10B981',
          amber: '#F59E0B',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
    },
  },
  plugins: [],
};
