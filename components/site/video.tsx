'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Play, X } from 'lucide-react'
import { translator, type Lang } from '@/lib/i18n'
import type { Film } from '@/lib/site'
import { Photo } from './photo'

/** YouTube loads only after a click, from its no-cookie address. */
function Player({ film, lang }: { film: Film; lang: Lang }) {
  return (
    <iframe
      src={`https://www.youtube-nocookie.com/embed/${film.id}?autoplay=1&rel=0&hl=${lang}`}
      title={translator(lang)(film.title)}
      allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
      allowFullScreen
      className="absolute inset-0 size-full border-0"
    />
  )
}

/** A still from the day with the title on it. One press plays the film in the same place. */
function Screen({ film, lang, playing, onPlay, sizes }: { film: Film; lang: Lang; playing: boolean; onPlay: () => void; sizes: string }) {
  const t = translator(lang)
  return (
    <div className="relative aspect-[4/3.4] overflow-hidden rounded-[1.5rem] bg-black shadow-[0_2.5rem_5rem_-2rem_rgb(0_0_0/0.6)] sm:aspect-video">
      {playing ? (
        <Player film={film} lang={lang} />
      ) : (
        <button type="button" onClick={onPlay} className="group absolute inset-0 size-full text-left text-white focus-visible:-outline-offset-8">
          <Photo id={film.still} lang={lang} position={film.position} decorative sizes={sizes} className="size-full transition-transform duration-[1200ms] ease-[var(--ease-out)] group-hover:scale-[1.035]" />
          <span className="absolute inset-0 bg-linear-to-t from-soil via-soil/45 via-38% to-soil/5" aria-hidden="true" />
          <span className="absolute inset-x-0 bottom-0 flex items-end gap-4 p-5 sm:items-center sm:gap-6 sm:p-8">
            <PlayMark className="size-16 sm:size-20 lg:size-24" />
            <span className="font-display">
              <span className="sr-only">{t('Play the film:', 'Lire le film :')} </span>
              <span className="block max-w-[22ch] text-[clamp(1.35rem,2.1vw,2.2rem)] font-bold leading-[1.1] tracking-tight">{t(film.title)}</span>
              <span className="mt-1.5 block font-medium text-mint">{minutes(film, lang)}</span>
            </span>
          </span>
        </button>
      )}
    </div>
  )
}

function PlayMark({ className = '' }: { className?: string }) {
  return (
    <span className={`relative grid shrink-0 place-items-center rounded-full bg-leaf text-white transition-transform duration-300 ease-[var(--ease-out)] group-hover:scale-110 group-active:scale-100 ${className}`} aria-hidden="true">
      <span className="play-ring absolute inset-0 rounded-full border-2 border-leaf" />
      <Play className="ml-[8%] size-[42%] fill-current" strokeWidth={1.5} />
    </span>
  )
}

const minutes = (film: Film, lang: Lang) => translator(lang)(`${film.minutes} minutes`, `${film.minutes} minutes`)

/** One film on its own. */
export function FilmScreen({ film, lang, sizes = '(min-width: 64rem) 60vw, 100vw' }: { film: Film; lang: Lang; sizes?: string }) {
  const [playing, setPlaying] = useState(false)
  return <Screen film={film} lang={lang} playing={playing} onPlay={() => setPlaying(true)} sizes={sizes} />
}

/** A large screen beside some words and the list of films. */
export function FilmRoom({ films, lang, children }: { films: Film[]; lang: Lang; children: ReactNode }) {
  const t = translator(lang)
  const [current, setCurrent] = useState(0)
  const [playing, setPlaying] = useState(false)
  return (
    <div className="grid items-center gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] xl:gap-x-20">
      <div>{children}</div>
      <Screen key={films[current].id} film={films[current]} lang={lang} playing={playing} onPlay={() => setPlaying(true)} sizes="(min-width: 64rem) 60vw, 100vw" />
      <ul className="grid gap-2 sm:grid-cols-2 lg:col-start-2 lg:-mt-5 lg:gap-4" aria-label={t('Choose a film', 'Choisir un film')}>
        {films.map((film, i) => {
          const active = i === current
          return (
            <li key={film.id}>
              <button
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setCurrent(i)
                  setPlaying(true)
                }}
                className={`group flex w-full items-center gap-4 rounded-[1.25rem] p-2 text-left font-display transition-colors duration-200 ${active ? 'bg-white/14' : 'hover:bg-white/8'}`}
              >
                <span className="relative block aspect-video w-28 shrink-0 overflow-hidden rounded-xl sm:w-32">
                  <Photo id={film.still} lang={lang} position={film.position} decorative sizes="8rem" className="size-full" />
                  <span className={`absolute inset-0 grid place-items-center ${active ? 'bg-soil/55' : 'bg-soil/25'}`} aria-hidden="true">
                    <Play className={`size-6 fill-current ${active ? 'text-leaf' : 'text-white'}`} />
                  </span>
                </span>
                <span>
                  <span className="block text-balance text-[1.08rem] font-bold leading-tight">{t(film.title)}</span>
                  <span className="mt-0.5 block text-[0.95rem] font-medium opacity-80">{minutes(film, lang)}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

/** A small round still that opens the film over the page. */
export function WatchButton({ film, lang, onOpen }: { film: Film; lang: Lang; onOpen?: () => void }) {
  const t = translator(lang)
  const [open, setOpen] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const el = dialog.current
    if (!el) return
    if (open && !el.open) el.showModal()
    document.documentElement.style.overflow = open ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => {
          onOpen?.()
          setOpen(true)
        }}
        className="group flex items-center gap-3.5 rounded-full bg-white/16 p-1.5 pr-6 text-left font-display font-bold leading-tight transition-colors duration-200 hover:bg-white/28 active:scale-[0.98]"
      >
        <span className="relative block size-[3.25rem] overflow-hidden rounded-full">
          <Photo id={film.still} lang={lang} position={film.position} decorative sizes="4rem" className="size-full" />
          <span className="absolute inset-0 grid place-items-center bg-soil/45" aria-hidden="true">
            <Play className="ml-0.5 size-5 fill-leaf text-leaf transition-transform duration-200 group-hover:scale-125" />
          </span>
        </span>
        <span>
          {t('Watch the film', 'Voir le film')}
          <span className="block text-[0.95rem] font-medium">{minutes(film, lang)}</span>
        </span>
      </button>
      <dialog
        ref={dialog}
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        aria-label={t(film.title)}
        className="m-auto w-[min(94vw,calc(84svh*16/9),90rem)] max-w-none overflow-visible bg-transparent text-left backdrop:bg-[rgb(30_22_12/0.88)]"
      >
        {open ? (
          <>
            <div className="flex items-center justify-between gap-4 pb-3 text-white">
              <p className="font-display text-lg font-bold leading-tight sm:text-2xl">{t(film.title)}</p>
              <button type="button" onClick={() => dialog.current?.close()} className="grid size-12 shrink-0 place-items-center rounded-full bg-white text-ink active:scale-95">
                <X className="size-6" aria-hidden="true" />
                <span className="sr-only">{t('Close', 'Fermer')}</span>
              </button>
            </div>
            <div className="relative aspect-video overflow-hidden rounded-[1.25rem] bg-black">
              <Player film={film} lang={lang} />
            </div>
          </>
        ) : null}
      </dialog>
    </>
  )
}
