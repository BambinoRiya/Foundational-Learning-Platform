'use client'

import { useId, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { Accessibility, ChevronDown, Coins, GraduationCap, HeartHandshake, Home, Landmark, LifeBuoy, ListChecks, Scale, Share2, SmilePlus, TrendingDown, type LucideIcon, Laptop } from 'lucide-react'

const icons = {
  stay: Home,
  share: Share2,
  knowhow: ListChecks,
  disability: Accessibility,
  results: TrendingDown,
  parents: HeartHandshake,
  factors: Scale,
  support: LifeBuoy,
  governance: Landmark,
  teaching: GraduationCap,
  inclusion: SmilePlus,
  community: HeartHandshake,
  finance: Coins,
  technology: Laptop,
} satisfies Record<string, LucideIcon>

export type ExplorerIcon = keyof typeof icons

/**
 * Short topics on one side, the full research question on the other.
 * On phones each question opens under its topic.
 */
export function QuestionExplorer({ items, panel = 'bg-forest text-white', cloth = 'text-mint/25' }: { items: { icon: ExplorerIcon; label: string; questions: string[] }[]; panel?: string; cloth?: string }) {
  const [open, setOpen] = useState(0)
  const id = useId()
  const buttons = useRef<(HTMLButtonElement | null)[]>([])

  const choose = (i: number) => {
    flushSync(() => setOpen(i))
    // On phones the panel above may just have closed, which moves this topic up.
    buttons.current[i]?.scrollIntoView({ block: 'nearest' })
  }

  return (
    <ul className="relative space-y-2 lg:min-h-[38rem] lg:space-y-1 lg:pr-[58%]">
      {items.map((item, i) => {
        const Icon = icons[item.icon]
        const active = open === i
        return (
          <li key={item.label}>
            <button
              ref={(el) => {
                buttons.current[i] = el
              }}
              type="button"
              onClick={() => choose(i)}
              aria-expanded={active}
              aria-controls={`${id}-${i}`}
              className={`flex w-full scroll-mt-28 items-center gap-4 rounded-[1.5rem] px-4 py-3 text-left font-display text-[clamp(1.35rem,2vw,2.1rem)] font-extrabold leading-[1.1] tracking-tight transition-colors duration-200 sm:gap-5 lg:rounded-full lg:px-6 lg:py-3.5 ${
                active ? 'bg-brown text-white' : 'bg-white/60 hover:bg-white lg:bg-transparent lg:hover:bg-white'
              }`}
            >
              <Icon className={`size-8 shrink-0 ${active ? 'text-sand' : 'text-forest'}`} strokeWidth={2.2} aria-hidden="true" />
              <span className="min-w-0 flex-1">{item.label}</span>
              <ChevronDown className={`size-6 shrink-0 transition-transform duration-300 lg:-rotate-90 ${active ? 'rotate-180' : ''}`} strokeWidth={2.5} aria-hidden="true" />
            </button>
            <div
              id={`${id}-${i}`}
              hidden={!active}
              className={`grain relative mt-2 overflow-hidden rounded-[2rem] p-7 sm:p-10 lg:absolute lg:inset-y-0 lg:left-[46%] lg:right-0 lg:mt-0 lg:rounded-[3rem] lg:p-14 ${panel}`}
            >
              <div className={`ndop-field absolute inset-0 ${cloth}`} aria-hidden="true" style={{ maskPosition: 'right top', clipPath: 'circle(min(17rem, 34vw) at 100% 0)' }} />
              <div className="relative flex h-full flex-col justify-between gap-8 lg:gap-12">
                <Icon className="size-20 lg:size-36" strokeWidth={1.5} aria-hidden="true" />
                {item.questions.length === 1 ? (
                  <p className="max-w-[20ch] text-balance font-display text-[clamp(1.6rem,3.1vw,3.2rem)] font-bold leading-[1.08] tracking-tight">{item.questions[0]}</p>
                ) : (
                  <ul className="space-y-5">
                    {item.questions.map((q) => (
                      <li key={q} className="flex gap-4 font-display text-[clamp(1.15rem,1.55vw,1.5rem)] font-semibold leading-snug">
                        <svg viewBox="0 0 20 20" className="mt-[0.35em] size-4 shrink-0" aria-hidden="true">
                          <path d="M10 0 20 10 10 20 0 10Z" fill="currentColor" />
                        </svg>
                        <span className="max-w-[46ch]">{q}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
