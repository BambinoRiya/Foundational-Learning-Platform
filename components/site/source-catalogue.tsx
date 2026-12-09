'use client'

import { useMemo, useState } from 'react'
import { Clock, ExternalLink, LockOpen, Mail, Search, UserRoundPlus, type LucideIcon } from 'lucide-react'
import { accessNames, sourceGroups, sources, type Access, type SourceGroup } from '@/lib/content/sources'
import { translator, type Lang } from '@/lib/i18n'
import { dataEmail } from '@/lib/site'

const groupLook: Record<SourceGroup, { on: string; mark: string }> = {
  government: { on: 'bg-forest text-white', mark: 'bg-leaf' },
  households: { on: 'bg-sand text-ink', mark: 'bg-clay' },
  learning: { on: 'bg-brown text-white', mark: 'bg-brown' },
  international: { on: 'bg-mint text-ink', mark: 'bg-mint' },
  community: { on: 'bg-pine text-white', mark: 'bg-pine' },
}

/** Everyday words people may type that the official names do not use. */
const alsoFoundBy: Record<SourceGroup, string> = {
  government: 'pupils students children schools ministry statistics élèves enfants écoles ministère statistiques',
  households: 'families parents children homes familles parents enfants foyers',
  learning: 'pupils students children results scores tests exams reading maths élèves enfants résultats notes examens lecture',
  international: 'world countries comparison indicators monde pays comparaison indicateurs',
  community: 'research studies reports Northwest Centre recherche études rapports Nord-Ouest',
}

const accessIcon: Record<Access, LucideIcon> = { open: LockOpen, register: UserRoundPlus, soon: Clock, request: Mail }

const plain = (s: string) =>
  s
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()

/** Who holds which data, with a search box and five groups drawn to scale. */
export function SourceCatalogue({ lang }: { lang: Lang }) {
  const t = translator(lang)
  const [group, setGroup] = useState<SourceGroup | null>(null)
  const [query, setQuery] = useState('')
  const [all, setAll] = useState(false)

  const shown = useMemo(() => {
    const words = plain(query).split(/\s+/).filter(Boolean)
    return sources.filter((s) => {
      if (group && s.group !== group) return false
      const text = plain([s.name.en, s.name.fr, s.holds.en, s.holds.fr, ...(typeof s.producer === 'string' ? [s.producer] : [s.producer.en, s.producer.fr]), alsoFoundBy[s.group]].join(' '))
      return words.every((w) => text.includes(w))
    })
  }, [group, query])

  // The whole list is long, so it opens on request. A search or a type always shows every match.
  const listed = all || group || query ? shown : shown.slice(0, 8)

  const count = (id: SourceGroup) => sources.filter((s) => s.group === id).length
  const most = Math.max(...sourceGroups.map((g) => count(g.id)))

  return (
    <div>
      <div role="group" aria-label={t('Filter by type', 'Filtrer par type')} className="grid items-end gap-2 sm:gap-3 lg:grid-cols-5">
        {sourceGroups.map((g) => {
          const n = count(g.id)
          const off = group !== null && group !== g.id
          return (
            <button
              key={g.id}
              type="button"
              aria-pressed={group === g.id}
              onClick={() => setGroup(group === g.id ? null : g.id)}
              className={`grain group flex items-center gap-5 rounded-[1.5rem] px-5 py-4 text-left transition-opacity duration-200 active:scale-[0.99] lg:h-[var(--tall)] lg:flex-col lg:items-start lg:justify-between lg:rounded-b-none lg:rounded-t-[2rem] lg:p-7 ${groupLook[g.id].on} ${off ? 'opacity-45 hover:opacity-80' : ''}`}
              style={{ '--tall': `${(n / most) * 23}rem` } as React.CSSProperties}
            >
              <span className="w-16 shrink-0 font-display text-[3.25rem] font-extrabold leading-none tracking-tight lg:w-auto lg:text-[clamp(4rem,6.4vw,7rem)] lg:leading-[0.8]">{n}</span>
              <span>
                <span className="block font-display text-[clamp(1.25rem,1.65vw,1.65rem)] font-bold leading-[1.1]">{t(g.name)}</span>
                <span className="mt-1 block text-base leading-snug lg:mt-2">{t(g.note)}</span>
              </span>
            </button>
          )
        })}
      </div>

      <div className="rounded-[1.75rem] bg-white p-4 max-lg:mt-4 sm:p-8 lg:rounded-t-none lg:p-12">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
          <label className="relative min-w-0 grow basis-72">
            <span className="sr-only">{t('Search the sources', 'Chercher une source')}</span>
            <Search className="pointer-events-none absolute left-5 top-1/2 size-6 -translate-y-1/2 text-forest" strokeWidth={2.4} aria-hidden="true" />
            <input
              type="search"
              name="source"
              autoComplete="off"
              spellCheck={false}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('Search, for example teachers…', 'Par exemple : enseignants')}
              className="field !rounded-full !py-4 !pl-14 text-lg"
            />
          </label>
          <p role="status" className="font-display text-lg font-bold">
            {shown.length === 1 ? t('1 source', '1 source') : t(`${shown.length} sources`, `${shown.length} sources`)}
          </p>
          {group ? (
            <button type="button" onClick={() => setGroup(null)} className="link font-display">
              {t('Show all types', 'Voir tous les types')}
            </button>
          ) : null}
        </div>

        {shown.length ? (
          <ul className="mt-6 lg:mt-8">
            {listed.map((s) => {
              const Icon = accessIcon[s.access]
              return (
                <li key={s.name.en} className="grid gap-x-10 gap-y-3 border-t-2 border-ash px-1 py-6 first:border-t-0 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,0.8fr)_minmax(0,1fr)] lg:items-center">
                  <div className="flex gap-4">
                    <span className={`mt-2 size-4 shrink-0 rotate-45 rounded-[3px] ${groupLook[s.group].mark}`} aria-hidden="true" />
                    <div>
                      <h3 className="font-display text-[clamp(1.25rem,1.5vw,1.5rem)] font-bold leading-tight">{t(s.name)}</h3>
                      <p className="mt-1 max-w-[52ch]">{t(s.holds)}</p>
                    </div>
                  </div>
                  <p className="pl-8 text-mute lg:pl-0">{t(s.producer)}</p>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pl-8 lg:justify-end lg:pl-0">
                    <span className="inline-flex items-center gap-2 font-display font-semibold">
                      <Icon className="size-5" strokeWidth={2.2} aria-hidden="true" />
                      {t(accessNames[s.access])}
                    </span>
                    {s.links.map((l) => (
                      <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className="link inline-flex min-h-11 items-center gap-1.5">
                        {t(l.label)}
                        <ExternalLink className="size-4" aria-hidden="true" />
                        <span className="sr-only">
                          {t(s.name)}, {t('opens in a new tab', 's’ouvre dans un nouvel onglet')}
                        </span>
                      </a>
                    ))}
                    {s.access === 'request' ? (
                      <a href={`mailto:${dataEmail}?subject=${encodeURIComponent(t(`Data request: ${s.name.en}`, `Demande de données : ${s.name.fr}`))}`} className="link inline-flex min-h-11 items-center">
                        {t('Ask for it', 'Demander')}
                        <span className="sr-only">: {t(s.name)}</span>
                      </a>
                    ) : null}
                  </div>
                </li>
              )
            })}
          </ul>
        ) : (
          <div className="py-16 text-center">
            <p className="display-3">{t('Nothing matches that search', 'Aucune source ne correspond')}</p>
            <button
              type="button"
              onClick={() => {
                setQuery('')
                setGroup(null)
              }}
              className="btn btn-brown mt-6"
            >
              {t('Show all sources', 'Voir toutes les sources')}
            </button>
          </div>
        )}
        {listed.length < shown.length ? (
          <p className="border-t-2 border-ash pt-8 text-center">
            <button type="button" onClick={() => setAll(true)} className="btn btn-brown">
              {t(`Show all ${shown.length} sources`, `Voir les ${shown.length} sources`)}
            </button>
          </p>
        ) : null}
      </div>
    </div>
  )
}
