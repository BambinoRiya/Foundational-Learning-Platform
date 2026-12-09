'use client'

import { useId, useState, type ReactNode } from 'react'
import { ArrowDown, ArrowUp, ChartColumn, Table2 } from 'lucide-react'
import { levels, pasecNote, subjects, type GapId, type Level, type Pair, type Subject } from '@/lib/content/pasec'
import { translator, type Lang, type Text } from '@/lib/i18n'
import { Against, AverageTick, Diamond, formats, Gaps, PrePrimary, ScoreScale, TrendLines } from './pasec-charts'

const subjectIds: Subject[] = ['reading', 'maths']
const shortNames: Record<Subject, Text> = { reading: subjects.reading.name, maths: { en: 'Maths', fr: 'Maths' } }

/** The PASEC Cameroon workbook as a live dashboard: same filters, same figures, same tables. */
export function PasecDashboard({ lang }: { lang: Lang }) {
  const t = translator(lang)
  const [levelId, setLevelId] = useState<Level['id']>('class-2')
  const [subject, setSubject] = useState<'both' | Subject>('both')
  const [view, setView] = useState<'charts' | 'table'>('charts')

  const level = levels.find((l) => l.id === levelId)!
  const shown = subject === 'both' ? subjectIds : [subject]
  const hasHistory = level.scores.length > 1

  return (
    <div className="overflow-hidden rounded-[1.75rem] bg-mist text-ink shadow-[0_2rem_5rem_-2rem_rgb(46_34_18/0.4)]">
      <div className="grain flex flex-wrap items-center justify-between gap-x-10 gap-y-5 bg-brown px-4 py-5 text-white sm:px-7 sm:py-6">
        <div>
          <h3 className="display-3">{t('PASEC results dashboard', 'Tableau de bord des résultats PASEC')}</h3>
          <p className="mt-0.5 text-mint">{t('Cameroon, 2014 to 2024', 'Cameroun, de 2014 à 2024')}</p>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-2.5">
          <Switch label={t('Level', 'Niveau')} value={levelId} onChange={setLevelId} options={levels.map((l) => ({ id: l.id, name: t(l.name) }))} />
          <Switch
            label={t('Subject', 'Matière')}
            value={subject}
            onChange={setSubject}
            options={[
              { id: 'both', name: t('Both', 'Les deux') },
              { id: 'reading', name: t('Reading', 'Lecture') },
              { id: 'maths', name: t('Maths', 'Maths') },
            ]}
          />
          <Switch
            label={t('View', 'Affichage')}
            value={view}
            onChange={setView}
            options={[
              { id: 'charts', name: t('Charts', 'Graphiques'), icon: <ChartColumn className="size-5" aria-hidden="true" /> },
              { id: 'table', name: t('Table', 'Tableau'), icon: <Table2 className="size-5" aria-hidden="true" /> },
            ]}
          />
        </div>
      </div>

      <div className="space-y-3 p-3 sm:space-y-4 sm:p-5">
        <div className={`grid gap-3 sm:gap-4 ${shown.length > 1 ? 'lg:grid-cols-2' : ''}`} aria-live="polite">
          {shown.map((id) => (
            <Score key={id} id={id} level={level} lang={lang} />
          ))}
        </div>

        {view === 'charts' ? (
          <>
            <ul className="flex flex-wrap items-center gap-x-7 gap-y-2 px-2 py-1 font-medium" aria-label={t('Key', 'Légende')}>
              {shown.map((id) => (
                <li key={id} className="flex items-center gap-2.5">
                  <Diamond id={id} />
                  {t(subjects[id].name)}
                </li>
              ))}
              <li className="flex items-center gap-2.5">
                <span className="flex gap-0.5" aria-hidden="true">
                  {shown.map((id) => (
                    <span key={id} className="h-3.5 w-3.5 first:rounded-l-[3px] last:rounded-r-[3px]" style={{ background: subjects[id].color }} />
                  ))}
                </span>
                {t('Cameroon', 'Cameroun')}
              </li>
              <li className="flex items-center gap-2.5">
                <span className="relative flex h-5 w-6 items-center justify-center" aria-hidden="true">
                  <span className="absolute inset-x-0 top-1/2 h-px bg-[#cbc4b8]" />
                  <AverageTick className="relative h-5" />
                </span>
                {t('PASEC average', 'Moyenne PASEC')}
              </li>
            </ul>
            <div className="grid gap-3 sm:gap-4 lg:grid-cols-12">
              <Tile
                className="lg:col-span-7"
                title={hasHistory ? t('Average score since 2014', 'Score moyen depuis 2014') : t('Average score, 2024', 'Score moyen, 2024')}
                note={
                  hasHistory
                    ? t('Cameroon’s score in each round. 500 is the regional reference.', 'Score du Cameroun à chaque évaluation. 500 est la référence régionale.')
                    : t('Where teachers sit on the PASEC scale. 500 is the regional reference.', 'La place des enseignants sur l’échelle PASEC. 500 est la référence régionale.')
                }
              >
                {hasHistory ? <TrendLines lang={lang} shown={shown} level={level} /> : <ScoreScale lang={lang} shown={shown} level={level} />}
              </Tile>
              <Tile
                className="lg:col-span-5"
                title={t('Against the PASEC average, 2024', 'Face à la moyenne PASEC, 2024')}
                note={t('Points above or below the average of the countries that took part.', 'Points au-dessus ou en dessous de la moyenne des pays participants.')}
              >
                <Against lang={lang} shown={shown} level={level} />
              </Tile>
              <Tile
                className="lg:col-span-7"
                title={t(`${level.name.en}: who scores higher, 2024`, `${level.name.fr} : qui obtient de meilleurs scores, 2024`)}
                note={t('Each bar points to the group that scores higher, by how many points.', 'Chaque barre pointe vers le groupe qui a le meilleur score, et de combien de points.')}
              >
                <Gaps lang={lang} shown={shown} level={level} />
              </Tile>
              <Tile
                className="lg:col-span-5"
                title={t('Points ahead after pre-primary, 2024', 'Points d’avance après le préscolaire, 2024')}
                note={t(
                  'Extra points for children who went to pre-primary, compared with children who did not.',
                  'Points de plus pour les élèves passés par le préscolaire, comparés à ceux qui n’y sont pas allés.',
                )}
              >
                <PrePrimary lang={lang} shown={shown} />
              </Tile>
            </div>
          </>
        ) : (
          <div className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:gap-4">
            {hasHistory ? <History lang={lang} level={level} /> : null}
            <AllRows lang={lang} level={level} />
          </div>
        )}
        <p className="max-w-[90ch] px-2 pb-1 text-[0.98rem] text-mute">{t(pasecNote)}</p>
      </div>
    </div>
  )
}

function Switch<Id extends string>({
  label,
  value,
  onChange,
  options,
}: {
  label: string
  value: Id
  onChange: (id: Id) => void
  options: { id: Id; name: string; icon?: ReactNode }[]
}) {
  return (
    <div role="group" aria-label={label} className="flex rounded-full bg-white/12 p-1">
      {options.map((o) => {
        const active = o.id === value
        return (
          <button
            key={o.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(o.id)}
            className={`flex min-h-10 items-center gap-2 whitespace-nowrap rounded-full px-2 font-display text-[0.95rem] font-semibold transition-colors duration-150 active:scale-[0.97] min-[400px]:px-3 min-[400px]:text-base sm:px-4 ${
              active ? 'bg-sand text-ink' : 'text-white hover:bg-white/15'
            }`}
          >
            {o.icon}
            {o.name}
          </button>
        )
      })}
    </div>
  )
}

/** The headline figure, with the two things people ask next: compared with before, and with other countries. */
function Score({ id, level, lang }: { id: Subject; level: Level; lang: Lang }) {
  const t = translator(lang)
  const { number } = formats(lang)
  const last = level.scores[level.scores.length - 1].cameroon[id]
  const since = level.scores.length > 1 ? last - level.scores[0].cameroon[id] : null
  const gap = last - level.mean[id]
  const facts = [
    ...(since === null ? [] : [{ up: since >= 0, text: since >= 0 ? t(`${number(since)} more than in 2014`, `${number(since)} de plus qu’en 2014`) : t(`${number(since)} less than in 2014`, `${number(since)} de moins qu’en 2014`) }]),
    {
      up: gap >= 0,
      text:
        gap >= 0
          ? t(`${number(gap)} above the PASEC average`, `${number(gap)} au-dessus de la moyenne PASEC`)
          : t(`${number(gap)} below the PASEC average`, `${number(gap)} en dessous de la moyenne PASEC`),
    },
  ]
  return (
    <div className={`grain flex flex-wrap items-center justify-between gap-x-8 gap-y-4 rounded-[1.4rem] p-5 sm:px-7 sm:py-6 ${id === 'reading' ? 'bg-forest text-white' : 'bg-sand text-ink'}`}>
      <p className="font-display">
        <span className="block text-lg font-semibold leading-tight">
          {t(subjects[id].name)}, {t(level.name)}, 2024
        </span>
        <span className="mt-1 block text-[clamp(3.4rem,5.4vw,5.6rem)] font-extrabold leading-[0.95] tracking-tight tabular-nums">{number(last)}</span>
      </p>
      <ul className="space-y-2">
        {facts.map((f) => {
          const Icon = f.up ? ArrowUp : ArrowDown
          return (
            <li key={f.text} className="flex items-center gap-3 font-display text-lg font-semibold leading-tight">
              <span className={`grid size-8 shrink-0 place-items-center rounded-full ${id === 'reading' ? 'bg-white text-forest' : 'bg-ink text-sand'}`}>
                <Icon className="size-5" strokeWidth={3} aria-hidden="true" />
              </span>
              <span className="max-w-[20ch]">{f.text}</span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function Tile({ title, note, className = '', children }: { title: string; note?: string; className?: string; children: ReactNode }) {
  return (
    <section className={`min-w-0 rounded-[1.4rem] bg-white p-5 sm:p-7 ${className}`}>
      <div className="mb-7">
        <h4 className="max-w-[34ch] font-display text-[1.45rem] font-bold leading-tight tracking-tight sm:text-[1.65rem]">{title}</h4>
        {note ? <p className="mt-1.5 max-w-[52ch] text-[0.98rem] leading-snug text-mute">{note}</p> : null}
      </div>
      {children}
    </section>
  )
}

const cell = 'px-2 py-2.5 text-right tabular-nums sm:px-3'
const head = 'px-2 py-3 align-bottom sm:px-3 font-display font-semibold leading-tight'

function Scroller({ title, children }: { title: string; children: ReactNode }) {
  const id = useId()
  return (
    <section className="min-w-0 rounded-[1.4rem] bg-white p-3 sm:p-5">
      <h4 id={id} className="px-3 pb-3 pt-2 font-display text-[1.45rem] font-bold leading-tight tracking-tight">
        {title}
      </h4>
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-labelledby={id}>
        {children}
      </div>
    </section>
  )
}

function History({ lang, level }: { lang: Lang; level: Level }) {
  const t = translator(lang)
  const { number, signed } = formats(lang)
  const first = level.scores[0]
  const last = level.scores[level.scores.length - 1]
  const row = (name: string, scores: Pair | null, before: Pair | null, after: Pair, strong = false) => (
    <tr key={name} className={strong ? 'font-bold' : ''}>
      <th scope="row" className={`px-3 py-2.5 text-left ${strong ? 'font-bold' : 'font-medium'}`}>{name}</th>
      {subjectIds.flatMap((s) => [
        <td key={s} className={cell}>{scores ? number(scores[s]) : ''}</td>,
        <td key={`${s}-change`} className={cell}>{before ? signed(after[s] - before[s]) : '–'}</td>,
      ])}
    </tr>
  )
  return (
    <Scroller title={t(`${level.name.en}: scores and change`, `${level.name.fr} : scores et évolution`)}>
      <table className="w-full min-w-[19rem] border-collapse">
        <thead className="border-b-2 border-ink">
          <tr>
            <th scope="col" className={`${head} text-left`}>{t('Year', 'Année')}</th>
            {subjectIds.flatMap((s) => [
              <th key={s} scope="col" className={`${head} text-right`}>{t(shortNames[s])}</th>,
              <th key={`${s}-change`} scope="col" className={`${head} text-right`}>{t('Change', 'Évolution')}</th>,
            ])}
          </tr>
        </thead>
        <tbody className="[&>tr]:border-b [&>tr]:border-ash">
          {level.scores.map((s, i) => row(String(s.year), s.cameroon, i ? level.scores[i - 1].cameroon : null, s.cameroon))}
          {row(t(`${first.year} to ${last.year}`, `${first.year} à ${last.year}`), null, first.cameroon, last.cameroon, true)}
        </tbody>
      </table>
    </Scroller>
  )
}

/** Every row of the sheet that holds a figure. */
function AllRows({ lang, level }: { lang: Lang; level: Level }) {
  const t = translator(lang)
  const { number, signed } = formats(lang)
  const gapIds: GapId[] = ['girls', 'urban', 'private']
  const gapHeads: Record<GapId, string> = {
    girls: t('girls minus boys', 'filles moins garçons'),
    urban: t('urban minus rural', 'urbain moins rural'),
    private: t('private minus public', 'privé moins public'),
  }
  const rows = levels.flatMap((l) => [
    ...l.scores.map((s) => ({ level: l, year: s.year, who: 'cameroon' as const, scores: s.cameroon })),
    { level: l, year: 2024, who: 'mean' as const, scores: l.mean },
  ])
  const blank = <span className="text-mute">–</span>
  return (
    <Scroller title={t('All the figures', 'Tous les chiffres')}>
      <table className="w-full min-w-[70rem] border-collapse">
        <thead className="border-b-2 border-ink">
          <tr>
            <th scope="col" className={`${head} sticky left-0 z-10 bg-white text-left`}>{t('Level', 'Niveau')}</th>
            <th scope="col" className={`${head} text-left`}>{t('Year', 'Année')}</th>
            <th scope="col" className={`${head} text-left`}>{t('Scope', 'Périmètre')}</th>
            {subjectIds.map((s) => (
              <th key={s} scope="col" className={`${head} text-right`}>{t(shortNames[s])}</th>
            ))}
            {subjectIds.flatMap((s) =>
              gapIds.map((g) => (
                <th key={`${s}-${g}`} scope="col" className={`${head} text-right`}>
                  {t(shortNames[s])}, {gapHeads[g]}
                </th>
              )),
            )}
            {subjectIds.map((s) => (
              <th key={`${s}-pre`} scope="col" className={`${head} text-right`}>
                {t(shortNames[s])}, {t('with minus without pre-primary', 'avec moins sans préscolaire')}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="[&>tr]:border-b [&>tr]:border-ash">
          {rows.map((r) => {
            const now = r.year === 2024
            const surface = r.level.id === level.id ? 'bg-[#e4f3ea]' : 'bg-white'
            return (
              <tr key={`${r.level.id}-${r.year}-${r.who}`} className={surface}>
                <th scope="row" className={`sticky left-0 z-10 whitespace-nowrap px-3 py-2.5 text-left font-bold ${surface}`}>{t(r.level.name)}</th>
                <td className="px-3 py-2.5">{r.year}</td>
                <td className="whitespace-nowrap px-3 py-2.5">{r.who === 'cameroon' ? t('Cameroon', 'Cameroun') : t('PASEC average', 'Moyenne PASEC')}</td>
                {subjectIds.map((s) => (
                  <td key={s} className={`${cell} font-bold`}>{number(r.scores[s])}</td>
                ))}
                {subjectIds.flatMap((s) =>
                  gapIds.map((g) => {
                    const v = now ? r.level.gaps[g]?.[r.who]?.[s] : undefined
                    return <td key={`${s}-${g}`} className={cell}>{v === undefined ? blank : signed(v)}</td>
                  }),
                )}
                {subjectIds.map((s) => {
                  const v = now ? r.level.prePrimary?.[r.who]?.[s] : undefined
                  return <td key={`${s}-pre`} className={cell}>{v === undefined ? blank : signed(v)}</td>
                })}
              </tr>
            )
          })}
        </tbody>
      </table>
    </Scroller>
  )
}
