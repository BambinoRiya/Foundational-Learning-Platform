'use client'

import { useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { translator, type Lang } from '@/lib/i18n'

/** A news ticker that runs from left to right. */
export function NewsStrip({ items, lang }: { items: string[]; lang: Lang }) {
  const t = translator(lang)
  const [paused, setPaused] = useState(false)
  // The track holds the list four times and slides by half its width, so it never shows a gap.
  const copies = [0, 1, 2, 3]
  return (
    <section aria-label={t('At a glance', 'En bref')} className={`relative flex items-center bg-leaf text-white ${paused ? 'strip-paused' : ''}`}>
      <div className="grow overflow-hidden py-5 lg:py-7">
        <div className="strip-track flex w-max">
          {copies.map((copy) => (
            <ul key={copy} aria-hidden={copy > 0} className="flex shrink-0">
              {items.map((item) => (
                <li key={item} className="flex items-center whitespace-nowrap font-display text-[1.5rem] font-bold tracking-tight lg:text-[1.9rem]">
                  <svg viewBox="0 0 40 40" className="mx-6 size-6 lg:mx-9 lg:size-8" aria-hidden="true">
                    <path d="M20 1 39 20 20 39 1 20Z" fill="#fff" />
                    <path d="M20 12 28 20 20 28 12 20Z" fill="var(--brown)" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? t('Play the strip', 'Relancer le bandeau') : t('Pause the strip', 'Mettre le bandeau en pause')}
        className="mx-3 grid size-11 shrink-0 place-items-center rounded-full bg-brown text-white active:scale-95 lg:mx-5 lg:size-12"
      >
        {paused ? <Play className="size-5" aria-hidden="true" /> : <Pause className="size-5" aria-hidden="true" />}
      </button>
    </section>
  )
}
