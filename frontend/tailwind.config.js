/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2D5016',
          50: '#E8F5E0',
          100: '#D1EBC1',
          200: '#A3D783',
          300: '#75C345',
          400: '#47AF07',
          500: '#2D5016',
          600: '#244012',
          700: '#1B300E',
          800: '#122009',
          900: '#091005',
        },
        secondary: {
          DEFAULT: '#FF6B35',
          50: '#FFEDE7',
          100: '#FFDBD0',
          200: '#FFB7A1',
          300: '#FF9372',
          400: '#FF6F43',
          500: '#FF6B35',
          600: '#E05020',
          700: '#B03E18',
          800: '#802C10',
          900: '#501A08',
        },
      },
    },
  },
  plugins: [],
}
