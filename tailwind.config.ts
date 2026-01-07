import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: 'hsl(250, 69%, 61%)',
          light: 'hsl(250, 92%, 85%)',
          dark: 'hsl(250, 57%, 53%)',
        },
        title: 'hsl(250, 8%, 15%)',
        text: 'hsl(250, 8%, 45%)',
        'text-light': 'hsl(250, 8%, 65%)',
        input: 'hsl(250, 70%, 96%)',
        body: 'hsl(250, 60%, 99%)',
        container: '#ffffff',
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
      animation: {
        'bounce-slow': 'bounce 2s infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
export default config

