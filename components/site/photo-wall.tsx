'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { photos, type PhotoId, type PhotoInfo } from '@/lib/content/photos'
import { translator, type Lang } from '@/lib/i18n'
import { Photo, photoSrc } from './photo'
import { Shape, type ShapeName } from './shapes'

/** Chosen by hand so the widest scenes land on the biggest tiles and near-identical shots stay apart. */
const order: PhotoId[] = [
  'nw-discussion', 'ce-27', 'ce-22', 'nw-mic', 'ce-41',
  'ce-03', 'nw-family', 'ce-16',
  'ce-09', 'nw-podium', 'nw-groupwork', 'ce-39', 'ce-19',
  'nw-portrait-row', 'ce-24', 'ce-07',
  'nw-table-wide', 'ce-13', 'ce-21', 'nw-laptops', 'ce-30',
  'ce-43', 'nw-dignitaries', 'ce-12',
  'nw-papers', 'ce-01', 'nw-hall', 'ce-26', 'ce-04',
  'ce-42', 'ce-18', 'ce-06',
  'ce-36', 'ce-11', 'ce-20', 'ce-14', 'ce-02',
  'ce-08', 'nw-conversation', 'ce-23',
  'ce-10', 'ce-17', 'ce-40', 'ce-28', 'ce-05',
  'ce-44', 'ce-15', 'ce-33',
  'ce-31', 'ce-38', 'ce-32', 'ce-37', 'ce-34', 'ce-35',
]

/** Where the face is, for tight crops. */
const focus: Partial<Record<PhotoId, string>> = {
  'ce-22': '72% 30%',
  'ce-16': '80% 30%',
  'ce-24': '58% 20%',
  'ce-21': '45% 30%',
  'ce-12': '42% 40%',
  'ce-27': '50% 20%',
  'ce-19': '14% 40%',
  'nw-family': '60% 62%',
  'nw-portrait-row': '50% 30%',
  'nw-dignitaries': '50% 60%',
}

type Tile = { id: PhotoId; size: 'one' | 'big' | 'wide' | 'half' | 'full'; right?: boolean; shape?: { name: ShapeName; cell: string; cloth: string } }

const shapes: NonNullable<Tile['shape']>[] = [
  { name: 'petal', cell: 'bg-sand', cloth: 'text-brown/45' },
  { name: 'step', cell: 'bg-forest', cloth: 'text-mint/45' },
  { name: 'arch', cell: 'bg-brown', cloth: 'text-sand/60' },
  { name: 'petal', cell: 'bg-pine', cloth: 'text-sand/60' },
]

/** Splits the photos into bands of five and three that always fill the width, whatever the count. */
function layout(ids: PhotoId[]): Tile[] {
  const tiles: Tile[] = []
  let left = [...ids]
  for (let band = 0; left.length; band++) {
    let n = Math.min(band % 2 ? 3 : 5, left.length)
    if (left.length - n === 1) n -= 1
    const row = left.slice(0, n)
    left = left.slice(n)
    const flip = band % 4 > 1
    const shape = shapes[band % shapes.length]
    row.forEach((id, i) => {
      if (n === 5) tiles.push(i === (flip ? 2 : 0) ? { id, size: 'big', right: flip } : { id, size: 'one', shape: i === (flip ? 4 : 2) ? shape : undefined })
      else if (n === 3) tiles.push(i === (flip ? 0 : 1) ? { id, size: 'wide' } : { id, size: 'one', shape: i === (flip ? 1 : 2) ? shape : undefined })
      else tiles.push({ id, size: n === 4 ? 'one' : n === 2 ? 'half' : 'full' })
    })
  }
  return tiles
}

const sizeClass: Record<Tile['size'], string> = {
  one: 'aspect-[4/3]',
  big: 'col-span-2 aspect-[4/3] lg:row-span-2 lg:aspect-auto',
  wide: 'col-span-2 aspect-[16/9] lg:aspect-auto',
  half: 'col-span-2 aspect-[16/9]',
  full: 'col-span-2 aspect-[16/9] lg:col-span-4 lg:aspect-[21/9]',
}

type Place = 'all' | 'nw' | 'ce'

export function PhotoWall({ lang }: { lang: Lang }) {
  const t = translator(lang)
  const [place, setPlace] = useState<Place>('all')
  const [all, setAll] = useState(false)
  const [at, setAt] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const touch = useRef(0)

  const matching = order.filter((id) => place === 'all' || id.startsWith(place))
  const shown = all ? matching : matching.slice(0, 24)
  const places: { id: Place; name: string }[] = [
    { id: 'all', name: t('All', 'Toutes') },
    { id: 'nw', name: t('Bamenda, 2025', 'Bamenda, 2025') },
    { id: 'ce', name: t('Yaoundé, 2026', 'Yaoundé, 2026') },
  ]

  const step = useCallback((by: number) => setAt((i) => (i === null ? i : (i + by + matching.length) % matching.length)), [matching.length])

  const open = (i: number) => {
    setAt(i)
    dialog.current?.showModal()
  }

  // Fetch the photos on either side so moving on feels instant.
  useEffect(() => {
    if (at === null) return
    for (const by of [1, -1]) {
      const img = new Image()
      img.src = photoSrc(matching[(at + by + matching.length) % matching.length], 2000)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [at])

  const current = at === null ? null : matching[at]
  const info: PhotoInfo | null = current ? photos[current] : null

  return (
    <div>
      <div role="group" aria-label={t('Choose a place', 'Choisir un lieu')} className="flex flex-wrap gap-2 px-2 sm:gap-3 sm:px-0">
        {places.map((p) => (
          <button
            key={p.id}
            type="button"
            aria-pressed={place === p.id}
            onClick={() => {
              setPlace(p.id)
              setAll(false)
            }}
            className={`btn ${place === p.id ? 'btn-brown' : 'bg-white hover:bg-mint'}`}
          >
            {p.name}
            <span className="font-medium opacity-75">{order.filter((id) => p.id === 'all' || id.startsWith(p.id)).length}</span>
          </button>
        ))}
      </div>

      <ul className="mt-8 grid grid-flow-dense grid-cols-2 gap-2 sm:gap-3 lg:mt-10 lg:grid-cols-4">
        {layout(shown).map((tile, i) => {
          const index = matching.indexOf(tile.id)
          return (
            <li key={tile.id} className={`relative ${sizeClass[tile.size]} ${tile.right ? 'lg:col-start-3' : ''}`}>
              <button type="button" onClick={() => open(index)} className={`group absolute inset-0 overflow-hidden rounded-[1.25rem] sm:rounded-[1.75rem] ${tile.shape ? `grain ${tile.shape.cell}` : 'bg-ash'}`}>
                {tile.shape ? (
                  <>
                    <span className={`ndop-field absolute inset-0 [--tile:15rem] ${tile.shape.cloth}`} aria-hidden="true" />
                    <span className="absolute inset-x-0 bottom-0 top-[7%] flex justify-center">
                      <Shape name={tile.shape.name} className={`relative transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-105 ${tile.shape.name === 'arch' ? 'h-full' : 'h-[93%]'}`}>
                        <Photo id={tile.id} lang={lang} position={focus[tile.id]} sizes="(min-width: 64rem) 25vw, 50vw" className="size-full" />
                      </Shape>
                    </span>
                  </>
                ) : (
                  <Photo
                    id={tile.id}
                    lang={lang}
                    position={focus[tile.id] ?? '50% 40%'}
                    priority={i < 2}
                    sizes={tile.size === 'one' ? '(min-width: 64rem) 25vw, 50vw' : '(min-width: 64rem) 50vw, 100vw'}
                    className="absolute inset-0 size-full transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.05]"
                  />
                )}
              </button>
            </li>
          )
        })}
      </ul>
      {shown.length < matching.length ? (
        <p className="mt-10 text-center">
          <button type="button" onClick={() => setAll(true)} className="btn btn-brown">
            {t(`Show all ${matching.length} photos`, `Voir les ${matching.length} photos`)}
          </button>
        </p>
      ) : null}

      <dialog
        ref={dialog}
        aria-label={t('Photo', 'Photo')}
        onClose={() => setAt(null)}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
        onTouchStart={(e) => {
          touch.current = e.touches[0].clientX
        }}
        onTouchEnd={(e) => {
          const moved = e.changedTouches[0].clientX - touch.current
          if (Math.abs(moved) > 60) step(moved < 0 ? 1 : -1)
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none overscroll-contain bg-brown p-0 text-white backdrop:bg-brown"
      >
        {current && info ? (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-8 sm:py-5">
              <p className="font-display text-lg font-bold tabular-nums">
                {at! + 1} / {matching.length}
              </p>
              <button type="button" onClick={() => dialog.current?.close()} aria-label={t('Close', 'Fermer')} className="grid size-12 place-items-center rounded-full bg-white text-ink hover:bg-mint">
                <X className="size-6" strokeWidth={2.5} aria-hidden="true" />
              </button>
            </div>
            <div className="relative min-h-0 flex-1 px-2 sm:px-24">
              <img
                key={current}
                src={photoSrc(current, 2000)}
                alt={t(info.alt)}
                width={info.width}
                height={info.height}
                className="size-full object-contain"
              />
            </div>
            <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-8 sm:py-6">
              <button type="button" onClick={() => step(-1)} aria-label={t('Previous photo', 'Photo précédente')} className="grid size-14 shrink-0 place-items-center rounded-full bg-leaf text-white hover:bg-white hover:text-ink">
                <ChevronLeft className="size-8" strokeWidth={2.5} aria-hidden="true" />
              </button>
              <p aria-live="polite" className="max-w-[48ch] text-center text-base leading-snug sm:text-lg">
                {t(info.alt)}
              </p>
              <button type="button" onClick={() => step(1)} aria-label={t('Next photo', 'Photo suivante')} className="grid size-14 shrink-0 place-items-center rounded-full bg-leaf text-white hover:bg-white hover:text-ink">
                <ChevronRight className="size-8" strokeWidth={2.5} aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : null}
      </dialog>
    </div>
  )
}
