import Link from 'next/link'
import { Handshake, Mail, Search } from 'lucide-react'
import { PageHero } from '@/components/site/page-hero'
import { PasecDashboard } from '@/components/site/pasec-dashboard'
import { SourceCatalogue } from '@/components/site/source-catalogue'
import { sources } from '@/lib/content/sources'
import { translator, type Lang } from '@/lib/i18n'
import { pageMetadata } from '@/lib/metadata'
import { dataEmail } from '@/lib/site'

type Props = { params: Promise<{ lang: Lang }> }

export async function generateMetadata({ params }: Props) {
  const { lang } = await params
  return pageMetadata(
    lang,
    '/data-hub',
    { en: 'Data', fr: 'Données' },
    {
      en: 'PASEC results for Cameroon, and a searchable list of who holds which foundational learning data and how to get them.',
      fr: 'Les résultats du PASEC au Cameroun, et une liste de qui détient quelles données sur l’apprentissage fondamental et comment y accéder.',
    },
  )
}

export default async function DataPage({ params }: Props) {
  const { lang } = await params
  const t = translator(lang)

  const steps = [
    { Icon: Search, name: t('Find it', 'Trouvez'), text: t('Look for the source in the list above.', 'Repérez la source dans la liste ci-dessus.') },
    { Icon: Mail, name: t('Write to us', 'Écrivez-nous'), text: t('Say what you need and why.', 'Dites ce dont vous avez besoin et pourquoi.') },
    { Icon: Handshake, name: t('Meet the holder', 'Rencontrez le détenteur'), text: t('We introduce you and guide the agreement.', 'Nous vous mettons en relation et guidons l’accord.') },
  ]

  return (
    <>
      <PageHero
        lang={lang}
        tone="pine"
        photo="ce-23"
        position="58% 50%"
        title={t('The data behind the decisions', 'Les données derrière les décisions')}
        lead={t('What children can read and count, who holds the figures, and how you can get them.', 'Ce que les enfants savent lire et compter, qui détient les chiffres et comment les obtenir.')}
      >
        <Link href="#results" className="btn btn-white">
          {t('See the results', 'Voir les résultats')}
        </Link>
        <Link href="#sources" className="btn btn-line">
          {t('Find data', 'Trouver des données')}
        </Link>
      </PageHero>

      <section id="results" className="grain section bg-ash" aria-labelledby="results-title">
        <div className="wrap">
          <h2 id="results-title" className="display-2 mb-10 max-w-[20ch] lg:mb-14">
            {t('Can children in Cameroon read and count?', 'Les enfants du Cameroun savent-ils lire et compter ?')}
          </h2>
          <PasecDashboard lang={lang} />
        </div>
      </section>

      <section id="sources" className="section bg-mist" aria-labelledby="sources-title">
        <div className="mx-auto w-full max-w-[112rem] px-3 sm:px-[var(--gutter)]">
          <div className="mb-10 px-2 text-ink sm:px-0 lg:mb-14">
            <h2 id="sources-title" className="display-2 max-w-[16ch]">
              {t(`${sources.length} places to find data`, `${sources.length} sources de données`)}
            </h2>
          </div>
          <SourceCatalogue lang={lang} />
        </div>
      </section>

      <section className="grain section bg-sand" aria-labelledby="request-title">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <h2 id="request-title" className="display-2 max-w-[16ch]">
              {t('Need data that are not public?', 'Besoin de données non publiques ?')}
            </h2>
            <a href={`mailto:${dataEmail}?subject=${encodeURIComponent(t('Data request', 'Demande de données'))}`} className="btn btn-brown">
              <Mail className="size-5" aria-hidden="true" />
              {dataEmail}
            </a>
          </div>
          <ol className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-3 lg:gap-0">
            {steps.map(({ Icon, name, text }, i) => (
              <li
                key={name}
                className={`grain relative flex items-center gap-6 rounded-[2rem] p-8 lg:min-h-64 lg:p-10 ${['bg-white text-ink', 'bg-forest text-white', 'bg-pine text-white'][i]} ${i ? 'lg:-ml-10 lg:pl-20' : ''} lg:rounded-r-[8rem]`}
                style={{ zIndex: 3 - i }}
              >
                <Icon className="size-16 shrink-0 lg:size-20" strokeWidth={1.7} aria-hidden="true" />
                <div className="lg:pr-8">
                  <h3 className="display-3">{name}</h3>
                  <p className="mt-2 max-w-[24ch] text-lg">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
