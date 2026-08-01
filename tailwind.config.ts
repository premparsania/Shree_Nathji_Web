import type { Config } from 'tailwindcss'

// Design tokens extracted from the live source site (balajiwirecab.com):
//   primary button  rgb(19, 124, 140)  → teal.600
//   headings        rgb(6, 63, 71)     → ink
//   body/muted text rgb(95, 116, 121)  → muted
//   body base text  rgb(11, 10, 10)    → near-black
//   fonts           DM Sans (body 18/1.6) + Onest (headings, 600)
//   container       max-width 1300px
//   buttons         radius 12px, padding 13px 20px
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef6f7',
          100: '#d8ebee',
          500: '#1894a8',
          600: '#137c8c', // primary (buttons, accents)
          700: '#0f6374',
          900: '#063f47', // headings / dark panels
        },
        ink: '#063f47',
        muted: '#5f7479',
        body: '#0b0a0a',
        surface: '#f2f7f8',
      },
      fontFamily: {
        sans: ['"DM Sans"', 'sans-serif'],
        heading: ['Onest', '"DM Sans"', 'sans-serif'],
      },
      borderRadius: {
        btn: '12px',
      },
      maxWidth: {
        site: '1300px',
      },
      transitionTimingFunction: {
        'out-quad': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },
    },
  },
  plugins: [],
} satisfies Config
