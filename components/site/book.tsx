import { coverPath, type Publication } from '@/lib/content/publications'

/**
 * A publication's real cover, standing up as a book with its page edges showing.
 * Put it inside a `group` and it turns to face you on hover. Its width comes from the parent.
 */
export function Book({ item }: { item: Publication }) {
  return (
    <span className="book block w-full" style={{ '--thick': `${Math.round(13 + item.pages * 0.3)}px` } as React.CSSProperties} aria-hidden="true">
      <span className="book-body relative block w-full" style={{ aspectRatio: `720 / ${item.coverHeight}` }}>
        <span className="book-back absolute inset-0" />
        <span className="book-pages absolute" />
        <span className="book-front absolute inset-0 overflow-hidden">
          <img src={coverPath(item)} alt="" width={720} height={item.coverHeight} loading="lazy" decoding="async" className="size-full object-cover" />
        </span>
      </span>
      <span className="book-shadow block" />
    </span>
  )
}
