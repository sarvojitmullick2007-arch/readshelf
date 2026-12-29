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
        sans: ['var(--rs-font-sans)'],
        display: ['var(--rs-font-serif)'],
        serif: ['var(--rs-font-serif)'],
      },
      colors: {
        rs: {
          primary: '#B45309',
          'primary-hover': '#92400E',
          'primary-light': '#FEF3C7',
          accent: '#D97706',
          success: '#65A30D',
          error: '#DC2626',
          bg: '#FAF8F5',
          'bg-subtle': '#F4F0E8',
          surface: '#FFFFFF',
          'surface-soft': '#F4F0E8',
          text: '#1C1917',
          'text-soft': '#78716C',
          'text-muted': '#A8A29E',
          border: '#E7E0D5',
          'border-soft': '#EDE7DD',
          dark: {
            bg: '#141311',
            surface: '#1C1B18',
            'surface-soft': '#26231F',
            text: '#FAF8F5',
            'text-soft': '#A8A29E',
            'text-muted': '#78716C',
            border: '#3D3A34',
            'border-soft': '#2E2A24',
            primary: '#FBBF24',
            'primary-hover': '#FDE047',
            accent: '#FBBF24',
            success: '#86EFAC',
            error: '#F87171',
          }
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
      },
      borderRadius: {
        sm: '4px',
        DEFAULT: '6px',
        md: '6px',
        lg: '8px',
      }
    },
  },
  plugins: [],
}