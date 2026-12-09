'use client'

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { emptySquares, focuses, gridCounts, totalSquares } from '@/lib/content/gap-map'
import { translator, type Lang } from '@/lib/i18n'

type MapWindow = Window & { egm?: { filter: (ids: number[]) => void } }

/**
 * The interactive Evidence Gap Map. On the homepage the panel sits beside it;
 * on the Evidence page the map takes the full width with the panel above.
 */
export function GapMap({ lang, title, wide = false, children }: { lang: Lang; title: string; wide?: boolean; children?: ReactNode }) {
  const t = translator(lang)
  const frame = useRef<HTMLIFrameElement>(null)
  const [current, setCurrent] = useState(0)
  const [ready, setReady] = useState(false)
  // On touch screens the map waits for a tap, so it never traps the page while scrolling past.
  const [awake, setAwake] = useState(false)

  const focus = focuses[current]
  const counts = gridCounts(focus)
  const empty = emptySquares(focus)

  const apply = useCallback((ids: number[]) => {
    const map = (frame.current?.contentWindow as MapWindow | null)?.egm
    if (map) map.filter(ids)
    return Boolean(map)
  }, [])

  // The iframe can finish loading before React attaches, so ask it until it answers.
  useEffect(() => {
    if (ready) return
    const timer = window.setInterval(() => {
      if ((frame.current?.contentWindow as MapWindow | null)?.egm) setReady(true)
    }, 400)
    return () => window.clearInterval(timer)
  }, [ready])

  useEffect(() => {
    if (ready) apply(focus.filter)
  }, [ready, focus, apply])

  const src = `/egm/index.html${lang === 'fr' ? '?lang=fr' : ''}`

  return (
    <div className={wide ? 'space-y-8 lg:space-y-12' : 'grid items-center gap-10 lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)] lg:gap-14 xl:gap-20'}>
      <div className={wide ? 'grid items-center gap-x-16 gap-y-8 lg:grid-cols-[1.3fr_1fr]' : 'lg:order-2'}>
        <div>
          <h2 className="display-2">{title}</h2>
          <div role="group" aria-label={t('Show studies about', 'Afficher les études sur')} className="mt-7 flex flex-wrap gap-2">
            {focuses.map((f, i) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={i === current}
                onClick={() => setCurrent(i)}
                className={`min-h-11 rounded-full px-4 font-display font-semibold transition-colors duration-150 active:scale-[0.97] ${
                  i === current ? 'bg-sand text-ink' : 'bg-white/12 text-white hover:bg-white/25'
                }`}
              >
                {t(f.name)}
              </button>
            ))}
          </div>
          {children ? <div className={wide ? 'mt-8' : 'hidden'}>{children}</div> : null}
        </div>

        <div className={`flex items-center gap-6 sm:gap-8 ${wide ? '' : 'mt-8'}`}>
          <svg viewBox="0 0 200 260" className="w-[42%] max-w-[12.5rem] shrink-0" aria-hidden="true">
            {counts.flatMap((row, y) =>
              row.map((n, x) => (
                <g key={`${x}-${y}`} transform={`translate(${x * 20 + 10} ${y * 20 + 10})`}>
                  <circle r="2" fill="#fff" opacity="0.35" />
                  <circle
                    r="10"
                    fill="var(--sand)"
                    style={{ transform: `scale(${n ? Math.min(1, 0.34 + Math.sqrt(n) * 0.18) : 0})`, transition: `transform 450ms var(--ease-out) ${(x + y) * 12}ms` }}
                  />
                </g>
              )),
            )}
          </svg>
          <div aria-live="polite">
            <p className="font-display leading-none">
              <span className="block text-[clamp(4rem,7vw,7rem)] font-extrabold tracking-tight tabular-nums">{focus.studies}</span>
              <span className="mt-1 block text-xl font-semibold">{t('studies', 'études')}</span>
            </p>
            <p className="mt-5 max-w-[17ch] text-lg leading-snug">
              {t(`${empty} of ${totalSquares} squares are still empty.`, `${empty} cases sur ${totalSquares} sont encore vides.`)}
            </p>
          </div>
        </div>

        {!wide && children ? <div className="mt-9 flex flex-wrap gap-3">{children}</div> : null}
      </div>

      <div className={`relative overflow-hidden rounded-[1.75rem] bg-white ${wide ? '' : 'lg:order-1'}`}>
        <iframe
          ref={frame}
          src={src}
          loading="lazy"
          allow="fullscreen"
          title={t('Interactive Evidence Gap Map: foundational learning in Cameroon', 'Carte interactive des données probantes : apprentissage fondamental au Cameroun')}
          className={`block w-full border-0 ${wide ? 'h-[min(34rem,78svh)] md:h-[min(54rem,86svh)]' : 'h-[min(32rem,76svh)] lg:h-[min(46rem,82svh)]'}`}
        />
        {awake ? null : (
          <button
            type="button"
            onClick={() => setAwake(true)}
            className="absolute inset-0 hidden items-end justify-center bg-linear-to-t from-soil/55 to-soil/0 to-45% pb-8 pointer-coarse:flex"
          >
            <span className="btn btn-green">{t('Tap to explore the map', 'Touchez pour explorer la carte')}</span>
          </button>
        )}
      </div>
    </div>
  )
}
