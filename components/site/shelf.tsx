import Link from 'next/link'
import type { Publication } from '@/lib/content/publications'
import { localHref, translator, type Lang } from '@/lib/i18n'
import { Book } from './book'

/** Books standing in a row on a shelf. Each one opens in the reader on this site. */
export function Shelf({ items, lang }: { items: Publication[]; lang: Lang }) {
  const t = translator(lang)
  return (
    <ul className="scroll-x mx-auto flex max-w-[112rem] snap-x items-end gap-7 px-[var(--gutter)] pt-8 sm:gap-10 lg:gap-[3.4vw]">
      {items.map((p) => (
        <li key={p.slug} className="w-[11.5rem] shrink-0 snap-center sm:w-[14rem] lg:w-auto lg:min-w-0 lg:max-w-[21rem] lg:shrink lg:grow lg:basis-0">
          <Link href={localHref(lang, `/reports/${p.slug}`)} className="group block rounded-lg">
            <span className="block text-balance font-display text-[1.1rem] font-bold leading-tight lg:text-[1.3rem] underline-offset-4 group-hover:underline">{t(p.name)}</span>
            <span className="mb-5 mt-1 block text-[0.95rem] text-mute">
              {p.language === 'en' ? t('English', 'En anglais') : t('French', 'En français')}, {p.pages} pages
            </span>
            <span className="block px-[4%]">
              <Book item={p} />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
