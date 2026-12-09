import type { CSSProperties } from 'react'
import { photos, type PhotoId, type PhotoInfo } from '@/lib/content/photos'
import { translator, type Lang } from '@/lib/i18n'

export const photoSrc = (id: PhotoId, width: 640 | 1200 | 2000) => `/photos/${id}-${width}.webp`

export function Photo({
  id,
  lang,
  sizes,
  className = '',
  position,
  priority = false,
  decorative = false,
}: {
  id: PhotoId
  lang: Lang
  /** How wide the photo is drawn, e.g. "(min-width: 64rem) 50vw, 100vw". */
  sizes: string
  className?: string
  /** CSS object-position, to keep faces in frame when the photo is cropped. */
  position?: string
  priority?: boolean
  decorative?: boolean
}) {
  const photo: PhotoInfo = photos[id]
  const style: CSSProperties = { backgroundColor: photo.color, objectPosition: position }
  return (
    <img
      src={photoSrc(id, 1200)}
      srcSet={`${photoSrc(id, 640)} 640w, ${photoSrc(id, 1200)} 1200w, ${photoSrc(id, 2000)} 2000w`}
      sizes={sizes}
      width={photo.width}
      height={photo.height}
      alt={decorative ? '' : translator(lang)(photo.alt)}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      className={`object-cover ${className}`}
      style={style}
    />
  )
}
