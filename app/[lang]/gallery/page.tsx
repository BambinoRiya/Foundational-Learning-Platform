import { PageHero } from '@/components/site/page-hero'
import { PhotoWall } from '@/components/site/photo-wall'
import { FilmRoom } from '@/components/site/video'
import { translator, type Lang } from '@/lib/i18n'
import { pageMetadata } from '@/lib/metadata'
import { films } from '@/lib/site'

type Props = { params: Promise<{ lang: Lang }> }

export async function generateMetadata({ params }: Props) {
  const { lang } = await params
  return pageMetadata(
    lang,
    '/gallery',
    { en: 'Gallery', fr: 'Galerie' },
    {
      en: 'Photos and videos of the communities of practice at work in Bamenda and Yaoundé.',
      fr: 'Photos et vidéos des communautés de pratique au travail à Bamenda et à Yaoundé.',
    },
  )
}

export default async function GalleryPage({ params }: Props) {
  const { lang } = await params
  const t = translator(lang)
  return (
    <>
      <PageHero
        lang={lang}
        tone="soil"
        layout="center"
        title={t('The people behind the data', 'Les visages derrière les données')}
        lead={t('Bamenda and Yaoundé, in photos and on film.', 'Bamenda et Yaoundé, en photos et en vidéo.')}
      >
        <a href="#photos" className="btn btn-green">
          {t('See the photos', 'Voir les photos')}
        </a>
        <a href="#films" className="btn btn-line">
          {t('Watch the films', 'Voir les films')}
        </a>
      </PageHero>

      <section id="photos" className="grain scroll-mt-20 bg-ash py-[var(--section)]" aria-labelledby="photos-title">
        <div className="mx-auto w-full max-w-[120rem] px-2 sm:px-[var(--gutter)]">
          <h2 id="photos-title" className="display-2 mb-7 px-2 sm:px-0 lg:mb-9">
            {t('Photos', 'Photos')}
          </h2>
          <PhotoWall lang={lang} />
        </div>
      </section>

      <section id="films" className="grain section scroll-mt-20 bg-brown text-white" aria-labelledby="videos-title">
        <div className="wrap">
          <FilmRoom films={films} lang={lang}>
            <h2 id="videos-title" className="display-2">
              {t('Films', 'Films')}
            </h2>
            <p className="lead mt-5 max-w-[28ch]">{t('The launch in Bamenda, and the first training.', 'Le lancement à Bamenda et la première formation.')}</p>
          </FilmRoom>
        </div>
      </section>
    </>
  )
}
