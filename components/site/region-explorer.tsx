'use client'

import { useState } from 'react'
import Link from 'next/link'
import { localHref, translator, type Lang } from '@/lib/i18n'
import { CameroonMap, type ClusterId } from './cameroon-map'

/** The map and the two communities point at each other: hover one and the other responds. */
export function RegionExplorer({ lang, title }: { lang: Lang; title: string }) {
  const t = translator(lang)
  const [active, setActive] = useState<ClusterId | null>(null)
  const regions: { id: ClusterId; name: string; number: string; unit: string; text: string; swatch: string }[] = [
    {
      id: 'northwest',
      name: t('Northwest', 'Nord-Ouest'),
      number: '8',
      unit: t('research questions', 'questions de recherche'),
      text: t('Launched in Bamenda in November 2025, to keep children learning through conflict.', 'Lancée à Bamenda en novembre 2025, pour que les enfants continuent d’apprendre malgré le conflit.'),
      swatch: 'bg-forest text-white',
    },
    {
      id: 'centre',
      name: 'Centre',
      number: '6',
      unit: t('learning domains', 'domaines d’apprentissage'),
      text: t('Launched in Yaoundé in 2025, to bring evidence into policy.', 'Lancée à Yaoundé en 2025, pour que les preuves éclairent les politiques.'),
      swatch: 'bg-brown text-white',
    },
  ]
  return (
    <div className="grid items-center gap-x-[6vw] gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
      <div className="lg:order-2">
        <h2 className="display-2 max-w-[18ch]">{title}</h2>
        <ul className="mt-10 space-y-4 lg:mt-14">
          {regions.map((r) => (
            <li key={r.id}>
              <Link
                href={localHref(lang, `/regions/${r.id}`)}
                onMouseEnter={() => setActive(r.id)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(r.id)}
                onBlur={() => setActive(null)}
                className={`grain grid items-center gap-x-10 gap-y-4 rounded-[2rem] p-7 transition-transform duration-300 ease-[var(--ease-out)] sm:grid-cols-[auto_1fr] sm:p-10 ${r.swatch} ${active === r.id ? 'lg:-translate-x-4' : ''}`}
              >
                <span className="flex items-end gap-4 font-display sm:w-44 sm:flex-col sm:items-start sm:gap-2">
                  <span className="text-[clamp(5rem,9vw,9rem)] font-extrabold leading-[0.78] tracking-tight">{r.number}</span>
                  <span className="text-lg font-semibold leading-tight">{r.unit}</span>
                </span>
                <span>
                  <span className="block font-display text-[clamp(2rem,3vw,3.25rem)] font-extrabold leading-none tracking-tight">{r.name}</span>
                  <span className="lead mt-3 block max-w-[32ch]">{r.text}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <CameroonMap lang={lang} active={active} onActive={setActive} className="mx-auto h-auto w-full max-w-[34rem] lg:order-1" />
    </div>
  )
}
