export const langs = ['en', 'fr'] as const
export type Lang = (typeof langs)[number]
export type Text = { en: string; fr: string }

export const isLang = (value: string): value is Lang => (langs as readonly string[]).includes(value)

/**
 * French puts a non-breaking space before double punctuation and inside quotes.
 * Word joiners keep "savent-ils" and "Nord-Ouest" on one line.
 */
const space = String.fromCharCode(0xa0)
const joiner = String.fromCharCode(0x2060)
export const frenchSpacing = (s: string) =>
  s
    .replace(/ ([?!;:»])/g, `${space}$1`)
    .replace(/« /g, `«${space}`)
    .replace(/(\de) année/g, `$1${space}année`)
    .replace(/(\d) à (\d)/g, `$1${space}à${space}$2`)
    .replace(/(\d) (ans|jours|mois|points|pays)\b/g, `$1${space}$2`)
    .replace(/\bci-dessus/g, `ci${joiner}-${joiner}dessus`)
    .replace(/-(ils?|elles?|on|nous|vous|Ouest|Est)\b/g, `${joiner}-${joiner}$1`)

/** `const t = translator(lang)` then `t('English', 'Français')` or `t({ en, fr })`. */
export function translator(lang: Lang) {
  return (en: string | Text, fr?: string): string => {
    const text = typeof en === 'string' ? { en, fr: fr ?? en } : en
    return lang === 'fr' ? frenchSpacing(text.fr) : text.en
  }
}

/** English lives at /about, French at /fr/about. */
export function localHref(lang: Lang, path: string) {
  if (lang === 'en') return path
  return path === '/' ? '/fr' : `/fr${path}`
}

/** Path without its language prefix: /fr/about, /en/about and /about all give /about. */
export function barePath(pathname: string) {
  const bare = pathname.replace(/^\/(en|fr)(?=\/|$)/, '')
  return bare === '' ? '/' : bare
}
