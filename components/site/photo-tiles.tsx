import type { CSSProperties } from 'react'

/**
 * A wall of small photos, sewn together with patches of ndop cloth. All 28 photos sit in one
 * picture, seven across and four down (public/photos/mosaic-*.webp), so the wall costs one download.
 */
const cloth = { green: 'bg-forest text-leaf', sand: 'bg-sand text-clay', brown: 'bg-brown text-clay' } as const
type Tile = number | keyof typeof cloth

// Long enough to fill the landing at every width: three tiles across on phones, six on large screens.
const tiles: Tile[] = [
  5, 10, 'green', 0, 13, 24,
  7, 'sand', 2, 15, 8, 3,
  20, 1, 14, 'green', 11, 6,
  17, 18, 26, 9, 'brown', 4,
  'green', 25, 23, 12, 22, 19,
  16, 21, 'sand', 27, 5, 'green',
]

// Repeatable scatter: the server and the browser must draw the same thing.
const scatter = (i: number, seed: number) => {
  const n = Math.sin((i + 1) * 12.9898 + seed * 78.233) * 43758.5453
  return n - Math.floor(n)
}

export function PhotoTiles() {
  return (
    <div className="tiles absolute left-1/2 top-1/2 grid w-full -translate-x-1/2 -translate-y-1/2 grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6" aria-hidden="true">
      <link rel="preload" as="image" href="/photos/mosaic-1680.webp" media="(max-width: 63.99rem)" />
      <link rel="preload" as="image" href="/photos/mosaic-2800.webp" media="(min-width: 64rem)" />
      {tiles.map((tile, i) => (
        <div
          key={i}
          className="tile relative aspect-[4/3] overflow-hidden"
          style={
            {
              '--dx': `${Math.round((scatter(i, 1) - 0.5) * 420)}px`,
              '--dy': `${Math.round((scatter(i, 2) - 0.5) * 420)}px`,
              '--turn': `${Math.round((scatter(i, 3) - 0.5) * 110)}deg`,
              '--wait': `${Math.round(scatter(i, 4) * 900)}ms`,
              '--glow': `${(2.8 + ((i * 11) % 36) * 0.9).toFixed(1)}s`,
            } as CSSProperties
          }
        >
          {typeof tile === 'number' ? (
            <span className="tile-photo absolute -inset-px" style={{ backgroundPosition: `${((tile % 7) / 6) * 100}% ${(Math.floor(tile / 7) / 3) * 100}%` }} />
          ) : (
            <span className={`absolute inset-0 ${cloth[tile].split(' ')[0]}`}>
              <span className={`ndop-field absolute inset-0 [--tile:13rem] ${cloth[tile].split(' ')[1]}`} style={{ maskPosition: `${i * 47}px ${i * 31}px` }} />
            </span>
          )}
          <span className="tile-wash absolute -inset-px bg-soil" />
        </div>
      ))}
    </div>
  )
}
