import Link from 'next/link'
import { cities, mapSize, regionShapes } from '@/lib/content/cameroon'
import { localHref, translator, type Lang } from '@/lib/i18n'

export type ClusterId = 'northwest' | 'centre'

const clusters: Record<ClusterId, { fill: string; text: string }> = {
  northwest: { fill: 'var(--forest)', text: '#fff' },
  centre: { fill: 'var(--brown)', text: '#fff' },
}

const isCluster = (id: string): id is ClusterId => id in clusters

// A few labels sit better slightly off the middle of their region.
const nudge: Record<string, [number, number]> = {
  south: [32, 6],
  southwest: [2, 0],
  littoral: [-4, -14],
  west: [0, 6],
  'far-north': [10, 40],
}

/** The ten regions of Cameroon, with the two active communities in colour. */
export function CameroonMap({
  lang,
  active = null,
  onActive,
  className = '',
}: {
  lang: Lang
  active?: ClusterId | null
  onActive?: (id: ClusterId | null) => void
  className?: string
}) {
  const t = translator(lang)
  const others = regionShapes.filter((r) => !isCluster(r.id))
  const ours = regionShapes.filter((r) => isCluster(r.id))
  return (
    <svg
      viewBox={`-6 -6 ${mapSize.width + 12} ${mapSize.height + 12}`}
      className={className}
      role="group"
      aria-label={t('Map of Cameroon. The Northwest and the Centre have active communities.', 'Carte du Cameroun. Le Nord-Ouest et le Centre ont une communauté active.')}
    >
      <defs>
        <pattern id="map-cloth" width="34" height="34" patternUnits="userSpaceOnUse">
          <path d="M17 3 31 17 17 31 3 17Z" fill="none" stroke="#fff" strokeOpacity="0.28" strokeWidth="3" strokeDasharray="4 4" />
          <path d="M17 12 22 17 17 22 12 17Z" fill="#fff" fillOpacity="0.28" />
        </pattern>
      </defs>
      {others.map((r) => (
        <path key={r.id} d={r.d} fill="var(--map-land, #cfe9db)" stroke="var(--map-line, #fff)" strokeWidth="4" strokeLinejoin="round" />
      ))}
      {ours.map((r) => {
        const id = r.id as ClusterId
        const look = clusters[id]
        const city = id === 'northwest' ? cities.bamenda : cities.yaounde
        return (
          <Link
            key={r.id}
            href={localHref(lang, `/regions/${id}`)}
            aria-label={`${t(r.name)} ${city.name}`}
            onMouseEnter={onActive ? () => onActive(id) : undefined}
            onMouseLeave={onActive ? () => onActive(null) : undefined}
            className="group outline-none"
          >
            <g className="fill-box transition-transform duration-300 ease-[var(--ease-out)] group-hover:scale-[1.06] group-focus-visible:scale-[1.06]" style={active === id ? { transform: 'scale(1.06)' } : undefined}>
              <path d={r.d} fill={look.fill} stroke="var(--map-line, #fff)" strokeWidth="5" strokeLinejoin="round" className="group-focus-visible:stroke-brown" />
              <path d={r.d} fill="url(#map-cloth)" />
              {id === 'centre' ? (
                <text x={r.label[0]} y={r.label[1] - 18} textAnchor="middle" fontFamily="var(--font-heading)" fontWeight="800" fontSize="42" fill="var(--ink)">
                  {t(r.name)}
                </text>
              ) : null}
              <g transform={`translate(${city.at[0]} ${city.at[1]})`}>
                <circle r="26" fill={look.text} className="fill-box" style={{ animation: 'ping-out 2.6s ease-out infinite' }} />
                <circle r="8.5" fill={look.text} stroke={look.fill} strokeWidth="3" />
                {id === 'centre' ? (
                  <text x="16" y="-12" fontFamily="var(--font-body)" fontWeight="700" fontSize="22" fill="var(--ink)">
                    {` ${city.name}`}
                  </text>
                ) : null}
              </g>
            </g>
            {/* The Northwest is too small for its name, so a line leads to it. */}
            {id === 'northwest' ? (
              <g>
                <path d={`M${city.at[0]} ${city.at[1] - 16}V470`} stroke="var(--map-callout, var(--ink))" strokeWidth="3.5" strokeLinecap="round" />
                <text x="0" y="412" fontFamily="var(--font-heading)" fontWeight="800" fontSize="50" fill="var(--map-callout, var(--ink))">
                  {t(r.name)}
                </text>
                <text x="2" y="446" fontFamily="var(--font-body)" fontWeight="700" fontSize="22" fill="var(--map-callout, var(--ink))">
                  {` ${city.name}`}
                </text>
              </g>
            ) : null}
          </Link>
        )
      })}
      {others.map((r) => {
        const [dx, dy] = nudge[r.id] ?? [0, 0]
        return (
          <text key={r.id} x={r.label[0] + dx} y={r.label[1] + dy} textAnchor="middle" fontFamily="var(--font-body)" fontWeight="600" fontSize="22" fill="var(--ink)" stroke="var(--map-land, #cfe9db)" strokeWidth="7" strokeLinejoin="round" paintOrder="stroke" className="pointer-events-none">
            {t(r.name)}
          </text>
        )
      })}
    </svg>
  )
}
