import localFont from 'next/font/local'

// Both fonts are stored in the project, so the site builds and loads without calling Google.
// The files cover French accents and ligatures. Both use the SIL Open Font Licence.

// Gabarito was drawn for an online learning platform: bold, round and friendly.
export const heading = localFont({
  src: '../../public/fonts/gabarito.woff2',
  weight: '400 900',
  variable: '--font-heading',
  display: 'swap',
})

// Atkinson Hyperlegible Next was drawn by the Braille Institute for easy reading.
export const body = localFont({
  src: '../../public/fonts/atkinson.woff2',
  weight: '200 800',
  variable: '--font-body',
  display: 'swap',
})

// Atkinson draws zero with a slash, which reads as a code or an empty-set sign in running text.
// Digits come from the heading font instead.
export const digits = localFont({
  src: '../../public/fonts/gabarito.woff2',
  weight: '400 900',
  variable: '--font-digits',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+30-39' }],
})
