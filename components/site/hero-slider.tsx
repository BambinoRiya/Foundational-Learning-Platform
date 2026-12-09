'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import Link from 'next/link'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import type { PhotoId } from '@/lib/content/photos'
import { translator, type Lang } from '@/lib/i18n'
import type { Film } from '@/lib/site'
import { Photo } from './photo'
import { PhotoTiles } from './photo-tiles'
import { WatchButton } from './video'

export type Slide = {
  tab: string
  title: string
  lead: string
  action: string
  href: string
  tone: 'forest' | 'pine' | 'brown' | 'soil'
  /** Leave the photo out to show the wall of small photos, with the words in the middle. */
  photo?: PhotoId
  position?: string
  film?: Film
}

const slideTime = 8000
const patches = Array.from({ length: 32 }, (_, i) => i)

export function HeroSlider({ slides, lang }: { slides: Slide[]; lang: Lang }) {
  const t = translator(lang)
  const [current, setCurrent] = useState(0)
  const [previous, setPrevious] = useState<number | null>(null)
  const [playing, setPlaying] = useState(true)
  const [held, setHeld] = useState(false)
  // Photos load one slide ahead, not all at once.
  const [loaded, setLoaded] = useState<number[]>([])
  const touchStart = useRef<{ x: number; y: number } | null>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false)
  }, [])

  useEffect(() => {
    const next = [current, (current + 1) % slides.length]
    const timer = window.setTimeout(() => setLoaded((was) => [...new Set([...was, ...next])]), current === 0 ? 2500 : 0)
    return () => window.clearTimeout(timer)
  }, [current, slides.length])

  const go = (index: number) => {
    const next = (index + slides.length) % slides.length
    if (next === current) return
    setLoaded((was) => [...new Set([...was, next])])
    setPrevious(current)
    setCurrent(next)
  }

  /** Used by every control the visitor touches: once they choose, stop moving on by itself. */
  const choose = (index: number) => {
    setPlaying(false)
    go(index)
  }

  const running = playing && !held
  const moved = previous !== null

  return (
    <section
      aria-roledescription={t('carousel', 'carrousel')}
      aria-label={t('What this platform offers', 'Ce que propose la plateforme')}
      className="relative isolate flex min-h-[calc(100svh-4.5rem)] flex-col overflow-hidden bg-soil text-white lg:max-h-[62rem] lg:min-h-[max(38rem,calc(100svh-5.25rem))]"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
      onTouchStart={(e) => {
        touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }
      }}
      onTouchEnd={(e) => {
        const start = touchStart.current
        touchStart.current = null
        if (!start) return
        const dx = e.changedTouches[0].clientX - start.x
        const dy = e.changedTouches[0].clientY - start.y
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) choose(current + (dx < 0 ? 1 : -1))
      }}
    >
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {slides.map((slide, i) => {
          const state = i === current ? `z-[2] ${moved ? 'hero-arrives' : ''}` : i === previous ? 'z-[1]' : 'invisible'
          return (
            <div key={slide.tab} className={`absolute inset-0 ${state}`} style={{ '--tone': `var(--${slide.tone})` } as CSSProperties}>
              {slide.photo ? (
                <>
                  <div className="absolute inset-0 bg-[var(--tone)]" />
                  <div className="absolute inset-x-0 top-0 h-[58%] overflow-hidden lg:inset-y-0 lg:left-[32%] lg:h-full">
                    {loaded.includes(i) ? (
                      <Photo id={slide.photo} lang={lang} position={slide.position} sizes="(min-width: 64rem) 68vw, 100vw" className={`size-full ${i === current && moved ? 'hero-drift' : ''}`} />
                    ) : null}
                    <div className="hero-fade absolute inset-0" />
                  </div>
                  <div className="grain hero-grain absolute inset-0" />
                </>
              ) : (
                <>
                  <PhotoTiles />
                  <div className="hero-dusk absolute inset-0" />
                </>
              )}
            </div>
          )
        })}
        {moved ? (
          <div key={current} className="hero-patches absolute inset-0 z-[3] grid grid-cols-4 grid-rows-8 lg:grid-cols-8 lg:grid-rows-4" aria-hidden="true">
            {patches.map((i) => (
              <span key={i} style={{ background: `var(--${slides[current].tone})`, animationDelay: `${((i * 13) % 32) * 11}ms` }} />
            ))}
          </div>
        ) : null}
      </div>

      <div className="wrap grid grow" aria-live={running ? 'off' : 'polite'}>
        {slides.map((slide, i) => {
          const active = i === current
          const Title = i === 0 ? 'h1' : 'h2'
          const middle = !slide.photo
          return (
            <div
              key={slide.tab}
              role="group"
              aria-roledescription={t('slide', 'diapositive')}
              aria-label={t(`${i + 1} of ${slides.length}`, `${i + 1} sur ${slides.length}`)}
              inert={!active}
              className={`col-start-1 row-start-1 flex flex-col ${middle ? 'items-center justify-center text-center' : 'justify-end lg:justify-center'} ${active ? (moved ? 'hero-moving' : 'hero-first') : 'invisible'}`}
            >
              <div className={`hero-words pb-8 pt-10 lg:py-12 ${middle ? 'flex flex-col items-center' : ''}`}>
                <Title className={`display-1 ${middle ? 'max-w-[21ch]' : 'max-w-[12ch]'}`}>{slide.title}</Title>
                <p className={`lead mt-5 lg:mt-7 ${middle ? 'max-w-[44ch]' : 'max-w-[32ch]'}`}>{slide.lead}</p>
                <div className={`mt-7 flex flex-wrap items-center gap-3 lg:mt-9 ${middle ? 'justify-center' : ''}`}>
                  <Link href={slide.href} className={`btn ${slide.tone === 'brown' || slide.tone === 'soil' ? 'btn-green' : 'btn-white'}`}>
                    {slide.action}
                  </Link>
                  {slide.film ? <WatchButton film={slide.film} lang={lang} onOpen={() => setPlaying(false)} /> : null}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="relative border-t border-white/30 bg-soil/75">
        <div className="wrap flex items-center gap-2 lg:gap-6">
          <ul className="flex grow gap-2 lg:gap-0">
            {slides.map((slide, i) => {
              const active = i === current
              return (
                <li key={slide.tab} className="grow basis-0">
                  <button
                    type="button"
                    onClick={() => choose(i)}
                    aria-current={active ? 'true' : undefined}
                    className="relative flex h-16 w-full items-center text-left font-display text-[1.05rem] font-bold leading-tight lg:h-20 lg:pr-4 xl:text-[1.2rem]"
                  >
                    <span className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 overflow-hidden rounded-full bg-white/30 lg:-top-[3px] lg:h-[5px] lg:translate-y-0 lg:rounded-none lg:bg-transparent">
                      {active ? (
                        <span
                          key={`${current}-${playing}`}
                          className="block size-full origin-left bg-leaf"
                          style={
                            playing
                              ? { animation: `hero-progress ${slideTime}ms linear both`, animationPlayState: held ? 'paused' : 'running' }
                              : undefined
                          }
                          onAnimationEnd={(e) => {
                            if (e.animationName === 'hero-progress' && playing) go(current + 1)
                          }}
                        />
                      ) : null}
                    </span>
                    <span className={`sr-only transition-opacity duration-200 lg:not-sr-only ${active ? '' : 'lg:opacity-80 lg:hover:opacity-100'}`}>{slide.tab}</span>
                  </button>
                </li>
              )
            })}
          </ul>
          <div className="flex shrink-0 gap-1">
            <HeroButton label={t('Previous', 'Précédent')} onClick={() => choose(current - 1)}>
              <ChevronLeft className="size-6" aria-hidden="true" />
            </HeroButton>
            <HeroButton
              label={playing ? t('Pause the slides', 'Mettre les diapositives en pause') : t('Play the slides', 'Lancer les diapositives')}
              onClick={() => setPlaying(!playing)}
            >
              {playing ? <Pause className="size-5" aria-hidden="true" /> : <Play className="size-5" aria-hidden="true" />}
            </HeroButton>
            <HeroButton label={t('Next', 'Suivant')} onClick={() => choose(current + 1)}>
              <ChevronRight className="size-6" aria-hidden="true" />
            </HeroButton>
          </div>
        </div>
      </div>
    </section>
  )
}

function HeroButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" onClick={onClick} aria-label={label} className="grid size-11 place-items-center rounded-full transition-colors duration-150 hover:bg-white/15 active:scale-95 lg:size-12">
      {children}
    </button>
  )
}
