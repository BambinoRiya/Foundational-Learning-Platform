'use client'

import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { gapNames, levels, subjects, teacherGapNames, type GapId, type Level, type Subject } from '@/lib/content/pasec'
import { translator, type Lang } from '@/lib/i18n'

/**
 * One rule for every chart: the colour is the subject. A coloured mark is Cameroon;
 * a short ink line is the average of the countries that took part in PASEC.
 * Every value is also in the table view, so tooltips only ever add, never hide.
 */
type ChartProps = { lang: Lang; shown: Subject[] }

export const formats = (lang: Lang) => {
  const number = (n: number) =>
    Math.abs(n).toLocaleString(lang === 'fr' ? 'fr-FR' : 'en-GB', {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    })
  return {
    number,
    signed: (n: number) => `${n < 0 ? '−' : n > 0 ? '+' : ''}${number(n)}`,
  }
}

const move = 'duration-500 ease-[var(--ease-out)]'
const paint = (id: Subject): CSSProperties => ({
  background: subjects[id].color,
})
const gridLine = 'bg-[#ece8e1]'
const axisText = 'text-[0.9rem] leading-none tabular-nums text-mute'
const valueText = 'font-display font-bold tabular-nums text-ink'

/** The subject's mark: a small diamond, like the one in the logo. */
export function Diamond({ id, className = 'size-3' }: { id: Subject; className?: string }) {
  return <span className={`inline-block shrink-0 rotate-45 rounded-[2px] ${className}`} style={paint(id)} aria-hidden="true" />
}

/** The PASEC average: a short ink line with a white ring, so it shows on any fill. */
export function AverageTick({ className = '', style }: { className?: string; style?: CSSProperties }) {
  return <span className={`block w-[3px] rounded-full bg-ink ring-2 ring-white ${className}`} style={style} aria-hidden="true" />
}

/** A small note that appears over its row on hover (and on focus, where the row can take focus). */
function Tip({ children, align = 'center' }: { children: ReactNode; align?: 'start' | 'center' | 'end' }) {
  const place = {
    start: 'left-0',
    center: 'left-1/2 -translate-x-1/2',
    end: 'right-0',
  }[align]
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute bottom-full z-20 mb-1.5 w-max max-w-[min(16rem,100%)] translate-y-1 ${place} rounded-xl bg-ink px-3 py-2 text-[0.95rem] leading-snug text-white opacity-0 shadow-[0_0.75rem_2rem_-0.75rem_rgb(28_24_20/0.55)] transition-[opacity,translate] duration-150 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100`}
    >
      {children}
    </span>
  )
}

/** Cameroon's score in each round. Same 100-point window for both classes, so slopes compare when you switch. */
export function TrendLines({ lang, shown, level }: ChartProps & { level: Level }) {
  const t = translator(lang)
  const { number, signed } = formats(lang)
  const [active, setActive] = useState<number | null>(null)
  const wash = useId().replace(/[^\w-]/g, '')
  const lo = 460
  const hi = 560
  const ticks = [460, 480, 500, 520, 540, 560]
  const n = level.scores.length
  const step = 80 / (n - 1)
  const xs = level.scores.map((_, i) => 10 + i * step)
  const y = (v: number) => ((hi - v) / (hi - lo)) * 100

  return (
    <div className="pl-9">
      <div className="relative h-[15rem] sm:h-[18rem] lg:h-[20rem]">
        {ticks.map((v) => (
          <div key={v} className={`absolute inset-x-0 h-px ${v === 500 ? 'bg-[#b9b0a2]' : gridLine}`} style={{ top: `${y(v)}%` }} aria-hidden="true">
            <span className={`absolute right-full top-0 -translate-y-1/2 pr-2.5 ${axisText} ${v === 500 ? 'font-semibold text-ink' : ''}`}>{v}</span>
          </div>
        ))}

        <span
          className={`absolute inset-y-0 w-px bg-ink/35 transition-opacity duration-150 ${active === null ? 'opacity-0' : 'opacity-100'}`}
          style={{ left: `${xs[active ?? 0]}%` }}
          aria-hidden="true"
        />

        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible" aria-hidden="true">
          <defs>
            {shown.map((id) => (
              <linearGradient key={id} id={`${wash}-${id}`} x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor={subjects[id].color} stopOpacity="0.12" />
                <stop offset="1" stopColor={subjects[id].color} stopOpacity="0" />
              </linearGradient>
            ))}
          </defs>
          {shown.map((id) => {
            const line = level.scores.map((s, i) => `${xs[i]},${y(s.cameroon[id])}`).join(' ')
            return (
              <g key={`${level.id}-${id}`}>
                <polygon points={`${xs[0]},100 ${line} ${xs[n - 1]},100`} fill={`url(#${wash}-${id})`} />
                <polyline points={line} fill="none" stroke={subjects[id].color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
              </g>
            )
          })}
        </svg>

        {level.scores.map((s, i) =>
          shown.map((id) => (
            <span
              key={`${s.year}-${id}`}
              className={`absolute size-3.5 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-[3px] ring-2 ring-white transition-[top,scale] ${move} ${active === i ? 'scale-125' : ''}`}
              style={{
                left: `${xs[i]}%`,
                top: `${y(s.cameroon[id])}%`,
                ...paint(id),
              }}
              aria-hidden="true"
            />
          )),
        )}

        {/* Values at the two ends only; the middle round is in the tooltip and the table. */}
        {[0, n - 1].map((i) =>
          shown.map((id) => {
            const values = level.scores[i].cameroon
            const v = values[id]
            const other = shown.find((o) => o !== id)
            const above = !other || v > values[other] || (v === values[other] && id === 'reading')
            return (
              <span
                key={`label-${i}-${id}`}
                className={`absolute -translate-x-1/2 rounded-md bg-white/90 px-1 text-base leading-tight transition-[top,opacity] sm:text-lg ${move} ${valueText} ${
                  above ? '-translate-y-[calc(100%_+_0.55rem)]' : 'translate-y-[0.55rem]'
                } ${active === i ? 'opacity-0' : ''}`}
                style={{ left: `${xs[i]}%`, top: `${y(v)}%` }}
                aria-hidden="true"
              >
                {number(v)}
              </span>
            )
          }),
        )}

        {level.scores.map((s, i) => {
          const left = Math.max(0, xs[i] - step / 2)
          const right = Math.min(100, xs[i] + step / 2)
          return (
            <div
              key={s.year}
              role="img"
              tabIndex={0}
              aria-label={`${s.year}: ${shown.map((id) => `${t(subjects[id].name)} ${number(s.cameroon[id])}`).join(', ')}`}
              className="absolute inset-y-0 z-10 rounded-lg outline-offset-[-3px]"
              style={{ left: `${left}%`, width: `${right - left}%` }}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
            />
          )
        })}

        {active !== null ? (
          <div
            className={`pointer-events-none absolute -top-1 z-20 w-max rounded-xl bg-ink px-3.5 py-2.5 text-white shadow-[0_0.75rem_2rem_-0.75rem_rgb(28_24_20/0.55)] ${
              active === 0 ? 'ml-3' : active === n - 1 ? '-ml-3 -translate-x-full' : 'ml-3'
            }`}
            style={{ left: `${xs[active]}%` }}
            aria-hidden="true"
          >
            <p className="font-display text-lg font-bold leading-tight">{level.scores[active].year}</p>
            <ul className="mt-1.5 space-y-1 text-[0.95rem]">
              {shown.map((id) => {
                const v = level.scores[active].cameroon[id]
                const before = active ? level.scores[active - 1].cameroon[id] : null
                return (
                  <li key={id} className="flex items-center gap-2">
                    <Diamond id={id} className="size-2.5 ring-1 ring-white/70" />
                    <span>{t(subjects[id].name)}</span>
                    <span className="ml-auto pl-4 font-semibold tabular-nums">{number(v)}</span>
                    {before !== null ? <span className="w-12 text-right tabular-nums text-white/80">{signed(v - before)}</span> : null}
                  </li>
                )
              })}
            </ul>
          </div>
        ) : null}
      </div>

      <div className="relative mt-3 h-6 font-display font-semibold" aria-hidden="true">
        {level.scores.map((s, i) => (
          <span key={s.year} className="absolute top-0 -translate-x-1/2" style={{ left: `${xs[i]}%` }}>
            {s.year}
          </span>
        ))}
      </div>
    </div>
  )
}

/** Where a level with one round sits on the PASEC scale, next to the average. */
export function ScoreScale({ lang, shown, level }: ChartProps & { level: Level }) {
  const t = translator(lang)
  const { number } = formats(lang)
  const lo = 440
  const hi = 560
  const ticks = [440, 470, 500, 530, 560]
  const x = (v: number) => ((v - lo) / (hi - lo)) * 100
  const now = level.scores[level.scores.length - 1].cameroon
  return (
    <div className="grid grid-cols-[minmax(0,6.5rem)_minmax(0,1fr)] gap-x-4 sm:grid-cols-[7.5rem_minmax(0,1fr)]">
      {shown.map((id) => (
        <div
          key={id}
          role="img"
          aria-label={t(
            `${subjects[id].name.en}: Cameroon ${number(now[id])}, PASEC average ${number(level.mean[id])}`,
            `${subjects[id].name.fr} : Cameroun ${number(now[id])}, moyenne PASEC ${number(level.mean[id])}`,
          )}
          className="col-span-2 grid grid-cols-subgrid items-center"
        >
          <span className="flex items-center gap-2.5 font-display text-lg font-semibold" aria-hidden="true">
            <Diamond id={id} />
            {t(subjects[id].name)}
          </span>
          <div className="relative h-24" aria-hidden="true">
            <span className={`absolute inset-x-0 top-[64%] h-px ${gridLine}`} />
            <span className="absolute top-[64%] h-9 w-px -translate-y-1/2 bg-[#b9b0a2]" style={{ left: `${x(500)}%` }} />
            <AverageTick className={`absolute top-[64%] h-7 -translate-x-1/2 -translate-y-1/2 transition-[left] ${move}`} style={{ left: `${x(level.mean[id])}%` }} />
            <span
              className={`absolute top-[64%] size-4 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-[3px] ring-2 ring-white transition-[left] ${move}`}
              style={{ left: `${x(now[id])}%`, ...paint(id) }}
            />
            <span className={`absolute top-[64%] -translate-x-1/2 -translate-y-[calc(100%_+_0.8rem)] text-lg sm:text-xl ${valueText}`} style={{ left: `${x(now[id])}%` }}>
              {number(now[id])}
            </span>
          </div>
        </div>
      ))}
      <div className="relative col-start-2 mt-1 h-5" aria-hidden="true">
        {ticks.map((v) => (
          <span key={v} className={`absolute top-0 -translate-x-1/2 ${axisText} ${v === 500 ? 'font-semibold text-ink' : ''}`} style={{ left: `${x(v)}%` }}>
            {v}
          </span>
        ))}
      </div>
    </div>
  )
}

/** Every level at once, as points above or below the PASEC average; the chosen level is picked out. */
export function Against({ lang, shown, level }: ChartProps & { level: Level }) {
  const t = translator(lang)
  const { number, signed } = formats(lang)
  const widest = 42
  const reach = (v: number) => `calc((50% - 3.6rem) * ${Math.abs(v) / widest})`
  return (
    <div>
      <div className="mb-2 grid grid-cols-[1fr_auto_1fr] items-end gap-2 text-[0.95rem] font-medium text-mute" aria-hidden="true">
        <span className="flex items-center gap-1">
          <ArrowLeft className="size-4" strokeWidth={2.5} />
          {t('Below', 'En dessous')}
        </span>
        <span className="text-center font-semibold text-ink">{t('PASEC average', 'Moyenne PASEC')}</span>
        <span className="flex items-center justify-end gap-1">
          {t('Above', 'Au-dessus')}
          <ArrowRight className="size-4" strokeWidth={2.5} />
        </span>
      </div>
      <div className="relative -mx-3 space-y-1">
        {levels.map((l) => {
          const current = l.id === level.id
          const now = l.scores[l.scores.length - 1].cameroon
          return (
            <div key={l.id} className={`relative rounded-2xl px-3 pb-1.5 pt-2.5 transition-colors duration-300 ${current ? 'bg-mist' : ''}`}>
              <p className={`font-display text-[1.05rem] leading-tight ${current ? 'font-bold text-ink' : 'font-medium text-mute'}`}>{t(l.name)}</p>
              {shown.map((id) => {
                const d = now[id] - l.mean[id]
                const below = d < 0
                return (
                  <div
                    key={id}
                    role="img"
                    tabIndex={0}
                    aria-label={t(
                      `${subjects[id].name.en}, ${l.name.en}: ${number(d)} ${below ? 'below' : 'above'} the PASEC average. Cameroon ${number(now[id])}, average ${number(l.mean[id])}.`,
                      `${subjects[id].name.fr}, ${l.name.fr} : ${number(d)} ${below ? 'en dessous de' : 'au-dessus de'} la moyenne PASEC. Cameroun ${number(now[id])}, moyenne ${number(l.mean[id])}.`,
                    )}
                    className="group relative h-8 rounded-md outline-offset-1"
                  >
                    <span
                      className={`absolute top-1/2 h-[1.125rem] -translate-y-1/2 transition-[width] ${move} ${below ? 'right-1/2 rounded-l-[4px]' : 'left-1/2 rounded-r-[4px]'}`}
                      style={{ width: reach(d), ...paint(id) }}
                      aria-hidden="true"
                    />
                    <span
                      className={`absolute top-1/2 -translate-y-1/2 px-2 text-base leading-none sm:text-[1.05rem] ${valueText}`}
                      style={below ? { right: `calc(50% + ${reach(d)})` } : { left: `calc(50% + ${reach(d)})` }}
                      aria-hidden="true"
                    >
                      {signed(d)}
                    </span>
                    <Tip>
                      <span className="flex items-center gap-2 font-semibold">
                        <Diamond id={id} className="size-2.5 ring-1 ring-white/70" />
                        {t(subjects[id].name)}, {t(l.name)}
                      </span>
                      <span className="mt-0.5 block tabular-nums">
                        {t('Cameroon', 'Cameroun')} {number(now[id])} · {t('average', 'moyenne')} {number(l.mean[id])}
                      </span>
                    </Tip>
                  </div>
                )
              })}
            </div>
          )
        })}
        <span className="pointer-events-none absolute inset-y-0 left-1/2 z-[1] w-px -translate-x-1/2 bg-[#8f8676]" aria-hidden="true" />
      </div>
    </div>
  )
}

/** Each bar points to the group that scores higher. One scale for every comparison and level, so sizes compare honestly. */
export function Gaps({ lang, shown, level }: ChartProps & { level: Level }) {
  const t = translator(lang)
  const { number } = formats(lang)
  const ids: GapId[] = ['private', 'urban', 'girls']
  // The zero line sits left of centre: across every level the widest lead to the left is 40 points, to the right 145.
  const zero = 28
  const unit = `min((${zero}% - 3.4rem) / 40, (${100 - zero}% - 3.4rem) / 145)`
  const reach = (v: number) => `calc(${unit} * ${Math.abs(v)})`
  const at = (v: number) => `calc(${zero}% ${v < 0 ? '-' : '+'} ${reach(v)})`
  return (
    <div className="space-y-6">
      {ids.map((gap) => {
        const data = level.gaps[gap]
        if (!data) return null
        const names = gap === 'girls' && level.id === 'teachers' ? teacherGapNames : gapNames[gap]
        const lead = (v: number) => t(v < 0 ? names.behind : names.ahead)
        return (
          <div key={gap}>
            <p className="font-display text-lg font-semibold leading-tight">{t(names.name)}</p>
            <div className="mt-1.5 flex justify-between gap-4 text-[0.95rem] font-medium text-mute" aria-hidden="true">
              <span className="flex items-center gap-1">
                <ArrowLeft className="size-4" strokeWidth={2.5} />
                {t(names.behind)}
              </span>
              <span className="flex items-center gap-1">
                {t(names.ahead)}
                <ArrowRight className="size-4" strokeWidth={2.5} />
              </span>
            </div>
            <div className="relative mt-1">
              {shown.map((id) => {
                const cam = data.cameroon[id]
                const mean = data.mean?.[id]
                const right = cam >= 0
                const sameSide = mean !== undefined && mean >= 0 === right
                const end = sameSide ? Math.max(Math.abs(cam), Math.abs(mean)) : Math.abs(cam)
                const said = t(
                  `${subjects[id].name.en}. Cameroon: ${lead(cam)} ahead by ${number(cam)} points.${mean === undefined ? '' : ` PASEC average: ${lead(mean)} ahead by ${number(mean)}.`}`,
                  `${subjects[id].name.fr}. Cameroun : ${lead(cam)} devant de ${number(cam)} points.${mean === undefined ? '' : ` Moyenne PASEC : ${lead(mean)} devant de ${number(mean)}.`}`,
                )
                return (
                  <div key={id} role="img" aria-label={said} className="group relative h-9">
                    <span
                      className={`absolute top-1/2 h-[1.125rem] min-w-[3px] -translate-y-1/2 transition-[width] ${move} ${right ? 'rounded-r-[4px]' : 'rounded-l-[4px]'}`}
                      style={{
                        width: reach(cam),
                        ...(right ? { left: `${zero}%` } : { right: `${100 - zero}%` }),
                        ...paint(id),
                      }}
                      aria-hidden="true"
                    />
                    {mean !== undefined ? <AverageTick className={`absolute top-1/2 h-7 -translate-x-1/2 -translate-y-1/2 transition-[left] ${move}`} style={{ left: at(mean) }} /> : null}
                    <span
                      className={`absolute top-1/2 -translate-y-1/2 px-2 text-base leading-none sm:text-[1.05rem] ${valueText}`}
                      style={right ? { left: `calc(${zero}% + ${reach(end)})` } : { right: `calc(${100 - zero}% + ${reach(end)})` }}
                      aria-hidden="true"
                    >
                      {number(cam)}
                    </span>
                    <Tip>
                      <span className="flex items-center gap-2 font-semibold">
                        <Diamond id={id} className="size-2.5 ring-1 ring-white/70" />
                        {t(subjects[id].name)}
                      </span>
                      <span className="mt-0.5 block">
                        {t('Cameroon', 'Cameroun')}: {lead(cam)} +{number(cam)}
                      </span>
                      {mean !== undefined ? (
                        <span className="block text-white/80">
                          {t('PASEC average', 'Moyenne PASEC')}: {lead(mean)} +{number(mean)}
                        </span>
                      ) : null}
                    </Tip>
                  </div>
                )
              })}
              <span className="pointer-events-none absolute inset-y-0 z-[1] w-px -translate-x-1/2 bg-[#8f8676]" style={{ left: `${zero}%` }} aria-hidden="true" />
            </div>
          </div>
        )
      })}
    </div>
  )
}

/** Short subject names, so the bead rows keep their room on a phone. */
const beadNames: Record<Subject, { en: string; fr: string }> = { reading: { en: 'Reading', fr: 'Lecture' }, maths: { en: 'Maths', fr: 'Maths' } }

/** The longest string: 7 beads, 70 points. Every string hangs on a thread this long, like an abacus, so they compare at a glance. */
const beadSlots = 7

/**
 * Plays the bead entrance once, when the chart scrolls into view.
 * A chart that is already on screen when the page loads stays still, so nothing flickers.
 */
function useEntrance(ref: RefObject<HTMLElement | null>) {
  const [phase, setPhase] = useState<'still' | 'waiting' | 'play'>('still')
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    const box = el.getBoundingClientRect()
    if (box.top < window.innerHeight && box.bottom > 0) return
    setPhase('waiting')
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setPhase('play')
        watch.disconnect()
      },
      { threshold: 0.25 },
    )
    watch.observe(el)
    return () => watch.disconnect()
  }, [ref])
  return phase
}

/** One bead. A part bead is cut at its share of 10 points, so the string stays exact. */
function Bead({ color, hollow = false, share = 1, phase = 'still', delay = 0 }: { color: string; hollow?: boolean; share?: number; phase?: 'still' | 'waiting' | 'play'; delay?: number }) {
  return (
    <span
      className={`relative block h-[var(--bead)] shrink-0 overflow-hidden ${phase === 'waiting' ? 'opacity-0 print:opacity-100' : phase === 'play' ? 'animate-[bead-in_460ms_var(--ease-out)_both]' : ''}`}
      style={{ width: `calc(var(--bead) * ${share})`, animationDelay: `${delay}ms` }}
      aria-hidden="true"
    >
      <span className={`absolute left-0 top-0 block size-[var(--bead)] rounded-full ${hollow ? 'border-[2.5px] bg-white' : ''}`} style={hollow ? { borderColor: color } : { background: color }}>
        {hollow ? null : <span className="absolute left-[22%] top-[16%] size-[30%] rounded-full bg-white/35" />}
      </span>
    </span>
  )
}

/** A thread with beads pushed to its left end, then the value. */
function Strand({ id, value, hollow = false, phase, start, label }: { id: Subject; value: number; hollow?: boolean; phase: 'still' | 'waiting' | 'play'; start: number; label: string }) {
  const count = Math.ceil(Math.max(value, 0) / 10)
  return (
    <div className="flex min-w-0 items-center py-[3px]" aria-hidden="true">
      <div className="relative flex shrink-0 items-center gap-[var(--gap)]" style={{ width: `calc(var(--bead) * ${beadSlots} + var(--gap) * ${beadSlots - 1})` }}>
        <span className="absolute -left-1 right-0 top-1/2 h-[1.5px] -translate-y-1/2 rounded-full bg-[#cbc4b8]" />
        {Array.from({ length: count }, (_, i) => (
          <Bead key={i} color={subjects[id].color} hollow={hollow} share={Math.min(1, value / 10 - i)} phase={phase} delay={start + i * 55} />
        ))}
      </div>
      <span className={`ml-2.5 whitespace-nowrap text-[0.95rem] leading-none sm:text-base ${hollow ? 'font-display font-medium tabular-nums text-mute' : valueText}`}>{label}</span>
    </div>
  )
}

/** Class 2 and Class 6: extra points for children who went to pre-primary, strung as beads. One bead is 10 points. */
export function PrePrimary({ lang, shown }: ChartProps) {
  const t = translator(lang)
  const { signed } = formats(lang)
  const ref = useRef<HTMLDivElement>(null)
  const phase = useEntrance(ref)
  const groups = levels.filter((l) => l.prePrimary)
  return (
    <div ref={ref} className="[--bead:16px] [--gap:4px] sm:[--bead:18px] sm:[--gap:5px] xl:[--bead:22px] xl:[--gap:6px]">
      <div className="space-y-6">
        {groups.map((l, g) => (
          <div key={l.id}>
            <p className="font-display text-lg font-semibold leading-tight">{t(l.name)}</p>
            <div className="mt-2.5 space-y-3">
              {shown.map((id, s) => {
                const data = l.prePrimary!
                const cam = data.cameroon[id]
                const mean = data.mean?.[id]
                const start = g * 320 + s * 160
                return (
                  <div
                    key={id}
                    role="img"
                    aria-label={t(
                      `${subjects[id].name.en}, ${l.name.en}: ${signed(cam)} points in Cameroon${mean === undefined ? '' : `, ${signed(mean)} on the PASEC average`}.`,
                      `${subjects[id].name.fr}, ${l.name.fr} : ${signed(cam)} points au Cameroun${mean === undefined ? '' : `, ${signed(mean)} pour la moyenne PASEC`}.`,
                    )}
                    className="group relative grid grid-cols-1 gap-y-1.5 sm:grid-cols-[5.5rem_minmax(0,1fr)] sm:items-center sm:gap-x-3 sm:gap-y-0"
                  >
                    <span className="flex items-center gap-2 font-medium sm:row-span-2" aria-hidden="true">
                      <Diamond id={id} className="size-2.5" />
                      {t(beadNames[id])}
                    </span>
                    <Strand id={id} value={cam} phase={phase} start={start} label={signed(cam)} />
                    {mean !== undefined ? <Strand id={id} value={mean} hollow phase={phase} start={start + 90} label={signed(mean)} /> : null}
                    <Tip>
                      <span className="flex items-center gap-2 font-semibold">
                        <Diamond id={id} className="size-2.5 ring-1 ring-white/70" />
                        {t(subjects[id].name)}, {t(l.name)}
                      </span>
                      <span className="mt-0.5 block tabular-nums">
                        {t('Cameroon', 'Cameroun')} {signed(cam)}
                        {mean === undefined ? '' : ` · ${t('average', 'moyenne')} ${signed(mean)}`}
                      </span>
                    </Tip>
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-ash pt-4 text-[0.95rem] text-mute" aria-hidden="true">
        <span className="flex items-center gap-2">
          <Bead color="#5d554b" />
          {t('Cameroon', 'Cameroun')}
        </span>
        <span className="flex items-center gap-2">
          <Bead color="#5d554b" hollow />
          {t('PASEC average', 'Moyenne PASEC')}
        </span>
        <span className="font-medium text-ink">{t('One bead = 10 points', 'Une perle = 10 points')}</span>
      </div>
    </div>
  )
}
