import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef9ff',
          100: '#d9f0ff',
          200: '#b6e2ff',
          300: '#85cdff',
          400: '#4db2ff',
          500: '#1e97ff',
          600: '#0e78e6',
          700: '#0c60b4',
          800: '#0f4f8f',
          900: '#103f72'
        }
      }
    }
  },
  plugins: []
}

export default config
