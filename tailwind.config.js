/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#E3002B',
          hover: '#c7002a',
          light: '#FFF5F7',
        },
        info: {
          DEFAULT: '#0066CC',
          light: '#E3F5FF',
        }
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Noto Sans KR', 'sans-serif'],
      },
    },
  },
  plugins: [],
}



