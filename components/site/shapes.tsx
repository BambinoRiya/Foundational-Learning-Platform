import type { CSSProperties, ReactNode } from 'react'
import { countryOutline, regionShapes } from '@/lib/content/cameroon'

/**
 * Photos are cut into shapes that say what they are about: bubbles for the
 * evidence map, bars for data, a speech bubble for joining, pages for the
 * library, and the real outlines of Cameroon, the Northwest and the Centre.
 */
export type ShapeName =
  | 'step'
  | 'bubbles'
  | 'bars'
  | 'speech'
  | 'pages'
  | 'country'
  | 'northwest'
  | 'centre'
  | 'petal'
  | 'arch'

/** Width divided by height. Keeping to these stops the shapes from stretching. */
export const shapeRatio: Record<ShapeName, number> = {
  step: 1,
  bubbles: 1,
  bars: 1,
  speech: 1.12,
  pages: 1,
  country: 0.668,
  northwest: regionRatio('northwest'),
  centre: regionRatio('centre'),
  petal: 1,
  arch: 0.8,
}

function regionBox(id: string) {
  const d = regionShapes.find((r) => r.id === id)!.d
  const n = d.match(/[\d.]+/g)!.map(Number)
  const xs = n.filter((_, i) => i % 2 === 0)
  const ys = n.filter((_, i) => i % 2 === 1)
  const x = Math.min(...xs)
  const y = Math.min(...ys)
  return { d, x, y, w: Math.max(...xs) - x, h: Math.max(...ys) - y }
}

function regionRatio(id: string) {
  const { w, h } = regionBox(id)
  return w / h
}

function stepPath(steps = 4, size = 0.062) {
  const corner: [number, number][] = []
  for (let i = 0; i < steps; i++) {
    corner.push([i * size, (steps - i) * size], [(i + 1) * size, (steps - i) * size])
  }
  corner.push([steps * size, 0])
  const top = corner
  const flipX = corner.map(([x, y]) => [1 - x, y] as [number, number]).reverse()
  const flipXY = corner.map(([x, y]) => [1 - x, 1 - y] as [number, number])
  const flipY = corner.map(([x, y]) => [x, 1 - y] as [number, number]).reverse()
  return `M${[...top, ...flipX, ...flipXY, ...flipY].map(([x, y]) => `${x.toFixed(3)} ${y.toFixed(3)}`).join('L')}Z`
}

function petalPath(petals = 8, outer = 0.5, depth = 0.075) {
  const points: string[] = []
  const n = 160
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2
    const r = outer - depth + depth * Math.abs(Math.cos((petals * a) / 2)) ** 0.8
    points.push(`${(0.5 + r * Math.cos(a)).toFixed(4)} ${(0.5 + r * Math.sin(a)).toFixed(4)}`)
  }
  return `M${points.join('L')}Z`
}

/** Rendered once per page; every clipped photo points here. */
export function ShapeDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" className="absolute">
      <defs>
        <clipPath id="shape-step" clipPathUnits="objectBoundingBox">
          <path d={stepPath()} />
        </clipPath>
        <clipPath id="shape-bubbles" clipPathUnits="objectBoundingBox">
          <circle cx="0.355" cy="0.375" r="0.345" />
          <circle cx="0.82" cy="0.3" r="0.15" />
          <circle cx="0.745" cy="0.69" r="0.245" />
          <circle cx="0.29" cy="0.86" r="0.125" />
          <circle cx="0.935" cy="0.1" r="0.055" />
          <circle cx="0.48" cy="0.93" r="0.045" />
          <circle cx="0.08" cy="0.79" r="0.06" />
        </clipPath>
        <clipPath id="shape-bars" clipPathUnits="objectBoundingBox">
          {[0.5, 0.33, 0.42, 0.16, 0].map((top, i) => (
            <rect key={i} x={i * 0.203} y={top} width={0.188} height={1 - top + 0.1} rx="0.045" />
          ))}
        </clipPath>
        <clipPath id="shape-speech" clipPathUnits="objectBoundingBox">
          <path d="M.2 0H.8C.92 0 1 .09 1 .2V.6C1 .72 .92 .8 .8 .8H.5L.24 1C.2 1.02 .17 1 .18 .95L.21 .8H.2C.08 .8 0 .72 0 .6V.2C0 .09 .08 0 .2 0Z" />
        </clipPath>
        <clipPath id="shape-pages" clipPathUnits="objectBoundingBox">
          <rect x="0.04" y="0.14" width="0.42" height="0.7" rx="0.03" transform="rotate(-9 .25 .5)" />
          <rect x="0.55" y="0.14" width="0.42" height="0.7" rx="0.03" transform="rotate(8 .76 .5)" />
          <rect x="0.27" y="0.03" width="0.47" height="0.94" rx="0.03" />
        </clipPath>
        <clipPath id="shape-country" clipPathUnits="objectBoundingBox">
          <path d={countryOutline} />
        </clipPath>
        {['northwest', 'centre'].map((id) => {
          const { d, x, y, w, h } = regionBox(id)
          return (
            <clipPath key={id} id={`shape-${id}`} clipPathUnits="objectBoundingBox">
              <path d={d} transform={`scale(${1 / w} ${1 / h}) translate(${-x} ${-y})`} />
            </clipPath>
          )
        })}
        <clipPath id="shape-petal" clipPathUnits="objectBoundingBox">
          <path d={petalPath()} />
        </clipPath>
        <clipPath id="shape-arch" clipPathUnits="objectBoundingBox">
          <path d="M0 1V.4C0 .18 .22 0 .5 0S1 .18 1 .4V1Z" />
        </clipPath>
      </defs>
    </svg>
  )
}

export function Shape({
  name,
  className = '',
  style,
  children,
}: {
  name: ShapeName
  className?: string
  style?: CSSProperties
  children?: ReactNode
}) {
  return (
    <div
      className={className}
      style={{ clipPath: `url(#shape-${name})`, aspectRatio: String(shapeRatio[name]), ...style }}
    >
      {children}
    </div>
  )
}
