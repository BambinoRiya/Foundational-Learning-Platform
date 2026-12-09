import { ClipboardList, House, Landmark, School, Users } from 'lucide-react'
import type { CSSProperties } from 'react'

/** Four drawings that explain the four workstreams. All are decorative: the text beside them says the same thing. */

const bubbles: [number, number, number, string][] = [
  [0, 0, 24, 'var(--sand)'],
  [1, 0, 13, 'var(--sand)'],
  [3, 0, 9, '#fff'],
  [0, 1, 17, '#fff'],
  [2, 1, 11, 'var(--sand)'],
  [4, 1, 20, 'var(--sand)'],
  [1, 2, 22, '#fff'],
  [4, 2, 8, '#fff'],
  [0, 3, 11, 'var(--sand)'],
  [2, 3, 18, 'var(--sand)'],
]

/** Studies appear as bubbles on a grid while a magnifier looks for the empty squares. */
export function MappingDrawing({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 380 306" className={className} aria-hidden="true" focusable="false">
      {[0, 1, 2, 3].flatMap((y) =>
        [0, 1, 2, 3, 4].map((x) => <rect key={`${x}-${y}`} x={x * 76 + 4} y={y * 76 + 4} width="66" height="66" rx="16" fill="#fff" opacity="0.14" />),
      )}
      {bubbles.map(([x, y, r, fill], i) => (
        <circle
          key={i}
          cx={x * 76 + 37}
          cy={y * 76 + 37}
          r={r}
          fill={fill}
          className="fill-box"
          style={{ animation: `breathe ${4 + (i % 4)}s ease-in-out ${i * -0.7}s infinite` }}
        />
      ))}
      <g style={{ animation: 'look 12s var(--ease-out) infinite' }}>
        <path d="M134 176 168 210" stroke="var(--brown)" strokeWidth="17" strokeLinecap="round" />
        <circle cx="113" cy="151" r="41" fill="var(--mint)" fillOpacity="0.45" stroke="var(--brown)" strokeWidth="11" />
      </g>
    </svg>
  )
}

const arc = (from: number, to: number, r: number, cx: number, cy: number) => {
  const p = (deg: number) => {
    const a = ((deg - 90) * Math.PI) / 180
    return `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`
  }
  return `M${p(from)}A${r} ${r} 0 ${to - from > 180 ? 1 : 0} 1 ${p(to)}`
}

/** A stopwatch whose dial uses the traffic light ratings: strong, partial, weak. */
export function RushDrawing({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 380 340" className={className} aria-hidden="true" focusable="false">
      <rect x="168" y="4" width="44" height="30" rx="9" fill="var(--brown)" />
      <rect x="290" y="52" width="34" height="24" rx="8" fill="var(--brown)" transform="rotate(42 307 64)" />
      <circle cx="190" cy="186" r="146" fill="var(--brown)" />
      <circle cx="190" cy="186" r="122" fill="#fff" />
      <path d={arc(6, 114, 98, 190, 186)} fill="none" stroke="var(--leaf)" strokeWidth="26" strokeLinecap="round" />
      <path d={arc(134, 234, 98, 190, 186)} fill="none" stroke="var(--sand)" strokeWidth="26" strokeLinecap="round" />
      <path d={arc(254, 342, 98, 190, 186)} fill="none" stroke="var(--clay)" strokeWidth="26" strokeLinecap="round" />
      <g style={{ transformOrigin: '190px 186px', animation: 'spin 12s linear infinite' }}>
        <path d="M190 204V120" stroke="var(--brown)" strokeWidth="13" strokeLinecap="round" />
      </g>
      <circle cx="190" cy="186" r="17" fill="var(--leaf)" />
    </svg>
  )
}

const sources = [
  { x: 62, y: 60, Icon: School },
  { x: 318, y: 60, Icon: House },
  { x: 40, y: 232, Icon: ClipboardList },
  { x: 340, y: 232, Icon: Landmark },
  { x: 190, y: 296, Icon: Users },
]

/** Schools, households, surveys, institutions and communities feed one shared place. */
export function DataDrawing({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 380 340" className={className} aria-hidden="true" focusable="false">
      {sources.map(({ x, y }, i) => (
        <g key={i}>
          <path d={`M${x} ${y}L190 150`} stroke="var(--leaf)" strokeWidth="5" strokeLinecap="round" strokeDasharray="1 13" />
          {[0, 1].map((n) => (
            <circle
              key={n}
              cx="190"
              cy="150"
              r="9"
              fill="var(--clay)"
              style={{ '--dx': `${x - 190}px`, '--dy': `${y - 150}px`, animation: `flow 4.4s linear ${-i * 0.9 - n * 2.2}s infinite` } as CSSProperties}
            />
          ))}
        </g>
      ))}
      <path d="M190 78 262 150 190 222 118 150Z" fill="var(--leaf)" />
      <path d="M190 100 240 150 190 200 140 150Z" fill="none" stroke="#fff" strokeWidth="6" strokeDasharray="9 8" strokeLinecap="round" />
      <path d="M190 124 216 150 190 176 164 150Z" fill="var(--sand)" />
      {sources.map(({ x, y, Icon }, i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="39" fill="#fff" />
          <Icon x={x - 19} y={y - 19} width={38} height={38} stroke="var(--brown)" strokeWidth={2.2} />
        </g>
      ))}
    </svg>
  )
}

/** Design, try, learn, improve, and round again. */
export function CycleDrawing({ labels, className = '' }: { labels: [string, string, string, string]; className?: string }) {
  const at: [number, number, 'middle' | 'start' | 'end'][] = [
    [190, 48, 'middle'],
    [322, 170, 'middle'],
    [190, 292, 'middle'],
    [58, 170, 'middle'],
  ]
  return (
    <svg viewBox="-20 0 420 340" className={className} aria-hidden="true" focusable="false">
      <circle cx="190" cy="170" r="122" fill="none" stroke="#fff" strokeOpacity="0.3" strokeWidth="18" />
      <g style={{ transformOrigin: '190px 170px', animation: 'spin 9s linear infinite' }}>
        <path d={arc(-62, 0, 122, 190, 170)} fill="none" stroke="var(--sand)" strokeWidth="18" strokeLinecap="round" />
        <path d="M184 24 226 50 182 74Z" fill="var(--sand)" stroke="var(--sand)" strokeWidth="6" strokeLinejoin="round" />
      </g>
      {at.map(([x, y], i) => (
        <g key={i}>
          <rect x={x - 70} y={y - 27} width="140" height="54" rx="27" fill="#fff" />
          <text x={x} y={y + 8} textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-heading)" fontWeight="700" fontSize="24">
            {labels[i]}
          </text>
        </g>
      ))}
      <path d="M190 130 230 170 190 210 150 170Z" fill="var(--sand)" />
    </svg>
  )
}

/** Records wait on a phone while there is no signal, then travel to the shared data once it returns. */
export function OfflineDrawing({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 560 420" className={className} aria-hidden="true" focusable="false">
      <path id="offline-route" d="M170 210C250 40 330 40 430 190" fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="6" strokeLinecap="round" strokeDasharray="1 16" />
      {[0, 1, 2, 3].map((i) => (
        <path
          key={i}
          d="M0-15 15 0 0 15-15 0Z"
          fill="var(--sand)"
          style={{ offsetPath: "path('M170 210C250 40 330 40 430 190')", offsetRotate: '0deg', animation: `travel 5.2s var(--ease-out) ${i * -1.3}s infinite` } as CSSProperties}
        />
      ))}
      <rect x="60" y="70" width="180" height="320" rx="34" fill="var(--brown)" />
      <rect x="76" y="90" width="148" height="280" rx="20" fill="#fff" />
      <g fill="none" stroke="var(--clay)" strokeWidth="9" strokeLinecap="round">
        <path d="M122 138c16-14 40-14 56 0" />
        <path d="M136 155c8-7 20-7 28 0" />
        <path d="M124 118 178 172" stroke="var(--ink)" />
      </g>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x="94" y={196 + i * 40} width="112" height="28" rx="9" fill={i === 3 ? 'var(--mint)' : 'var(--ash)'} />
          <path d={`M110 ${203 + i * 40}l7 7-7 7-7-7Z`} fill="var(--leaf)" />
          <rect x="126" y={206 + i * 40} width={[62, 48, 66, 40][i]} height="8" rx="4" fill="var(--ink)" opacity="0.55" />
        </g>
      ))}
      <g>
        <path d="M430 180 530 280 430 380 330 280Z" fill="var(--leaf)" stroke="var(--leaf)" strokeWidth="12" strokeLinejoin="round" />
        <path d="M430 214 496 280 430 346 364 280Z" fill="none" stroke="#fff" strokeWidth="7" strokeDasharray="10 10" strokeLinecap="round" />
        <path d="M430 246 464 280 430 314 396 280Z" fill="var(--sand)" className="fill-box" style={{ animation: 'breathe 2.6s ease-in-out infinite' }} />
      </g>
    </svg>
  )
}
