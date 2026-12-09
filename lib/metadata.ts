import type { Metadata } from 'next'
import { localHref, translator, type Lang, type Text } from '@/lib/i18n'

/** Title, description and language alternates for a page. */
export function pageMetadata(lang: Lang, path: string, title: Text | null, description: Text): Metadata {
  // Invisible joiners help line breaks on the page, but have no place in titles and search results.
  const t = (text: Text) => translator(lang)(text).replaceAll(String.fromCharCode(0x2060), '')
  return {
    ...(title ? { title: t(title) } : {}),
    description: t(description),
    alternates: {
      canonical: localHref(lang, path),
      languages: { en: localHref('en', path), fr: localHref('fr', path), 'x-default': localHref('en', path) },
    },
  }
}
