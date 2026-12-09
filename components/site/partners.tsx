import { translator, type Lang } from '@/lib/i18n'
import { partnerLinks } from '@/lib/site'

/** One quiet row of logos. */
export function Partners({ lang }: { lang: Lang }) {
  const t = translator(lang)
  const partners = [
    { name: t('MINEDUB, Ministry of Basic Education', 'MINEDUB, ministère de l’Éducation de base'), url: partnerLinks.minedub, src: '/logos/minedub.webp', w: 562, h: 600, size: 'h-16 sm:h-20' },
    { name: 'eBASE Africa', url: partnerLinks.ebase, src: '/logos/ebase.svg', w: 1000, h: 387, size: 'h-9 sm:h-12' },
    { name: 'Unlocking Data', url: partnerLinks.unlockingData, src: '/logos/unlocking-data.webp', w: 827, h: 600, size: 'h-14 sm:h-[4.5rem]' },
  ]
  return (
    <section aria-label={t('Partners', 'Partenaires')}>
      <div className="wrap flex flex-col gap-x-10 gap-y-7 py-9 lg:flex-row lg:items-center lg:justify-between lg:py-10">
        <div className="flex flex-wrap items-center gap-x-10 gap-y-4 xl:gap-x-14">
          <h2 className="w-full font-display text-lg font-bold lg:w-auto">{t('Our partners', 'Nos partenaires')}</h2>
          <ul className="flex w-full items-center justify-between gap-4 sm:w-auto sm:justify-start sm:gap-x-12 xl:gap-x-16">
            {partners.map((p) => (
              <li key={p.name}>
                <a href={p.url} rel="noopener" className="block rounded-lg transition-transform duration-300 ease-[var(--ease-out)] hover:scale-105">
                  <img src={p.src} alt={p.name} width={p.w} height={p.h} loading="lazy" className={`w-auto ${p.size}`} />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex items-center gap-x-5 border-t-2 border-ash pt-6 sm:gap-x-9 lg:border-l-2 lg:border-t-0 lg:py-3 lg:pl-10">
          <p className="font-display font-semibold leading-tight text-mute max-sm:w-min">{t('Supported by', 'Avec l’appui de')}</p>
          <img src="/logos/gpe-kix.webp" alt="GPE KIX, Knowledge Innovation Exchange" width={975} height={260} loading="lazy" className="h-7 w-auto max-[22.4rem]:h-5 sm:h-9" />
          <img src="/logos/idrc-canada.webp" alt="IDRC CRDI, Canada" width={603} height={260} loading="lazy" className="h-12 w-auto max-[22.4rem]:h-10 sm:h-14" />
        </div>
      </div>
    </section>
  )
}
