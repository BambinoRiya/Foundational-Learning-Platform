import type { Metadata } from 'next'
import { body, digits, heading } from '@/components/site/fonts'
import './globals.css'

export const metadata: Metadata = {
  title: 'Page not found | Page introuvable',
  icons: { icon: '/icon.svg' },
}

/** Shown for any address that does not exist, so it has to speak both languages. */
export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable} ${digits.variable}`}>
      <body>
        <main className="grain relative grid min-h-dvh overflow-hidden bg-brown text-white">
          <div className="ndop-field absolute inset-0 text-mint/20" aria-hidden="true" />
          <div className="wrap relative grid content-center gap-x-16 gap-y-14 py-16 lg:grid-cols-2">
            <div>
              <h1 className="display-1">This page is not here</h1>
              <p className="mt-8 flex flex-wrap gap-3">
                {/* A full page load: this page has its own root layout. */}
                <a href="/" className="btn btn-green">
                  Go to the homepage
                </a>
                <a href="/reports" className="btn btn-line bg-brown">
                  Open the library
                </a>
              </p>
            </div>
            <div lang="fr">
              <p className="display-1">Cette page n’existe pas</p>
              <p className="mt-8 flex flex-wrap gap-3">
                <a href="/fr" className="btn btn-green">
                  Aller à l’accueil
                </a>
                <a href="/fr/reports" className="btn btn-line bg-brown">
                  Voir les publications
                </a>
              </p>
            </div>
          </div>
        </main>
      </body>
    </html>
  )
}
