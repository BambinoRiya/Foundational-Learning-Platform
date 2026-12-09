import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { Publication } from '@/lib/content/publications'
import { localHref, translator, type Lang } from '@/lib/i18n'
import { Book } from './book'

const looks = [
  { card: 'bg-forest text-white', disc: 'bg-brown text-sand', arc: 'border-white', read: 'bg-sand text-ink' },
  { card: 'bg-sand text-ink', disc: 'bg-forest text-white', arc: 'border-white', read: 'bg-brown text-white' },
  { card: 'bg-pine text-white', disc: 'bg-sand text-pine', arc: 'border-white', read: 'bg-white text-ink' },
  { card: 'bg-brown text-white', disc: 'bg-soil text-sand', arc: 'border-white', read: 'bg-white text-ink' },
]

/** Four large cards: the book on a disc of ndop cloth, its name, and a way in. */
export function BookCards({ items, lang }: { items: Publication[]; lang: Lang }) {
  const t = translator(lang)
  return (
    <ul className="grid gap-4 lg:grid-cols-2 lg:gap-6">
      {items.map((p, i) => {
        const look = looks[i % looks.length]
        return (
          <li key={p.slug}>
            <Link
              href={localHref(lang, `/reports/${p.slug}`)}
              className={`grain group relative grid h-full min-h-[15.5rem] grid-cols-[42%_minmax(0,1fr)] sm:grid-cols-[46%_minmax(0,1fr)] overflow-hidden rounded-[1.75rem] sm:min-h-[22rem] lg:min-h-[25rem] xl:min-h-[27rem] 2xl:min-h-[30rem] ${look.card}`}
            >
              <span className="relative" aria-hidden="true">
                <span className={`absolute -bottom-[16%] -left-[26%] aspect-square w-[124%] overflow-hidden rounded-full border-[5px] transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-105 sm:border-8 ${look.disc} ${look.arc}`}>
                  <span className="ndop-field absolute inset-0 [--tile:14rem] sm:[--tile:20rem]" />
                </span>
                <span className="absolute left-1/2 top-1/2 block w-[78%] max-w-[12.75rem] -translate-x-[46%] -translate-y-1/2 lg:max-w-[14.5rem] 2xl:max-w-[16.5rem]">
                  <Book item={p} />
                </span>
              </span>
              <span className="relative flex flex-col justify-center py-6 pl-4 pr-5 sm:py-10 sm:pl-6 sm:pr-8">
                <span className="text-[0.95rem] font-medium sm:text-base">
                  {p.pages} pages
                  {p.date ? <span className="hidden sm:inline">, {lang === 'fr' ? t(p.date).toLowerCase() : t(p.date)}</span> : null}
                </span>
                <span className="mt-1.5 block text-balance font-display text-[1.5rem] font-extrabold leading-[1.04] tracking-[-0.018em] sm:text-[clamp(2rem,2.7vw,3.1rem)]">{t(p.name)}</span>
                <span className="mt-4 hidden max-w-[30ch] text-lg leading-snug sm:block">{t(p.summary)}</span>
                <span className="mt-5 flex items-center gap-3 font-display text-lg font-bold sm:mt-8">
                  <span className={`grid size-11 place-items-center rounded-full transition-transform duration-300 ease-[var(--ease-out)] group-hover:translate-x-1.5 sm:size-12 ${look.read}`}>
                    <ArrowRight className="size-5" strokeWidth={2.6} aria-hidden="true" />
                  </span>
                  {t('Read it', 'Lire')}
                </span>
              </span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
