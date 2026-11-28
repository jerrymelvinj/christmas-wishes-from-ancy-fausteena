/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        crimson: { DEFAULT: '#7B1113', dark: '#5A0C0E', light: '#A3262A' },
        pine: { DEFAULT: '#1D3B2A', dark: '#132A1D', light: '#2F5A3F' },
        cream: { DEFAULT: '#FBF6EE', dark: '#F1E6D4' },
        gold: { DEFAULT: '#D4AF37', light: '#E8CF7A', dark: '#A8862A' },
        ink: '#3A2A22',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        hand: ['Caveat', 'cursive'],
        body: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
