import { ExternalLink } from 'lucide-react'
import Link from 'next/link'
import { PageHero } from '@/components/site/page-hero'
import { Shelf } from '@/components/site/shelf'
import { getPublication } from '@/lib/content/publications'
import { translator, type Lang } from '@/lib/i18n'
import { pageMetadata } from '@/lib/metadata'
import { partnerLinks } from '@/lib/site'

type Props = { params: Promise<{ lang: Lang }> }

export async function generateMetadata({ params }: Props) {
  const { lang } = await params
  return pageMetadata(
    lang,
    '/reports',
    { en: 'Library', fr: 'Publications' },
    {
      en: 'Learning agendas, reports, evidence maps and review protocols on foundational learning in Cameroon. Read them here or download them.',
      fr: 'Programmes d’apprentissage, rapports, cartes de données probantes et protocoles de revue sur l’apprentissage fondamental au Cameroun. À lire ici ou à télécharger.',
    },
  )
}

export default async function LibraryPage({ params }: Props) {
  const { lang } = await params
  const t = translator(lang)

  const shelves = [
    {
      id: 'start',
      name: t('Start here', 'Pour commencer'),
      text: t('The state of foundational learning, and what to do about it.', 'L’état de l’apprentissage fondamental, et que faire.'),
      slugs: lang === 'fr' ? ['analyse-situationnelle', 'policy-brief', 'evidence-gap-map-report', 'situational-analysis'] : ['policy-brief', 'situational-analysis', 'evidence-gap-map-report', 'analyse-situationnelle'],
      surface: 'bg-ash text-ink',
    },
    {
      id: 'communities',
      name: t('From the two communities', 'Des deux communautés'),
      text: t('What members in Bamenda and Yaoundé decided to study.', 'Ce que les membres à Bamenda et à Yaoundé ont choisi d’étudier.'),
      slugs: ['northwest-learning-agenda', 'centre-learning-agenda', 'centre-inaugural-report', 'dbir-cycle-1'],
      surface: 'bg-white text-ink',
    },
    {
      id: 'reviews',
      name: t('Reviews and comparisons', 'Revues et comparaisons'),
      text: t('Cameroon next to its neighbours, and three reviews under way.', 'Le Cameroun face à d’autres pays, et trois revues en cours.'),
      slugs: ['cross-country-analysis', 'protocol-data-sharing', 'protocol-teaching-in-emergencies', 'protocol-vulnerable-children'],
      surface: 'bg-mint text-ink',
    },
  ]

  return (
    <>
      <PageHero
        lang={lang}
        tone="forest"
        photo="nw-papers"
        position="30% 50%"
        title={t('Read it all here', 'Tout lire ici')}
        lead={t('Twelve publications. Each one opens on this site, and downloading is up to you.', 'Douze publications. Chacune s’ouvre sur ce site ; à vous de choisir si vous la téléchargez.')}
      >
        {shelves.map((s, i) => (
          <Link key={s.id} href={`#${s.id}`} className={`btn ${i ? 'btn-line' : 'btn-white'}`}>
            {s.name}
          </Link>
        ))}
      </PageHero>

      {shelves.map((s) => (
        <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className={`grain overflow-hidden pt-[var(--section)] ${s.surface}`}>
          <div className="wrap flex flex-wrap items-end justify-between gap-x-12 gap-y-4 lg:pb-6">
            <h2 id={`${s.id}-title`} className="display-2">
              {s.name}
            </h2>
            <p className="lead max-w-[32ch]">{s.text}</p>
          </div>
          <Shelf lang={lang} items={s.slugs.map((slug) => getPublication(slug)!)} />
          <div className="h-5 bg-brown" aria-hidden="true" />
        </section>
      ))}

      <section className="grain section bg-pine text-white">
        <div className="wrap flex flex-wrap items-end justify-between gap-8">
          <h2 className="display-2 max-w-[18ch]">{t('More from Kenya, Malawi and Cameroon', 'D’autres travaux du Kenya, du Malawi et du Cameroun')}</h2>
          <a href={partnerLinks.library} target="_blank" rel="noreferrer" className="btn btn-white">
            {t('Unlocking Data library', 'Bibliothèque Unlocking Data')}
            <ExternalLink className="size-5" aria-hidden="true" />
            <span className="sr-only">{t('(opens in a new tab)', '(s’ouvre dans un nouvel onglet)')}</span>
          </a>
        </div>
      </section>
    </>
  )
}
