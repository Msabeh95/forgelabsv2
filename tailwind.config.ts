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
        accent: '#5B7BFF',
        'accent-hover': '#7B96FF',
        'accent-tint': '#EEF1FF',
        'brand-dark': '#0D0D0F',
        'text-muted': '#6B6B6B',
        surface: '#F4F5FF',
      },
      fontFamily: {
        sans: ['var(--font-outfit)', 'sans-serif'],
        display: ['var(--font-syne)', 'sans-serif'],
        serif: ['var(--font-dm-serif)', 'serif'],
      },
      borderRadius: {
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
    },
  },
  plugins: [require('@tailwindcss/forms')],
}

export default config
