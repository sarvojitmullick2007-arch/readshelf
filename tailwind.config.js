/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Newsreader', 'Georgia', 'serif'],
        serif: ['Newsreader', 'Georgia', 'serif'],
      },
      colors: {
        parchment: {
          50: '#faf8f5',
          100: '#f4f0e8',
          200: '#ede8dd',
          300: '#ded7c8',
          400: '#c5baa5',
          500: '#a89a81',
          600: '#8c7d65',
          700: '#71634f',
          800: '#564b3c',
          900: '#3d3429',
        },
        obsidian: {
          950: '#0e1013',
          900: '#121417',
          850: '#15181d',
          800: '#181b20',
          700: '#20252c',
          600: '#2c333d',
          500: '#404955',
        },
        primary: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#d97706',
          600: '#b45309',
          700: '#92400e',
          800: '#78350f',
          900: '#451a03',
        },
        accent: {
          forest: '#1b4332',
          navy: '#1d2d44',
          ochre: '#b45309',
          crimson: '#991b1b',
        }
      },
      boxShadow: {
        none: 'none',
        sm: 'none',
        md: 'none',
        lg: 'none',
        xl: 'none',
        '2xl': 'none',
        inner: 'none',
        book: 'none',
        'book-lg': 'none',
        glow: 'none',
      },
      borderRadius: {
        none: '0px',
        sm: '2px',
        DEFAULT: '4px',
        md: '6px',
        lg: '8px',
        xl: '10px',
        '2xl': '12px',
      }
    },
  },
  plugins: [],
}
