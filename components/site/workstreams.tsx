import Link from 'next/link'
import type { ReactNode } from 'react'
import { localHref, translator, type Lang } from '@/lib/i18n'
import { CycleDrawing, DataDrawing, MappingDrawing, RushDrawing } from './drawings'

/** The four workstreams as full-width colour panels, wide and narrow by turns. */
export function Workstreams({ lang }: { lang: Lang }) {
  const t = translator(lang)
  return (
    <section aria-labelledby="workstreams-title">
      <div className="wrap pb-10 pt-[var(--section)] lg:pb-14">
        <h2 id="workstreams-title" className="display-1">
          {t('Four integrated workstreams', 'Quatre volets intégrés')}
        </h2>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-5">
        <Panel
          wide
          surface="bg-brown text-white"
          title={t('Evidence mapping and synthesis', 'Cartographie et synthèse des données probantes')}
          text={t('We put every study on one map, so the gaps are easy to see.', 'Nous plaçons chaque étude sur une même carte, pour que les lacunes sautent aux yeux.')}
          href={localHref(lang, '/evidence-hub')}
          action={t('See the map', 'Voir la carte')}
          drawing={<MappingDrawing className="w-full" />}
        />
        <Panel
          surface="bg-sand text-ink"
          title={t('Research agenda and Evidence Rush', 'Programme de recherche et Evidence Rush')}
          text={t('Regions choose the questions, then rate the evidence: strong, partial or weak.', 'Les régions choisissent les questions, puis évaluent les preuves : solides, partielles ou faibles.')}
          href={localHref(lang, '/evidence-hub#evidence-rush')}
          action={t('See the ratings', 'Voir les évaluations')}
          drawing={<RushDrawing className="w-full" />}
        />
        <Panel
          surface="bg-mint text-ink"
          title={t('Data ecosystem and transparency', 'Écosystème de données et transparence')}
          text={t('We show what data exist, who holds them and how to get them.', 'Nous montrons quelles données existent, qui les détient et comment les obtenir.')}
          href={localHref(lang, '/data-hub')}
          action={t('Find data', 'Trouver des données')}
          drawing={<DataDrawing className="w-full" />}
        />
        <Panel
          wide
          surface="bg-pine text-white"
          title={t('Systems innovation and DBIR cycles', 'Innovation et cycles DBIR')}
          text={t('Design-based implementation research: try an idea in real life, learn, improve, repeat.', 'La recherche par la mise en œuvre : essayer une idée sur le terrain, apprendre, améliorer, recommencer.')}
          href={localHref(lang, '/reports/dbir-cycle-1')}
          action={t('Read about cycle 1', 'Lire le bilan du cycle 1')}
          drawing={<CycleDrawing className="w-full" labels={[t('Design', 'Concevoir'), t('Try', 'Essayer'), t('Learn', 'Apprendre'), t('Improve', 'Améliorer')]} />}
        />
      </div>
    </section>
  )
}

function Panel({
  wide = false,
  surface,
  title,
  text,
  href,
  action,
  drawing,
}: {
  wide?: boolean
  surface: string
  title: string
  text: string
  href: string
  action: string
  drawing: ReactNode
}) {
  return (
    <div
      className={`grain @container flex flex-col justify-between gap-10 px-[var(--gutter)] py-12 lg:min-h-[40rem] lg:px-[clamp(2rem,4vw,5rem)] lg:py-16 ${
        wide ? 'lg:col-span-3 lg:flex-row lg:items-center' : 'lg:col-span-2'
      } ${surface}`}
    >
      <div className={`mx-auto w-full max-w-[24rem] ${wide ? 'lg:order-2 lg:max-w-[30rem] lg:basis-[52%]' : 'lg:mx-0 lg:max-w-[21rem]'}`}>{drawing}</div>
      <div className={wide ? 'lg:basis-[48%]' : ''}>
        <h3 className="font-display text-[clamp(2rem,3.1vw,3.5rem)] font-extrabold leading-[1.02] tracking-tight">{title}</h3>
        <p className="lead mt-4 max-w-[34ch]">{text}</p>
        <p className="mt-6">
          <Link href={href} className="link font-display text-xl">
            {action}
          </Link>
        </p>
      </div>
    </div>
  )
}
