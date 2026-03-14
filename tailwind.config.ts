import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fdf8f0',
          100: '#faefd9',
          200: '#f4dab0',
          300: '#ecc07f',
          400: '#e2a04d',
          500: '#d4832a',  // ← color principal
          600: '#b86820',
          700: '#8f4e1a',
          800: '#6b3a18',
          900: '#4a2810',
        },
        cream: {
          50: '#fffdf7',
          100: '#fdf6e3',
          200: '#f9ecc6',
        },
        bark: {
          600: '#7a5230',
          700: '#5c3d1e',
          800: '#3e2a12',
          900: '#1e1208',
        },
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],  // ← títulos
        body: ['Lato', 'sans-serif'],          // ← cuerpo
      },
    },
  },
  plugins: [],
}

export default config