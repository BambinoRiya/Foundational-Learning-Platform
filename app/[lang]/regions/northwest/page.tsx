import Link from 'next/link'
import { RatingKey, RegionRatings } from '@/components/site/evidence-ratings'
import { PageHero } from '@/components/site/page-hero'
import { PdfReader } from '@/components/site/pdf-reader'
import { QuestionExplorer } from '@/components/site/question-explorer'
import { Shelf } from '@/components/site/shelf'
import { FilmScreen } from '@/components/site/video'
import { northwestQuestions } from '@/lib/content/agenda'
import { coverPath, getPublication, pdfPath, publications } from '@/lib/content/publications'
import { localHref, translator, type Lang } from '@/lib/i18n'
import { pageMetadata } from '@/lib/metadata'
import { films } from '@/lib/site'

type Props = { params: Promise<{ lang: Lang }> }

export async function generateMetadata({ params }: Props) {
  const { lang } = await params
  return pageMetadata(
    lang,
    '/regions/northwest',
    { en: 'Northwest', fr: 'Nord-Ouest' },
    {
      en: 'The Northwest community of practice started in Bamenda in November 2025. Its eight research questions and the learning agenda.',
      fr: 'La communauté du Nord-Ouest a démarré à Bamenda en novembre 2025. Ses huit questions de recherche et le programme d’apprentissage.',
    },
  )
}

export default async function NorthwestPage({ params }: Props) {
  const { lang } = await params
  const t = translator(lang)
  const agenda = getPublication('northwest-learning-agenda')!
  const protocols = publications.filter((p) => p.kind === 'protocol')

  return (
    <>
      <PageHero
        lang={lang}
        tone="forest"
        photo="nw-groupwork"
        position="50% 45%"
        title={t('Northwest', 'Nord-Ouest')}
        lead={t(
          'Conflict has closed schools and scattered data here. Since November 2025 this community has been putting the pieces back together.',
          'Ici, le conflit a fermé des écoles et dispersé les données. Depuis novembre 2025, cette communauté rassemble les morceaux.',
        )}
      >
        <Link href="#agenda" className="btn btn-white">
          {t('Read the agenda', 'Lire le programme')}
        </Link>
        <Link href={localHref(lang, '/get-involved')} className="btn btn-line">
          {t('Join', 'Rejoindre')}
        </Link>
      </PageHero>

      <section className="grain section bg-ash" aria-labelledby="questions-title">
        <div className="wrap">
          <h2 id="questions-title" className="display-2 max-w-[18ch]">
            {t('Eight questions the region wants answered', 'Huit questions que se pose la région')}
          </h2>
          <div className="mt-10 lg:mt-14">
            <QuestionExplorer items={northwestQuestions.map((q) => ({ icon: q.icon, label: t(q.label), questions: [t(q.question)] }))} />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="evidence-title">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
            <h2 id="evidence-title" className="display-2 max-w-[16ch]">
              {t('How solid is the evidence here?', 'Les données probantes sont-elles solides ici ?')}
            </h2>
            <RatingKey lang={lang} />
          </div>
          <div className="mt-12 lg:mt-16">
            <RegionRatings lang={lang} region="northwest" />
          </div>
          <p className="mt-12">
            <Link href={`${localHref(lang, '/evidence-hub')}#evidence-rush`} className="link">
              {t('How these ratings were made', 'Comment ces évaluations ont été faites')}
            </Link>
          </p>
        </div>
      </section>

      <section className="grain section bg-brown text-white" aria-labelledby="video-title">
        <div className="wrap grid items-center gap-x-16 gap-y-8 lg:grid-cols-[1fr_2fr]">
          <h2 id="video-title" className="display-2">
            {t('Watch how it started', 'Revivez le lancement')}
          </h2>
          <FilmScreen film={films[0]} lang={lang} />
        </div>
      </section>

      <section id="agenda" className="grain bg-ash py-[var(--section)]" aria-labelledby="agenda-title">
        <div className="mx-auto w-full max-w-[96rem] px-2 sm:px-[var(--gutter)]">
          <h2 id="agenda-title" className="display-2 mb-8 px-3 sm:px-0 lg:mb-12">
            {t('The learning agenda', 'Le programme d’apprentissage')}
          </h2>
          <PdfReader lang={lang} file={pdfPath(agenda)} title={agenda.title} pages={agenda.pages} cover={coverPath(agenda)} coverHeight={agenda.coverHeight} />
        </div>
      </section>

      <section className="overflow-hidden pt-[var(--section)]" aria-labelledby="groups-title">
        <div className="wrap grid grid-cols-[minmax(0,1fr)] items-end gap-x-12 gap-y-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:pr-0">
          <div className="lg:pb-28">
            <h2 id="groups-title" className="display-2">
              {t('Three groups are already at work', 'Trois groupes sont déjà à l’œuvre')}
            </h2>
            <p className="lead mt-5 max-w-[34ch]">{t('Each has published the plan for its review.', 'Chacun a publié le plan de sa revue.')}</p>
          </div>
          <div className="-mx-[var(--gutter)] lg:mx-0">
            <Shelf lang={lang} items={protocols} />
          </div>
        </div>
      </section>
    </>
  )
}
