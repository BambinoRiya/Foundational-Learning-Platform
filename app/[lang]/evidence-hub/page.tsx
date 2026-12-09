import Link from 'next/link'
import { RushDrawing } from '@/components/site/drawings'
import { RatingKey, RatingTable } from '@/components/site/evidence-ratings'
import { GapMap } from '@/components/site/gap-map'
import { PageHero } from '@/components/site/page-hero'
import { Shelf } from '@/components/site/shelf'
import { getPublication } from '@/lib/content/publications'
import { localHref, translator, type Lang } from '@/lib/i18n'
import { pageMetadata } from '@/lib/metadata'

type Props = { params: Promise<{ lang: Lang }> }

export async function generateMetadata({ params }: Props) {
  const { lang } = await params
  return pageMetadata(
    lang,
    '/evidence-hub',
    { en: 'Evidence', fr: 'Données probantes' },
    {
      en: 'The interactive evidence gap map for foundational learning in Cameroon, and how strong the evidence is in the Northwest and the Centre.',
      fr: 'La carte interactive des données probantes sur l’apprentissage fondamental au Cameroun, et leur solidité dans le Nord-Ouest et le Centre.',
    },
  )
}

const reading = ['evidence-gap-map-report', 'cross-country-analysis', 'policy-brief', 'protocol-data-sharing', 'protocol-teaching-in-emergencies', 'protocol-vulnerable-children']

export default async function EvidencePage({ params }: Props) {
  const { lang } = await params
  const t = translator(lang)

  return (
    <>
      <PageHero
        lang={lang}
        tone="forest"
        photo="ce-34"
        position="72% 50%"
        title={t('What we know, and what we don’t', 'Ce que l’on sait, et ce que l’on ignore')}
        lead={t('See where research on foundational learning in Cameroon is rich, and where nobody has looked yet.', 'Voyez où la recherche sur l’apprentissage fondamental au Cameroun est riche, et où personne n’a encore regardé.')}
      >
        <Link href="#map" className="btn btn-white">
          {t('Open the map', 'Ouvrir la carte')}
        </Link>
        <Link href="#evidence-rush" className="btn btn-line">
          {t('Compare the regions', 'Comparer les régions')}
        </Link>
      </PageHero>

      <section id="map" className="grain section bg-forest text-white">
        <div className="mx-auto w-full max-w-[120rem] px-3 sm:px-[var(--gutter)]">
          <GapMap lang={lang} wide title={t('Every bubble is a group of studies', 'Chaque bulle regroupe des études')}>
            <Link href={localHref(lang, '/reports/evidence-gap-map-report')} className="btn btn-white">
              {t('Read the report', 'Lire le rapport')}
            </Link>
          </GapMap>
        </div>
      </section>

      <section id="evidence-rush" className="grain section bg-ash" aria-labelledby="rush-title">
        <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-x-[5vw] gap-y-12 lg:grid-cols-[1fr_1.7fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="rush-title" className="display-2">
              {t('No area is strong yet', 'Aucun domaine n’est encore solide')}
            </h2>
            <p className="lead mt-6 max-w-[36ch]">
              {t('In an Evidence Rush, members race through what is known on each topic and rate it.', 'Lors d’un Evidence Rush, les membres passent en revue ce que l’on sait sur chaque sujet et l’évaluent.')}
            </p>
            <RushDrawing className="mt-10 w-full max-w-[20rem]" />
          </div>
          <div>
            <RatingTable lang={lang} />
            <div className="mt-8 flex flex-wrap items-center justify-between gap-x-12 gap-y-5">
              <RatingKey lang={lang} />
              <p className="max-w-[46ch]">
                {t('Members’ own ratings from the launch workshops. They are a guide, not a full review of all research.', 'Évaluations des membres lors des ateliers de lancement. Elles donnent une indication, pas une revue complète de la recherche.')}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="overflow-hidden pt-[var(--section)]" aria-labelledby="reading-title">
        <div className="wrap flex flex-wrap items-end justify-between gap-6 pb-4">
          <h2 id="reading-title" className="display-2 max-w-[16ch]">
            {t('Go deeper', 'Pour aller plus loin')}
          </h2>
          <Link href={localHref(lang, '/reports')} className="btn btn-brown">
            {t('All publications', 'Toutes les publications')}
          </Link>
        </div>
        <Shelf lang={lang} items={reading.map((slug) => getPublication(slug)!)} />
      </section>
    </>
  )
}
