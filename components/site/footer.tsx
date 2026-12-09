import Link from 'next/link'
import { Mail, MapPin } from 'lucide-react'
import { localHref, translator, type Lang } from '@/lib/i18n'
import { contactEmail, joinLabel, navItems, partnerLinks, socialLinks } from '@/lib/site'
import { Mark } from './header'
import { MotionSwitch } from './motion-switch'

const socialIcons: Record<string, string> = {
  YouTube: 'M23 7.2A3 3 0 0 0 20.9 5C19 4.500 12 4.500 12 4.500S5 4.500 3.100 5A3 3 0 0 0 1 7.200C.5 9 .5 12 .5 12S.5 15 1 16.800A3 3 0 0 0 3.100 19C5 19.500 12 19.500 12 19.500S19 19.500 20.900 19A3 3 0 0 0 23 16.800C23.500 15 23.500 12 23.500 12S23.500 9 23 7.200ZM9.700 15.300V8.700L15.500 12Z',
  Instagram:
    'M7.500 2H16.500A5.500 5.500 0 0 1 22 7.500V16.500A5.500 5.500 0 0 1 16.500 22H7.500A5.500 5.500 0 0 1 2 16.500V7.500A5.500 5.500 0 0 1 7.500 2ZM7.500 4A3.500 3.500 0 0 0 4 7.500V16.500A3.500 3.500 0 0 0 7.500 20H16.500A3.500 3.500 0 0 0 20 16.500V7.500A3.500 3.500 0 0 0 16.500 4ZM12 7A5 5 0 1 1 12 17A5 5 0 1 1 12 7ZM12 9A3 3 0 1 0 12 15A3 3 0 1 0 12 9ZM17.300 5.400A1.250 1.250 0 1 1 17.300 7.900A1.250 1.250 0 1 1 17.300 5.400Z',
  X: 'M18.200 2.500H21.500L14.300 10.700L22.800 21.500H16.200L11 14.700L5.100 21.500H1.800L9.500 12.700L1.400 2.500H8.200L12.900 8.700ZM17 19.500H18.800L7.100 4.400H5.100Z',
}

/** Three clean columns on indigo, with the community's photos faded into the background. */
export function Footer({ lang }: { lang: Lang }) {
  const t = translator(lang)
  const links = [{ href: '/', label: { en: 'Home', fr: 'Accueil' } }, ...navItems, { href: '/get-involved', label: joinLabel }]
  const logos = [
    { name: 'MINEDUB', src: '/logos/minedub.webp', url: partnerLinks.minedub, w: 562, h: 600, size: 'h-14' },
    { name: 'eBASE Africa', src: '/logos/ebase.svg', url: partnerLinks.ebase, w: 1000, h: 387, size: 'h-8' },
    { name: 'Unlocking Data', src: '/logos/unlocking-data.webp', url: partnerLinks.unlockingData, w: 827, h: 600, size: 'h-12' },
  ]
  const column = 'border-white/35 max-lg:border-t max-lg:pt-10 lg:border-l lg:pl-10 2xl:pl-20'

  return (
    <footer className="no-print relative isolate overflow-hidden bg-forest text-white">
      <div className="footer-photos absolute inset-0 -z-10" aria-hidden="true" />
      <div className="bg-brown" aria-hidden="true">
        <div className="ndop-band text-sand" />
      </div>

      <div className="wrap grid gap-y-10 py-14 sm:grid-cols-2 sm:max-lg:pb-16 lg:grid-cols-[1.2fr_1.1fr_1.1fr] lg:py-24">
        <div className="sm:max-lg:col-span-2 lg:pr-10">
          <Link href={localHref(lang, '/')} className="inline-flex items-center gap-4 rounded-lg">
            <span className="grid size-[4.5rem] shrink-0 place-items-center rounded-full bg-white">
              <Mark className="size-12" />
            </span>
            <span className="font-display leading-[1.08]">
              <span className="block text-2xl font-extrabold tracking-tight">{t('Foundational Learning', 'Apprentissage fondamental')}</span>
              <span className="mt-1 block text-lg font-medium">{t('Data and Evidence, Cameroon', 'Données probantes, Cameroun')}</span>
              <span className="sr-only">, {t('home', 'accueil')}</span>
            </span>
          </Link>
          <p className="mt-7 max-w-[36ch] text-lg leading-relaxed">
            {t('Led by the Ministry of Basic Education, so that every child learns to read, write and count.', 'Sous l’égide du ministère de l’Éducation de base, pour que chaque enfant sache lire, écrire et compter.')}
          </p>
          <ul className="mt-7 flex gap-3">
            {socialLinks.map((s) => (
              <li key={s.name}>
                <a href={s.url} rel="noopener" aria-label={s.name} className="grid size-12 place-items-center rounded-full bg-white text-forest transition-colors duration-200 hover:bg-sand hover:text-ink">
                  <svg viewBox="0 0 24 24" className="size-[1.35rem]" fill="currentColor" fillRule="evenodd" aria-hidden="true">
                    <path d={socialIcons[s.name]} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label={t('Footer', 'Pied de page')} className={column}>
          <h2 className="font-display text-2xl font-bold">{t('Explore', 'Explorer')}</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 lg:grid-cols-1 xl:grid-cols-2">
            {links.map((item) => (
              <li key={item.href}>
                <Link href={localHref(lang, item.href)} className="inline-block rounded-md py-2 text-lg font-medium decoration-sand decoration-2 underline-offset-8 hover:underline">
                  {t(item.label)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={column}>
          <h2 className="font-display text-2xl font-bold">{t('Contact us', 'Nous contacter')}</h2>
          <address className="mt-5 space-y-4 text-lg not-italic leading-snug">
            <p className="flex gap-3.5">
              <MapPin className="mt-0.5 size-6 shrink-0 text-sand" aria-hidden="true" />
              <span>
                eBASE Africa
                <br />
                {t('Bamenda and Yaoundé, Cameroon', 'Bamenda et Yaoundé, Cameroun')}
              </span>
            </p>
            <a href={`mailto:${contactEmail}`} className="flex gap-3.5 rounded-md decoration-sand decoration-2 underline-offset-8 hover:underline">
              <Mail className="mt-0.5 size-6 shrink-0 text-sand" aria-hidden="true" />
              <span className="min-w-0 [overflow-wrap:anywhere]">{contactEmail}</span>
            </a>
          </address>
          <MotionSwitch lang={lang} />
        </div>
      </div>

      <div className="bg-white text-ink">
        <div className="wrap flex flex-col gap-x-10 gap-y-4 py-5 sm:flex-row sm:items-center sm:justify-between">
          <ul className="flex shrink-0 items-center gap-8 sm:gap-10">
            {logos.map((l) => (
              <li key={l.name}>
                <a href={l.url} rel="noopener" className="block rounded-lg">
                  <img src={l.src} alt={l.name} width={l.w} height={l.h} loading="lazy" className={`${l.size} w-auto`} />
                </a>
              </li>
            ))}
          </ul>
          <p className="max-w-[58ch] text-balance text-[0.95rem] leading-relaxed text-mute sm:text-right">
            {t('Part of the Unlocking Data Initiative, supported by GPE KIX and IDRC.', 'Dans le cadre de l’Initiative Unlocking Data, avec l’appui de GPE KIX et du CRDI.')}
          </p>
        </div>
      </div>
    </footer>
  )
}
