import { Coins, GraduationCap, HeartHandshake, Landmark, Laptop, SmilePlus, type LucideIcon } from 'lucide-react'
import { domains, ratingNames, type DomainIcon, type Rating } from '@/lib/content/agenda'
import { translator, type Lang } from '@/lib/i18n'

const icons: Record<DomainIcon, LucideIcon> = {
  governance: Landmark,
  teaching: GraduationCap,
  inclusion: SmilePlus,
  community: HeartHandshake,
  finance: Coins,
  technology: Laptop,
}

const look: Record<Rating, { fill: string; share: string }> = {
  strong: { fill: 'var(--leaf)', share: 'M50 50m-40 0a40 40 0 1 0 80 0a40 40 0 1 0 -80 0' },
  partial: { fill: 'var(--clay)', share: 'M50 10a40 40 0 0 1 0 80Z' },
  weak: { fill: 'var(--brown)', share: 'M50 50V10A40 40 0 0 1 90 50Z' },
}

/** A ball filled a quarter, half or fully, so the rating never depends on colour alone. */
export function RatingBall({ rating, className = '' }: { rating: Rating; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <circle cx="50" cy="50" r="46" fill="#fff" stroke="var(--ink)" strokeWidth="6" />
      <path d={look[rating].share} fill={look[rating].fill} />
    </svg>
  )
}

export function RatingKey({ lang }: { lang: Lang }) {
  const t = translator(lang)
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-3 font-display font-semibold sm:gap-x-8 sm:text-lg">
      {(['strong', 'partial', 'weak'] as const).map((r) => (
        <li key={r} className="flex items-center gap-2.5 sm:gap-3">
          <RatingBall rating={r} className="size-8 sm:size-9" />
          {t(ratingNames[r])}
        </li>
      ))}
    </ul>
  )
}

/** Both regions side by side. */
export function RatingTable({ lang }: { lang: Lang }) {
  const t = translator(lang)
  return (
    <table className="w-full border-separate border-spacing-y-2 font-display sm:border-spacing-y-3">
      <caption className="sr-only">{t('Strength of evidence in each domain, by region', 'Solidité des données probantes par domaine et par région')}</caption>
      <thead className="text-left">
        <tr className="text-base font-bold sm:text-2xl">
          <th scope="col" className="w-full pb-2">
            <span className="sr-only">{t('Domain', 'Domaine')}</span>
          </th>
          <th scope="col" className="px-2 pb-2 text-center max-[22.4rem]:px-1 max-[22.4rem]:text-sm sm:px-8">
            {t('Northwest', 'Nord-Ouest')}
          </th>
          <th scope="col" className="px-2 pb-2 text-center max-[22.4rem]:px-1 max-[22.4rem]:text-sm sm:px-8">
            Centre
          </th>
        </tr>
      </thead>
      <tbody>
        {domains.map((d) => {
          const Icon = icons[d.icon]
          return (
            <tr key={d.icon} className="[&>*]:bg-white">
              <th scope="row" className="rounded-l-[1.5rem] py-4 pl-4 text-left sm:rounded-l-[2rem] sm:py-5 sm:pl-8">
                <span className="flex items-center gap-5">
                  <Icon className="hidden size-12 shrink-0 text-forest sm:block" strokeWidth={1.8} aria-hidden="true" />
                  <span className="text-[clamp(1.05rem,2.1vw,2rem)] font-bold leading-[1.12] tracking-tight max-[22.4rem]:text-[0.95rem]">{t(d.name)}</span>
                </span>
              </th>
              {(['northwest', 'centre'] as const).map((region) => (
                <td key={region} className={`px-2 py-4 max-[22.4rem]:px-1 sm:px-8 sm:py-5 ${region === 'centre' ? 'rounded-r-[1.5rem] pr-4 sm:rounded-r-[2rem]' : ''}`}>
                  <span className="flex flex-col items-center gap-1.5 text-sm font-semibold sm:text-base">
                    <RatingBall rating={d[region]} className="size-12 sm:size-16" />
                    {t(ratingNames[d[region]])}
                  </span>
                </td>
              ))}
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}

/** One region: six big balls in a row. */
export function RegionRatings({ lang, region }: { lang: Lang; region: 'northwest' | 'centre' }) {
  const t = translator(lang)
  return (
    <ul className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-6">
      {domains.map((d) => (
        <li key={d.icon}>
          <RatingBall rating={d[region]} className="w-full max-w-[9.5rem]" />
          <p className="mt-5 font-display text-lg font-semibold">{t(ratingNames[d[region]])}</p>
          <h3 className="mt-1 font-display text-[clamp(1.2rem,1.5vw,1.5rem)] font-bold leading-[1.15]">{t(d.name)}</h3>
        </li>
      ))}
    </ul>
  )
}
