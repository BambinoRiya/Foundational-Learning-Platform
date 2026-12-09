import type { Metadata, Viewport } from 'next'
import { notFound } from 'next/navigation'
import { Analytics } from '@vercel/analytics/next'
import { Footer } from '@/components/site/footer'
import { body, digits, heading } from '@/components/site/fonts'
import { Header } from '@/components/site/header'
import { ShapeDefs } from '@/components/site/shapes'
import { isLang, langs, translator } from '@/lib/i18n'
import { siteName } from '@/lib/site'
import '../globals.css'

export const dynamicParams = false
export const generateStaticParams = () => langs.map((lang) => ({ lang }))

export const viewport: Viewport = { themeColor: '#ffffff', colorScheme: 'light' }

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  if (!isLang(lang)) return {}
  const t = translator(lang)
  return {
    title: { default: `${t(siteName)}, ${t('Cameroon', 'Cameroun')}`, template: `%s | ${t('Foundational Learning Cameroon', 'Apprentissage fondamental Cameroun')}` },
    icons: { icon: '/icon.svg', apple: '/apple-icon.png' },
  }
}

export default async function RootLayout({ children, params }: Props) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  const t = translator(lang)

  return (
    <html lang={lang} className={`${heading.variable} ${body.variable} ${digits.variable}`} data-scroll-behavior="smooth">
      <body>
        <a href="#content" className="btn btn-green sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:px-[1.6rem] focus:py-[0.7rem]">
          {t('Skip to content', 'Aller au contenu')}
        </a>
        <ShapeDefs />
        <Header lang={lang} />
        <main id="content" tabIndex={-1} className="outline-none focus-visible:shadow-none">
          {children}
        </main>
        <Footer lang={lang} />
        <Analytics />
      </body>
    </html>
  )
}
