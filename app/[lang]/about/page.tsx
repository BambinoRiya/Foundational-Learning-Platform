import Link from 'next/link'
import { ChevronRight, Landmark, Lightbulb, MapPinned, Megaphone, Network, Search, Sprout, Users, Zap } from 'lucide-react'
import { PageHero } from '@/components/site/page-hero'
import { Photo } from '@/components/site/photo'
import { cities, mapSize, regionShapes } from '@/lib/content/cameroon'
import type { PhotoId } from '@/lib/content/photos'
import { localHref, translator, type Lang } from '@/lib/i18n'
import { pageMetadata } from '@/lib/metadata'

type Props = { params: Promise<{ lang: Lang }> }

export async function generateMetadata({ params }: Props) {
  const { lang } = await params
  return pageMetadata(
    lang,
    '/about',
    { en: 'About', fr: 'À propos' },
    {
      en: 'Who runs the Foundational Learning Data and Evidence Platform, what it aims to do and how the communities of practice work.',
      fr: 'Qui anime la plateforme, ce qu’elle vise et comment fonctionnent les communautés de pratique.',
    },
  )
}

export default async function AboutPage({ params }: Props) {
  const { lang } = await params
  const t = translator(lang)

  const aims = [
    { Icon: MapPinned, name: t('Map', 'Cartographier'), text: t('the data that exist, and close the gaps.', 'les données qui existent, et combler les lacunes.'), box: 'bg-mint text-ink lg:pt-10' },
    { Icon: Landmark, name: t('Strengthen', 'Renforcer'), text: t('decisions at the Ministry with evidence.', 'les décisions du ministère grâce aux preuves.'), box: 'bg-sand text-ink lg:pt-28' },
    { Icon: Network, name: t('Connect', 'Relier'), text: t('people who collect data with people who use them.', 'celles et ceux qui produisent les données et celles et ceux qui les utilisent.'), box: 'bg-brown text-white lg:pt-44' },
    { Icon: Sprout, name: t('Grow', 'Essaimer'), text: t('a model that works for all of Cameroon, and beyond.', 'un modèle utile à tout le Cameroun, et au-delà.'), box: 'bg-forest text-white lg:pt-60' },
  ]

  const steps = [
    { Icon: Search, name: t('Spot a problem', 'Repérer un problème'), text: t('Members say what holds children back.', 'Les membres disent ce qui freine les enfants.') },
    { Icon: Users, name: t('Pool the data', 'Réunir les données'), text: t('Ministry, NGO and research data on one table.', 'Ministère, ONG et chercheurs autour d’une même table.') },
    { Icon: Zap, name: t('Run a sprint', 'Lancer un sprint'), text: t('A small group studies one urgent question, fast.', 'Un petit groupe traite vite une question urgente.') },
    { Icon: Megaphone, name: t('Tell the Ministry', 'Informer le ministère'), text: t('Findings go to regional and national officials.', 'Les résultats vont aux responsables régionaux et nationaux.') },
    { Icon: Lightbulb, name: t('Spread what works', 'Diffuser ce qui marche'), text: t('Good practice becomes normal practice.', 'Les bonnes pratiques deviennent la règle.') },
  ]

  const roles = [
    { name: t('Chair', 'Présidence'), who: t('The Regional Delegate of the Ministry of Basic Education', 'Le délégué régional de l’Éducation de base') },
    { name: t('Technical Secretariat', 'Secrétariat technique'), who: t('eBASE Africa coordinates, documents and gives technical support', 'eBASE Africa coordonne, documente et apporte un appui technique') },
    { name: t('Working groups', 'Groupes de travail'), who: t('Small teams formed around one theme or task', 'De petites équipes réunies autour d’un thème ou d’une tâche') },
    { name: t('All members', 'Tous les membres'), who: t('Officials, researchers, NGOs, councils, school heads and teachers', 'Agents de l’État, chercheurs, ONG, communes, directeurs et enseignants') },
  ]

  const values = [t('Respect', 'Respect'), t('Inclusion', 'Inclusion'), t('Learning', 'Apprentissage'), t('Openness', 'Transparence'), t('Every child', 'Chaque enfant')]

  const milestones: { year: string; text: string; photo: PhotoId; position: string }[] = [
    { year: '2024', text: t('Unlocking Data starts in Kenya, Malawi and Cameroon.', 'Unlocking Data démarre au Kenya, au Malawi et au Cameroun.'), photo: 'ce-38', position: '70% 50%' },
    { year: '2025', text: t('The situational analysis is published. The Northwest community starts in Bamenda.', 'L’analyse situationnelle paraît. La communauté du Nord-Ouest démarre à Bamenda.'), photo: 'nw-podium', position: '48% 30%' },
    { year: '2025', text: t('The evidence map is released. The Centre community starts in Yaoundé.', 'La carte des données probantes paraît. La communauté du Centre démarre à Yaoundé.'), photo: 'ce-31', position: '60% 50%' },
    { year: '2026', text: t('This platform opens to everyone.', 'Cette plateforme s’ouvre à tous.'), photo: 'ce-21', position: '45% 40%' },
  ]

  return (
    <>
      <PageHero
        lang={lang}
        tone="forest"
        layout="center"
        photo="nw-family"
        position="50% 42%"
        eyebrow={t('About us', 'À propos')}
        title={t('The ministry, and everyone who can help', 'Le ministère, et tous ceux qui peuvent aider')}
        lead={t('Officials, teachers, researchers, councils and NGOs use data together, so that children aged 4 to 10 learn.', 'Agents de l’État, enseignants, chercheurs, communes et ONG utilisent ensemble les données, pour que les enfants de 4 à 10 ans apprennent.')}
      />

      <section aria-labelledby="bigger-title" className="section">
        <div className="wrap">
          <div className="grid gap-x-[6vw] gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-end">
            <h2 id="bigger-title" className="display-2 max-w-[13ch]">
              {t('Part of something bigger', 'Un projet plus vaste')}
            </h2>
            <div className="max-w-[48ch] space-y-3 lg:pb-1">
              <p className="lead">
                {t(
                  'Unlocking Data helps three countries collect, share and use education data. In Cameroon, eBASE Africa carries it out with the Ministry of Basic Education.',
                  'Unlocking Data aide trois pays à recueillir, partager et utiliser les données sur l’éducation. Au Cameroun, eBASE Africa la met en œuvre avec le ministère de l’Éducation de base.',
                )}
              </p>
              <p className="text-lg text-mute">{t('It is led by Zizi Afrique, ESSA, EdTech Hub and eBASE Africa.', 'Elle est portée par Zizi Afrique, ESSA, EdTech Hub et eBASE Africa.')}</p>
            </div>
          </div>
          <Zoom lang={lang} />
        </div>
      </section>

      <section aria-labelledby="aims-title" className="grain bg-ash pt-[var(--section)]">
        <div className="wrap">
          <h2 id="aims-title" className="display-2">
            {t('What we aim to do', 'Ce que nous visons')}
          </h2>
        </div>
        <ul className="mt-10 grid items-end sm:grid-cols-2 lg:-mt-4 lg:grid-cols-4">
          {aims.map(({ Icon, name, text, box }) => (
            <li key={name} className={`grain flex h-full flex-col justify-end px-[var(--gutter)] py-12 lg:h-auto lg:px-[clamp(1.5rem,2.6vw,3.5rem)] lg:pb-14 ${box}`}>
              <Icon className="size-16 lg:size-20" strokeWidth={1.8} aria-hidden="true" />
              <h3 className="mt-8 font-display text-[clamp(2.25rem,3vw,3.5rem)] font-extrabold leading-none tracking-tight">{name}</h3>
              <p className="lead mt-3 max-w-[24ch]">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="steps-title" className="section overflow-hidden">
        <div className="wrap">
          <h2 id="steps-title" className="display-2 max-w-[18ch]">
            {t('From a problem to a better practice', 'D’un problème à une meilleure pratique')}
          </h2>
          <div className="mt-12 grid items-center gap-y-6 lg:mt-16 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.6fr)]">
            <div className="relative overflow-hidden rounded-[2rem] max-lg:aspect-[4/3] lg:h-[40rem]">
              <Photo id="ce-40" lang={lang} position="24% 40%" sizes="(min-width: 64rem) 34vw, 100vw" className="absolute inset-0 size-full" />
            </div>
            <ol className="relative grid gap-4 sm:grid-cols-2 lg:-ml-[7%]">
              {steps.map(({ Icon, name, text }, i) => (
                <li
                  key={name}
                  className={`rounded-[1.5rem] p-7 shadow-[0_12px_32px_-18px_rgb(46_34_18/0.3)] lg:p-8 ${i % 2 === 1 ? 'bg-brown' : 'bg-forest'} text-white ${i === 4 ? 'sm:col-span-2' : ''}`}
                >
                  <span className="flex items-center gap-4">
                    <Icon className="size-9 shrink-0 text-sand" strokeWidth={1.6} aria-hidden="true" />
                    <span className="font-display text-base font-semibold">
                      {t('Step', 'Étape')} {i + 1}
                    </span>
                  </span>
                  <h3 className="mt-5 font-display text-[1.45rem] font-semibold leading-tight">{name}</h3>
                  <p className="mt-1.5 text-lg">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section aria-labelledby="roles-title" className="relative isolate overflow-hidden text-white">
        <Photo id="nw-dignitaries" lang={lang} position="50% 40%" sizes="100vw" decorative className="absolute inset-0 -z-20 size-full" />
        <div className="grain absolute inset-0 -z-10 bg-brown/[0.92]" />
        <div className="wrap section">
          <h2 id="roles-title" className="display-2 text-center">
            {t('Who does what', 'Qui fait quoi')}
          </h2>
          <p className="lead mx-auto mt-4 max-w-[40ch] text-center text-white/85">
            {t('Each regional community works the same way.', 'Chaque communauté régionale fonctionne de la même façon.')}
          </p>
          <ol className="mt-12 grid sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {roles.map((r, i) => (
              <li key={r.name} className="border-white/30 py-7 max-sm:border-t sm:px-7 sm:py-4 sm:[&:nth-child(n+3)]:max-lg:mt-8 lg:border-l lg:first:border-l-0 lg:first:pl-0">
                <span className="grid size-11 place-items-center rounded-full border-2 border-sand font-display text-lg font-semibold text-sand">{i + 1}</span>
                <h3 className="mt-5 font-display text-[1.6rem] font-semibold leading-tight">{r.name}</h3>
                <p className="mt-2 max-w-[28ch] text-lg text-white/85">{r.who}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="values-title" className="grain bg-ash py-[clamp(4rem,7vw,7rem)]">
        <div className="wrap">
          <h2 id="values-title" className="display-3 text-center">
            {t('What guides us', 'Ce qui nous guide')}
          </h2>
          <ul className="mt-9 grid grid-cols-2 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
            {values.map((v, i) => (
              <li key={v} className={`flex flex-col items-center gap-4 text-center lg:border-l lg:border-ink/15 lg:first:border-l-0 ${i === 4 ? 'max-sm:col-span-2' : ''}`}>
                <svg viewBox="0 0 40 40" className="size-9" aria-hidden="true">
                  <path d="M20 1 39 20 20 39 1 20Z" fill="var(--leaf)" />
                  <path d="M20 12 28 20 20 28 12 20Z" fill="var(--brown)" />
                </svg>
                <span className="font-display text-[clamp(1.4rem,2vw,1.9rem)] font-semibold leading-tight">{v}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="story-title" className="section overflow-hidden">
        <div className="wrap">
          <h2 id="story-title" className="display-2 lg:text-center">
            {t('The story so far', 'Notre parcours')}
          </h2>
          <ol className="relative mt-12 lg:mt-20">
            <span className="absolute bottom-0 left-[0.55rem] top-2 w-[3px] rounded-full bg-mint lg:left-1/2 lg:-translate-x-1/2" aria-hidden="true" />
            {milestones.map((m, i) => {
              const left = i % 2 === 0
              return (
                <li key={i} className="relative grid pb-12 pl-10 last:pb-0 lg:grid-cols-2 lg:gap-x-24 lg:pb-16 lg:pl-0">
                  <span className="absolute left-0 top-1 size-[1.35rem] rotate-45 rounded-[3px] border-[3px] border-white bg-leaf shadow-[0_0_0_3px_var(--mint)] lg:left-1/2 lg:top-2 lg:-translate-x-1/2" aria-hidden="true" />
                  <p className={`font-display text-[clamp(1.75rem,2.6vw,2.6rem)] font-semibold leading-none text-forest ${left ? 'lg:col-start-2 lg:row-start-1' : 'lg:text-right'}`}>{m.year}</p>
                  <div className={`mt-4 max-w-[34rem] lg:row-start-1 lg:mt-0 ${left ? 'lg:col-start-1 lg:justify-self-end lg:text-right' : 'lg:col-start-2'}`}>
                    <div className="overflow-hidden rounded-[1.5rem]">
                      <Photo id={m.photo} lang={lang} position={m.position} sizes="(min-width: 64rem) 34rem, 90vw" className="aspect-[16/10] w-full" />
                    </div>
                    <p className="mt-4 text-lg">{m.text}</p>
                  </div>
                </li>
              )
            })}
          </ol>
          <p className="mt-14 flex flex-wrap gap-3 lg:justify-center">
            <Link href={localHref(lang, '/get-involved')} className="btn btn-brown">
              {t('Be part of it', 'Participer')}
            </Link>
            <Link href={localHref(lang, '/regions')} className="btn btn-line">
              {t('Meet the two communities', 'Découvrir les deux communautés')}
            </Link>
          </p>
        </div>
      </section>
    </>
  )
}

/** From the whole initiative down to the two communities: three countries, one platform, two regions. */
function Zoom({ lang }: { lang: Lang }) {
  const t = translator(lang)
  const countries = [
    { name: 'Kenya', here: false },
    { name: 'Malawi', here: false },
    { name: t('Cameroon', 'Cameroun'), here: true },
  ]
  const communities = [
    { name: t('Northwest', 'Nord-Ouest'), where: t('Bamenda, since November 2025', 'Bamenda, depuis novembre 2025'), dot: 'bg-leaf' },
    { name: 'Centre', where: t('Yaoundé, since 2025', 'Yaoundé, depuis 2025'), dot: 'bg-brown' },
  ]
  const arrow = (
    <span className="grid place-items-center text-forest max-lg:py-1" aria-hidden="true">
      <ChevronRight className="size-8 max-lg:rotate-90" strokeWidth={2} />
    </span>
  )
  return (
    <div className="mt-12 grid gap-3 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-4">
      <div className="flex flex-col rounded-[1.75rem] bg-mist p-7 lg:p-9">
        <h3 className="font-display text-[1.35rem] font-semibold">Unlocking Data</h3>
        <p className="text-mute">{t('Three countries', 'Trois pays')}</p>
        <ul className="my-auto space-y-2.5 pt-7 font-display text-lg font-semibold">
          {countries.map((c) => (
            <li key={c.name} className={`flex items-center gap-3 rounded-full px-5 py-3 ${c.here ? 'bg-forest text-white' : 'bg-white text-ink'}`}>
              <span className={`size-2.5 rotate-45 ${c.here ? 'bg-sand' : 'bg-leaf'}`} aria-hidden="true" />
              {c.name}
              {c.here ? <span className="ml-auto text-base font-medium text-white">{t('this platform', 'cette plateforme')}</span> : null}
            </li>
          ))}
        </ul>
      </div>
      {arrow}
      <div className="flex flex-col rounded-[1.75rem] bg-mist p-7 lg:p-9">
        <h3 className="font-display text-[1.35rem] font-semibold">{t('Cameroon', 'Cameroun')}</h3>
        <p className="text-mute">{t('Two regions so far', 'Deux régions pour l’instant')}</p>
        <svg viewBox={`-8 -8 ${mapSize.width + 16} ${mapSize.height + 16}`} className="mx-auto mt-4 h-[15rem] w-auto lg:h-[17.5rem]" role="img" aria-label={t('Map of Cameroon with the Northwest and Centre regions marked', 'Carte du Cameroun où sont marquées les régions du Nord-Ouest et du Centre')}>
          {regionShapes.map((r) => (
            <path
              key={r.id}
              d={r.d}
              fill={r.id === 'northwest' ? 'var(--leaf)' : r.id === 'centre' ? 'var(--brown)' : 'var(--mint)'}
              stroke="var(--mist)"
              strokeWidth="6"
              strokeLinejoin="round"
            />
          ))}
          {[cities.bamenda, cities.yaounde].map((c) => (
            <circle key={c.name} cx={c.at[0]} cy={c.at[1]} r="15" fill="var(--ink)" stroke="#fff" strokeWidth="6" />
          ))}
        </svg>
      </div>
      {arrow}
      <div className="flex flex-col rounded-[1.75rem] bg-mist p-7 lg:p-9">
        <h3 className="font-display text-[1.35rem] font-semibold">{t('Two communities', 'Deux communautés')}</h3>
        <p className="text-mute">{t('Where people meet and work', 'Là où l’on se réunit et travaille')}</p>
        <ul className="my-auto space-y-3 pt-7">
          {communities.map((c) => (
            <li key={c.name} className="flex items-start gap-4 rounded-[1.25rem] bg-white px-5 py-4">
              <span className={`mt-1.5 size-4 shrink-0 rounded-full ${c.dot}`} aria-hidden="true" />
              <span>
                <span className="block font-display text-lg font-semibold">{c.name}</span>
                <span className="block text-mute">{c.where}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
