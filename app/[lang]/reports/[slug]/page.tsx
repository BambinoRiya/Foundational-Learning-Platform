import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PdfReader } from '@/components/site/pdf-reader'
import { Shelf } from '@/components/site/shelf'
import { coverPath, getPublication, kindNames, pdfPath, publications } from '@/lib/content/publications'
import { langs, localHref, translator, type Lang } from '@/lib/i18n'
import { pageMetadata } from '@/lib/metadata'

type Props = { params: Promise<{ lang: Lang; slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => langs.flatMap((lang) => publications.map((p) => ({ lang, slug: p.slug })))

export async function generateMetadata({ params }: Props) {
  const { lang, slug } = await params
  const p = getPublication(slug)
  return p ? pageMetadata(lang, `/reports/${slug}`, p.name, p.summary) : {}
}

export default async function PublicationPage({ params }: Props) {
  const { lang, slug } = await params
  const p = getPublication(slug)
  if (!p) notFound()
  const t = translator(lang)

  // Same kind first, then the rest of the library in order.
  const others = publications.filter((o) => o.slug !== slug)
  const next = [...others.filter((o) => o.kind === p.kind), ...others.filter((o) => o.kind !== p.kind)].slice(0, 5)

  return (
    <>
      <section className="grain overflow-hidden bg-forest text-white">
        <div className="wrap grid items-end gap-x-16 pt-10 sm:grid-cols-[1fr_auto] lg:pt-14">
          <div className="pb-10 lg:pb-16">
            <Link href={localHref(lang, '/reports')} className="link font-display">
              {t('Library', 'Publications')}
            </Link>
            <h1 className="display-2 mt-6 max-w-[18ch]">{t(p.name)}</h1>
            <p className="lead mt-5 max-w-[44ch]">{t(p.summary)}</p>
            <ul className="mt-7 flex flex-wrap gap-2 font-display font-semibold text-ink">
              {[t(kindNames[p.kind]), p.date ? t(p.date) : '', t(`${p.pages} pages`, `${p.pages} pages`), p.language === 'en' ? t('In English', 'En anglais') : t('In French', 'En français')]
                .filter(Boolean)
                .map((fact) => (
                  <li key={fact} className="rounded-full bg-mint px-4 py-2">
                    {fact}
                  </li>
                ))}
            </ul>
          </div>
          <div className="relative hidden w-[clamp(13rem,24vw,24rem)] self-end sm:block" aria-hidden="true">
            <div className="ndop-field absolute -left-16 bottom-0 top-10 w-[130%] text-mint/60" />
            <img src={coverPath(p)} alt="" width={720} height={p.coverHeight} className="relative h-auto w-full rounded-t-lg shadow-2xl" />
          </div>
        </div>
        <div className="ndop-band text-sand [--band:1.6rem] sm:[--band:2rem]" aria-hidden="true" />
      </section>

      <section className="grain bg-ash py-6 sm:py-12 lg:py-16">
        <div className="mx-auto w-full max-w-[96rem] px-2 sm:px-[var(--gutter)]">
          <PdfReader lang={lang} file={pdfPath(p)} title={p.title} pages={p.pages} cover={coverPath(p)} coverHeight={p.coverHeight} />
        </div>
      </section>

      <section className="pt-[var(--section)]">
        <h2 className="display-2 wrap pb-4">{t('Read next', 'À lire ensuite')}</h2>
        <Shelf lang={lang} items={next} />
      </section>
    </>
  )
}
