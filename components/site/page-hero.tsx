import type { CSSProperties, ReactNode } from 'react'
import type { PhotoId } from '@/lib/content/photos'
import type { Lang } from '@/lib/i18n'
import { Photo } from './photo'
import { PhotoTiles } from './photo-tiles'

/** Deep colours only: the words on every page top are white. */
export type HeroTone = 'forest' | 'pine' | 'brown' | 'soil'

/**
 * The top of every page, drawn like the landing slides.
 * "side": one large photo that melts into the page colour, with the words on the left.
 * "center": the words in the middle, over a darkened photo, or over the wall of small photos when no photo is given.
 * A strip of ndop cloth closes it, as it opens the footer.
 */
export function PageHero({
  lang,
  tone,
  photo,
  position,
  layout = 'side',
  eyebrow,
  title,
  lead,
  children,
}: {
  lang: Lang
  tone: HeroTone
  photo?: PhotoId
  position?: string
  layout?: 'side' | 'center'
  eyebrow?: string
  title: string
  lead: string
  children?: ReactNode
}) {
  const center = layout === 'center'
  return (
    <section className="relative isolate overflow-hidden text-white" style={{ '--tone': `var(--${tone})` } as CSSProperties}>
      <div className="absolute inset-0 -z-10 bg-[var(--tone)]">
        {center ? (
          <>
            {photo ? (
              <Photo id={photo} lang={lang} position={position} priority sizes="100vw" className="page-drift size-full" />
            ) : (
              <PhotoTiles />
            )}
            <div className="hero-dusk absolute inset-0" />
          </>
        ) : (
          <>
            {photo ? (
              <div className="absolute inset-x-0 top-0 h-[16rem] overflow-hidden sm:h-[24rem] lg:inset-y-0 lg:left-[34%] lg:h-full">
                <Photo id={photo} lang={lang} position={position} priority sizes="(min-width: 64rem) 66vw, 100vw" className="page-drift size-full" />
                <div className="hero-fade absolute inset-0" />
              </div>
            ) : null}
            <div className="grain page-grain absolute inset-0" />
          </>
        )}
      </div>

      <div
        className={`wrap page-words flex flex-col ${
          center
            ? 'min-h-[30rem] items-center justify-center py-16 text-center sm:min-h-[34rem] lg:min-h-[min(40rem,calc(100svh-7rem))]'
            : 'pb-12 pt-[13.5rem] sm:pt-[20rem] lg:min-h-[min(38rem,calc(100svh-7rem))] lg:justify-center lg:py-20'
        }`}
      >
        {eyebrow ? <p className="mb-4 font-display text-lg font-semibold text-white">{eyebrow}</p> : null}
        <h1 className={`display-1 ${center ? 'max-w-[20ch]' : 'max-w-[13ch]'}`}>{title}</h1>
        <p className={`lead mt-5 lg:mt-6 ${center ? 'max-w-[46ch]' : 'max-w-[34ch]'}`}>{lead}</p>
        {children ? <div className={`mt-8 flex flex-wrap gap-3 lg:mt-9 ${center ? 'justify-center' : ''}`}>{children}</div> : null}
      </div>

      <div className="bg-[var(--tone)]" aria-hidden="true">
        <div className="ndop-band text-sand [--band:1.6rem] sm:[--band:2rem]" />
      </div>
    </section>
  )
}
