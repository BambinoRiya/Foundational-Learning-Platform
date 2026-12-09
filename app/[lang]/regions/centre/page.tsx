import Link from 'next/link'
import { RatingKey, RegionRatings } from '@/components/site/evidence-ratings'
import { DataDrawing } from '@/components/site/drawings'
import { PageHero } from '@/components/site/page-hero'
import { PdfReader } from '@/components/site/pdf-reader'
import { Photo } from '@/components/site/photo'
import { QuestionExplorer } from '@/components/site/question-explorer'
import { domains } from '@/lib/content/agenda'
import type { PhotoId } from '@/lib/content/photos'
import { coverPath, getPublication, pdfPath } from '@/lib/content/publications'
import { localHref, translator, type Lang } from '@/lib/i18n'
import { pageMetadata } from '@/lib/metadata'

type Props = { params: Promise<{ lang: Lang }> }

export async function generateMetadata({ params }: Props) {
  const { lang } = await params
  return pageMetadata(
    lang,
    '/regions/centre',
    { en: 'Centre', fr: 'Centre' },
    {
      en: 'The Centre community of practice started in Yaoundé in 2025. Its six learning domains, the evidence behind them and the learning agenda.',
      fr: 'La communauté du Centre a démarré à Yaoundé en 2025. Ses six domaines d’apprentissage, les données probantes et le programme d’apprentissage.',
    },
  )
}

const people: { id: PhotoId; position: string }[] = [
  { id: 'ce-27', position: '52% 40%' },
  { id: 'ce-22', position: '64% 40%' },
  { id: 'ce-19', position: '22% 50%' },
  { id: 'ce-16', position: '78% 40%' },
  { id: 'ce-07', position: '68% 40%' },
]

export default async function CentrePage({ params }: Props) {
  const { lang } = await params
  const t = translator(lang)
  const agenda = getPublication('centre-learning-agenda')!
  const report = getPublication('centre-inaugural-report')!

  return (
    <>
      <PageHero
        lang={lang}
        tone="brown"
        photo="ce-41"
        position="25% 50%"
        title={t('Centre', 'Centre')}
        lead={t('In Yaoundé, close to where policy is made, this community makes evidence part of everyday decisions.', 'À Yaoundé, au plus près des décideurs, cette communauté ancre les preuves dans les décisions de tous les jours.')}
      >
        <Link href="#agenda" className="btn btn-green">
          {t('Read the agenda', 'Lire le programme')}
        </Link>
        <Link href={localHref(lang, '/get-involved')} className="btn btn-line">
          {t('Join', 'Rejoindre')}
        </Link>
      </PageHero>

      <section className="grain section bg-ash" aria-labelledby="domains-title">
        <div className="wrap">
          <h2 id="domains-title" className="display-2 max-w-[18ch]">
            {t('Six areas the region is studying', 'Six domaines étudiés par la région')}
          </h2>
          <div className="mt-10 lg:mt-14">
            <QuestionExplorer items={domains.map((d) => ({ icon: d.icon, label: t(d.name), questions: d.questions.map((q) => t(q)) }))} />
          </div>
        </div>
      </section>

      <section className="overflow-hidden" aria-labelledby="people-title">
        <div className="scroll-x flex snap-x lg:grid lg:grid-cols-5" role="group" aria-label={t('Members of the Centre community', 'Membres de la communauté du Centre')} tabIndex={0}>
          {people.map((p) => (
            <Photo key={p.id} id={p.id} lang={lang} position={p.position} sizes="(min-width: 64rem) 20vw, 60vw" className="h-[24rem] w-[64vw] max-w-none shrink-0 snap-center sm:w-[38vw] lg:h-[min(36rem,46vw)] lg:w-full" />
          ))}
        </div>
        <div className="grain bg-pine text-white">
          <div className="wrap grid items-center gap-x-[6vw] gap-y-12 py-[var(--section)] lg:grid-cols-[1.3fr_1fr]">
            <div>
              <h2 id="people-title" className="display-2 max-w-[16ch]">
                {t('A permanent table, not another survey', 'Une table permanente, pas une enquête de plus')}
              </h2>
              <p className="lead mt-6 max-w-[44ch]">
                {t('The data already exist. Members from the Ministry, schools, councils, NGOs and universities meet to read them together and act.', 'Les données existent déjà. Ministère, écoles, communes, ONG et universités se réunissent pour les lire ensemble et agir.')}
              </p>
            </div>
            <DataDrawing className="mx-auto w-full max-w-[30rem] [--leaf:var(--brown)]" />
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
            <RegionRatings lang={lang} region="centre" />
          </div>
          <p className="mt-12">
            <Link href={`${localHref(lang, '/evidence-hub')}#evidence-rush`} className="link">
              {t('How these ratings were made', 'Comment ces évaluations ont été faites')}
            </Link>
          </p>
        </div>
      </section>

      <section id="agenda" className="grain bg-ash py-[var(--section)]" aria-labelledby="agenda-title">
        <div className="mx-auto w-full max-w-[96rem] px-2 sm:px-[var(--gutter)]">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-6 px-3 sm:px-0 lg:mb-12">
            <h2 id="agenda-title" className="display-2">
              {t('The learning agenda', 'Le programme d’apprentissage')}
            </h2>
            <Link href={localHref(lang, `/reports/${report.slug}`)} className="btn btn-line">
              {t('Read the inaugural report', 'Lire le rapport inaugural')}
            </Link>
          </div>
          <PdfReader lang={lang} file={pdfPath(agenda)} title={agenda.title} pages={agenda.pages} cover={coverPath(agenda)} coverHeight={agenda.coverHeight} />
        </div>
      </section>
    </>
  )
}
