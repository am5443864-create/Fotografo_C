/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#07070A',
          900: '#0B0B10',
          800: '#12121A',
        },
        rego: {
          red: '#E11D2E',
          purple: '#5B3DF5',
          blue: '#2B6BFF',
        },
      },
      boxShadow: {
        soft: '0 10px 30px rgba(0,0,0,.30)',
      },
      letterSpacing: {
        wide2: '.18em',
      },
    },
  },
  plugins: [],
}

