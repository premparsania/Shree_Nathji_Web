import type { Config } from 'tailwindcss'

// Design tokens:
//   primary button  #024a94            → brand.600
//   headings        #03254c            → ink
//   body/muted text #475b73            → muted
//   body base text  #0b0a0a            → body
//   fonts           DM Sans (body 18/1.6) + Onest (headings, 600)
//   container       max-width 1300px
//   buttons         radius 12px, padding 13px 20px
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eff5fb',
          100: '#d8e6f5',
          500: '#0d62ba',
          600: '#024a94', // primary (buttons, accents)
          700: '#023a75',
          900: '#03254c', // headings / dark panels
        },
        ink: '#03254c',
        muted: '#475b73',
        body: '#0b0a0a',
        surface: '#f0f5fa',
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
