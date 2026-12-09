import Link from 'next/link'
import { BookCards } from '@/components/site/book-cards'
import { GapMap } from '@/components/site/gap-map'
import { HeroSlider, type Slide } from '@/components/site/hero-slider'
import { NewsStrip } from '@/components/site/news-strip'
import { Partners } from '@/components/site/partners'
import { PasecDashboard } from '@/components/site/pasec-dashboard'
import { PhotoMosaic } from '@/components/site/photo-mosaic'
import { RegionExplorer } from '@/components/site/region-explorer'
import { FilmRoom } from '@/components/site/video'
import { Workstreams } from '@/components/site/workstreams'
import { getPublication } from '@/lib/content/publications'
import { localHref, translator, type Lang } from '@/lib/i18n'
import { pageMetadata } from '@/lib/metadata'
import { films } from '@/lib/site'

type Props = { params: Promise<{ lang: Lang }> }

export async function generateMetadata({ params }: Props) {
  const { lang } = await params
  return pageMetadata(lang, '/', null, {
    en: 'Data and evidence on how children aged 4 to 10 learn to read, write and count in Cameroon. Led by the Ministry of Basic Education with eBASE Africa.',
    fr: 'Données probantes sur l’apprentissage de la lecture, de l’écriture et du calcul des enfants de 4 à 10 ans au Cameroun. Une initiative du ministère de l’Éducation de base avec eBASE Africa.',
  })
}

const featured: Record<Lang, string[]> = {
  en: ['evidence-gap-map-report', 'policy-brief', 'situational-analysis', 'centre-learning-agenda'],
  fr: ['evidence-gap-map-report', 'policy-brief', 'analyse-situationnelle', 'centre-learning-agenda'],
}

export default async function HomePage({ params }: Props) {
  const { lang } = await params
  const t = translator(lang)

  const slides: Slide[] = [
    {
      tab: t('The platform', 'La plateforme'),
      title: t('Foundational learning data and evidence for Cameroon', 'Données probantes sur l’apprentissage fondamental au Cameroun'),
      lead: t('Led by the Ministry of Basic Education, so that every child learns to read, write and count.', 'Sous l’égide du ministère de l’Éducation de base, pour que chaque enfant sache lire, écrire et compter.'),
      action: t('See how it works', 'Comprendre la démarche'),
      href: localHref(lang, '/about'),
      tone: 'forest',
      film: films[0],
    },
    {
      tab: t('Explore evidence', 'Explorer les preuves'),
      title: t('See what we know, and what we don’t yet', 'Voir ce que l’on sait, et ce qu’il reste à savoir'),
      lead: t('152 studies on one interactive map.', '152 études sur une carte interactive.'),
      action: t('Explore the evidence', 'Explorer les données probantes'),
      href: localHref(lang, '/evidence-hub'),
      tone: 'forest',
      photo: 'ce-27',
      position: '72% 50%',
    },
    {
      tab: t('View data', 'Voir les données'),
      title: t('Find the data you need', 'Trouver les données utiles'),
      lead: t('Who holds it, what it covers and how to get it.', 'Qui les détient, ce qu’elles couvrent et comment les obtenir.'),
      action: t('View available data', 'Voir les données disponibles'),
      href: localHref(lang, '/data-hub'),
      tone: 'pine',
      photo: 'ce-22',
      position: '62% 40%',
    },
    {
      tab: t('Regional communities', 'Communautés régionales'),
      title: t('Two regions lead the way', 'Deux régions montrent la voie'),
      lead: t('The Northwest and the Centre each set their own questions and answer them together.', 'Le Nord-Ouest et le Centre posent leurs propres questions et y répondent ensemble.'),
      action: t('Meet the communities', 'Découvrir les communautés'),
      href: localHref(lang, '/regions'),
      tone: 'soil',
      photo: 'nw-dignitaries',
      position: '52% 50%',
    },
    {
      tab: t('Join the CoP', 'Rejoindre la CoP'),
      title: t('There is a place for you here', 'Vous avez votre place ici'),
      lead: t('Teachers, researchers, councils, NGOs and officials. Membership is open and free.', 'Enseignants, chercheurs, communes, ONG et agents de l’État. L’adhésion est ouverte et gratuite.'),
      action: t('Join the CoP', 'Rejoindre la CoP'),
      href: localHref(lang, '/get-involved'),
      tone: 'brown',
      photo: 'nw-mic',
      position: '60% 40%',
    },
  ]

  const news = [
    t('Better reading, writing and counting for children aged 4 to 10', 'Mieux lire, écrire et compter entre 4 et 10 ans'),
    t('Led by the Ministry of Basic Education', 'Sous l’égide du ministère de l’Éducation de base'),
    t('152 studies on one evidence map', '152 études sur une même carte'),
    t('Active in the Northwest and the Centre', 'Présente au Nord-Ouest et au Centre'),
    t('Open and free to join', 'Adhésion ouverte et gratuite'),
  ]

  return (
    <>
      <HeroSlider slides={slides} lang={lang} />
      <NewsStrip items={news} lang={lang} />

      <section className="grain section bg-pine text-white">
        <div className="wrap">
          <GapMap lang={lang} title={t('What do we know? See for yourself', 'Que sait-on ? À vous de voir')}>
            <Link href={localHref(lang, '/evidence-hub')} className="btn btn-white">
              {t('Explore the evidence', 'Explorer les données probantes')}
            </Link>
            <Link href={localHref(lang, '/reports/evidence-gap-map-report')} className="btn btn-line">
              {t('Read the report', 'Lire le rapport')}
            </Link>
          </GapMap>
        </div>
      </section>

      <section className="grain section bg-ash">
        <div className="wrap">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-6 lg:mb-14">
            <h2 className="display-2 max-w-[17ch]">{t('How well are children reading and counting?', 'Les enfants savent-ils lire et compter ?')}</h2>
            <Link href={localHref(lang, '/data-hub')} className="btn btn-brown">
              {t('View available data', 'Voir les données disponibles')}
            </Link>
          </div>
          <PasecDashboard lang={lang} />
        </div>
      </section>

      <Partners lang={lang} />

      <section className="grain section bg-brown text-white" aria-labelledby="film-title">
        <div className="wrap">
          <FilmRoom films={films} lang={lang}>
            <h2 id="film-title" className="display-2 max-w-[13ch]">
              {t('We use data so that every child learns', 'Des données pour que chaque enfant apprenne')}
            </h2>
            <p className="lead mt-6 max-w-[32ch]">
              {t('See the people behind it, from the launch in Bamenda to the first training.', 'Découvrez celles et ceux qui y travaillent, du lancement à Bamenda à la première formation.')}
            </p>
          </FilmRoom>
        </div>
      </section>

      <Workstreams lang={lang} />

      <section className="section overflow-hidden">
        <div className="wrap">
          <RegionExplorer lang={lang} title={t('Two regions, two communities', 'Deux régions, deux communautés')} />
        </div>
      </section>

      <section className="grain section bg-ash">
        <div className="wrap">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-6 lg:mb-14">
            <h2 className="display-2">{t('Read it here', 'À lire ici')}</h2>
            <Link href={localHref(lang, '/reports')} className="btn btn-brown">
              {t('Open the library', 'Ouvrir la bibliothèque')}
            </Link>
          </div>
          <BookCards lang={lang} items={featured[lang].map((slug) => getPublication(slug)!)} />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-6 lg:mb-14">
            <h2 className="display-2 max-w-[14ch]">{t('The people doing the work', 'Celles et ceux qui font avancer')}</h2>
            <Link href={localHref(lang, '/gallery')} className="btn btn-brown">
              {t('Open the gallery', 'Ouvrir la galerie')}
            </Link>
          </div>
          <PhotoMosaic lang={lang} />
        </div>
      </section>
    </>
  )
}
