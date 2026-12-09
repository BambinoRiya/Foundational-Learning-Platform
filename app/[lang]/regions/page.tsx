import type { CSSProperties } from 'react'
import Link from 'next/link'
import { ArrowRight, BookOpenText, CalendarDays, MapPin, Target, Users } from 'lucide-react'
import { CameroonMap } from '@/components/site/cameroon-map'
import { PageHero } from '@/components/site/page-hero'
import { Photo } from '@/components/site/photo'
import { localHref, translator, type Lang } from '@/lib/i18n'
import { pageMetadata } from '@/lib/metadata'

type Props = { params: Promise<{ lang: Lang }> }

export async function generateMetadata({ params }: Props) {
  const { lang } = await params
  return pageMetadata(
    lang,
    '/regions',
    { en: 'Regions', fr: 'Régions' },
    {
      en: 'Two regional communities of practice, in the Northwest and the Centre, bring people together around foundational learning data.',
      fr: 'Deux communautés de pratique régionales, dans le Nord-Ouest et le Centre, réunissent les acteurs autour des données sur l’apprentissage fondamental.',
    },
  )
}

export default async function RegionsPage({ params }: Props) {
  const { lang } = await params
  const t = translator(lang)

  const rows = [
    { Icon: MapPin, name: t('Where it started', 'Où tout a commencé'), northwest: 'Bamenda', centre: 'Yaoundé' },
    { Icon: CalendarDays, name: t('When', 'Quand'), northwest: t('November 2025', 'Novembre 2025'), centre: '2025' },
    { Icon: Target, name: t('What drives it', 'Son moteur'), northwest: t('Learning through conflict', 'Apprendre malgré le conflit'), centre: t('Evidence in policy', 'Des preuves dans les politiques') },
    { Icon: BookOpenText, name: t('Its agenda', 'Son programme'), northwest: t('8 questions', '8 questions'), centre: t('6 domains', '6 domaines') },
    { Icon: Users, name: t('Who convenes', 'Qui la réunit'), northwest: t('Ministry, eBASE Africa, councils', 'Ministère, eBASE Africa, communes'), centre: t('Ministry, eBASE Africa', 'Ministère, eBASE Africa') },
  ]

  const communities = [
    {
      href: '/regions/northwest',
      name: t('Northwest', 'Nord-Ouest'),
      city: 'Bamenda',
      line: t('Learning through conflict, since November 2025.', 'Apprendre malgré le conflit, depuis novembre 2025.'),
      photo: 'nw-groupwork' as const,
      position: '50% 45%',
      tone: 'forest',
      tag: 'bg-forest text-white',
    },
    {
      href: '/regions/centre',
      name: 'Centre',
      city: 'Yaoundé',
      line: t('Evidence close to where policy is made.', 'Des preuves au plus près des décideurs.'),
      photo: 'ce-41' as const,
      position: '30% 50%',
      tone: 'brown',
      tag: 'bg-brown text-white',
    },
  ]

  return (
    <>
      <PageHero
        lang={lang}
        tone="brown"
        photo="nw-discussion"
        position="45% 50%"
        title={t('Two regions, two communities', 'Deux régions, deux communautés')}
        lead={t('Each one brings the people who hold data together with the people who can act on them.', 'Chacune réunit celles et ceux qui détiennent les données et celles et ceux qui peuvent agir.')}
      >
        <a href="#compare" className="btn btn-green">
          {t('Compare them', 'Les comparer')}
        </a>
      </PageHero>

      <section aria-label={t('The two communities', 'Les deux communautés')} className="py-[clamp(2.5rem,5vw,5rem)]">
        <ul className="wrap grid gap-4 md:grid-cols-2 lg:gap-6">
          {communities.map((c) => (
            <li key={c.href}>
              <Link
                href={localHref(lang, c.href)}
                style={{ '--tone': `var(--${c.tone})` } as CSSProperties}
                className="group relative isolate flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-[2rem] p-6 text-white sm:aspect-[16/11] sm:p-7 lg:p-10"
              >
                <Photo id={c.photo} lang={lang} position={c.position} sizes="(min-width: 48rem) 50vw, 100vw" className="absolute inset-0 -z-10 size-full transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-105" />
                <span className="card-fade absolute inset-0 -z-10" aria-hidden="true" />
                <span className={`w-fit rounded-full px-4 py-1.5 font-display font-semibold ${c.tag}`}>{c.city}</span>
                <span className="mt-4 flex items-end justify-between gap-4">
                  <span className="min-w-0">
                    <span className="block font-display text-[clamp(1.9rem,4vw,3.75rem)] font-bold leading-none tracking-tight">{c.name}</span>
                    <span className="mt-3 block max-w-[34ch] text-lg text-white">{c.line}</span>
                  </span>
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white sm:size-14 text-ink transition-transform duration-300 ease-[var(--ease-out)] group-hover:translate-x-1.5" aria-hidden="true">
                    <ArrowRight className="size-6" strokeWidth={2.4} />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="compare" className="section scroll-mt-20 overflow-hidden bg-mist text-ink" aria-labelledby="map-title">
        <div className="wrap grid items-center gap-x-[7vw] gap-y-14 lg:grid-cols-[1.35fr_1fr]">
          <div>
            <h2 id="map-title" className="display-2 max-w-[15ch]">
              {t('Same country, different starting points', 'Un même pays, des points de départ différents')}
            </h2>
            <table className="mt-10 w-full border-separate border-spacing-x-1.5 border-spacing-y-1.5 font-display sm:border-spacing-x-3 lg:mt-14">
              <thead>
                <tr className="text-left text-[clamp(1.15rem,2vw,1.9rem)] font-extrabold">
                  <td className="w-12 sm:w-auto" />
                  <th scope="col" className="w-[42%] rounded-t-[1.5rem] bg-forest px-4 py-4 text-white sm:w-[36%] sm:px-7">
                    {t('Northwest', 'Nord-Ouest')}
                  </th>
                  <th scope="col" className="w-[42%] rounded-t-[1.5rem] bg-brown px-4 py-4 text-white sm:w-[36%] sm:px-7">
                    Centre
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map(({ Icon, name, northwest, centre }) => (
                  <tr key={name} className="align-middle text-[clamp(1.05rem,1.35vw,1.4rem)] font-semibold leading-tight">
                    <th scope="row" className="py-4 text-left font-semibold">
                      <span className="flex items-center gap-4">
                        <Icon className="size-8 shrink-0 text-forest" strokeWidth={2} aria-hidden="true" />
                        <span className="sr-only sm:not-sr-only">{name}</span>
                      </span>
                    </th>
                    <td className="bg-mint px-4 py-4 text-ink sm:px-7">{northwest}</td>
                    <td className="bg-sand px-4 py-4 text-ink sm:px-7">{centre}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <CameroonMap lang={lang} className="mx-auto h-auto w-full max-w-[34rem] [--map-callout:var(--ink)] [--map-land:var(--mint)] [--map-line:#fff]" />
        </div>
      </section>

      <section className="grain section bg-ash">
        <div className="wrap flex flex-wrap items-end justify-between gap-8">
          <h2 className="display-2 max-w-[18ch]">{t('Two regions today. A model made to reach further.', 'Deux régions aujourd’hui. Un modèle fait pour s’étendre.')}</h2>
          <Link href={localHref(lang, '/get-involved')} className="btn btn-brown">
            {t('Join a community', 'Rejoindre une communauté')}
          </Link>
        </div>
      </section>
    </>
  )
}
