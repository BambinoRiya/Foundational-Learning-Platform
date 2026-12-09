'use client'

import { useEffect, useId, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import { barePath, localHref, translator, type Lang } from '@/lib/i18n'
import { joinLabel, navItems, whatsappGroups } from '@/lib/site'

export function Mark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <path d="M24 1 47 24 24 47 1 24Z" fill="var(--leaf)" />
      <path d="M24 8.5 39.5 24 24 39.5 8.5 24Z" fill="none" stroke="#fff" strokeWidth="2.4" strokeDasharray="3.4 3" strokeLinecap="round" />
      <path d="M24 16 32 24 24 32 16 24Z" fill="var(--brown)" />
    </svg>
  )
}

function LanguageSwitch({ lang, path, dark = false }: { lang: Lang; path: string; dark?: boolean }) {
  const option = (code: Lang, name: string) => {
    const current = code === lang
    return (
      <Link
        href={localHref(code, path)}
        hrefLang={code}
        lang={code}
        aria-label={`${code.toUpperCase()}, ${name}`}
        aria-current={current ? 'true' : undefined}
        className={`grid h-10 min-w-11 place-items-center rounded-full px-2 font-display text-[0.95rem] font-bold ${
          current ? (dark ? 'bg-sand text-ink' : 'bg-brown text-white') : dark ? 'text-white hover:bg-white/15' : 'text-mute hover:text-ink'
        }`}
      >
        {code.toUpperCase()}
      </Link>
    )
  }
  return (
    <div className={`flex rounded-full p-1 ${dark ? 'bg-pine' : 'bg-mist'}`} role="group" aria-label={lang === 'fr' ? 'Langue' : 'Language'}>
      {option('en', 'English')}
      {option('fr', 'Français')}
    </div>
  )
}

/** Northwest is shown in green and Centre in brown across the site. */
const regionColor = { centre: 'var(--brown)', northwest: 'var(--leaf)' } as const

const newTab: { en: string; fr: string } = { en: ', opens WhatsApp in a new tab', fr: ', ouvre WhatsApp dans un nouvel onglet' }

/** "Join the CoP": a small panel that asks which region you are in, then opens that region's WhatsApp group. */
function JoinMenu({ lang }: { lang: Lang }) {
  const t = translator(lang)
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const panel = useId()

  useEffect(() => {
    if (!open) return
    const away = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false)
    }
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      button.current?.focus()
    }
    document.addEventListener('pointerdown', away)
    document.addEventListener('keydown', key)
    return () => {
      document.removeEventListener('pointerdown', away)
      document.removeEventListener('keydown', key)
    }
  }, [open])

  return (
    <div
      ref={box}
      className="relative hidden md:block"
      onBlur={(e) => {
        if (!box.current?.contains(e.relatedTarget as Node)) setOpen(false)
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={panel}
        onClick={() => setOpen((o) => !o)}
        className="btn btn-white gap-2 whitespace-nowrap !min-h-12 !pl-5 !pr-4 !text-base"
      >
        {t(joinLabel)}
        <ChevronDown className={`size-[1.1rem] transition-transform duration-200 ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      <div
        id={panel}
        hidden={!open}
        className="absolute right-0 top-[calc(100%+0.85rem)] w-[22rem] origin-top-right rounded-2xl bg-white p-5 text-ink shadow-[0_18px_44px_-12px_rgb(28_24_20/0.35),0_0_0_1px_rgb(28_24_20/0.06)] motion-safe:animate-[join-in_180ms_var(--ease-out)]"
      >
        <p className="font-display text-lg font-semibold leading-tight">{t('Where are you based?', 'Où êtes-vous basé ?')}</p>
        <p className="mt-1 text-[0.95rem] leading-snug text-mute">{t('Join the WhatsApp group for your region.', 'Rejoignez le groupe WhatsApp de votre région.')}</p>
        <ul className="mt-4 space-y-2">
          {whatsappGroups.map((g) => (
            <li key={g.id}>
              <a
                href={g.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                aria-label={`${t(g.name)}, ${t(g.place)}: ${t('join the WhatsApp group', 'rejoindre le groupe WhatsApp')}${t(newTab)}`}
                className="group flex items-center gap-3.5 rounded-xl border border-ash px-4 py-3 transition-colors duration-150 hover:border-transparent hover:bg-mist"
              >
                <span className="size-3 shrink-0 rotate-45 rounded-[2px]" style={{ background: regionColor[g.id] }} aria-hidden="true" />
                <span className="min-w-0 grow">
                  <span className="block font-display font-semibold leading-tight">{t(g.name)}</span>
                  <span className="block text-[0.9rem] text-mute">{t(g.place)}</span>
                </span>
                <span className="flex shrink-0 items-center gap-1 rounded-full bg-forest px-3 py-1.5 font-display text-[0.9rem] font-semibold text-white">
                  {t('Join', 'Rejoindre')}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </span>
              </a>
            </li>
          ))}
        </ul>
        <Link href={localHref(lang, '/get-involved')} onClick={() => setOpen(false)} className="mt-4 inline-block rounded text-[0.95rem] font-semibold text-forest underline underline-offset-4">
          {t('Other ways to take part', 'Autres façons de participer')}
        </Link>
      </div>
    </div>
  )
}

export function Header({ lang }: { lang: Lang }) {
  const t = translator(lang)
  const path = barePath(usePathname())
  const [open, setOpen] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => setOpen(false), [path, lang])

  useEffect(() => {
    const el = dialog.current
    if (!el) return
    if (open && !el.open) el.showModal()
    if (!open && el.open) el.close()
    document.documentElement.style.overflow = open ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [open])

  const isCurrent = (href: string) => path === href || path.startsWith(`${href}/`)

  return (
    <header className="no-print sticky top-0 z-40 bg-forest text-white">
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-4 min-[1400px]:gap-6 lg:h-[5.25rem]">
        <Link href={localHref(lang, '/')} className="flex items-center gap-3 rounded-lg max-[22.4rem]:gap-2 sm:shrink-0">
          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white lg:size-[3.4rem]">
            <Mark className="size-9 lg:size-10" />
          </span>
          <span className="min-w-0 font-display leading-[1.05]">
            <span className="block text-[1.1rem] font-extrabold tracking-tight max-[22.4rem]:text-base lg:text-[1.2rem]">{t('Foundational Learning', 'Apprentissage fondamental')}</span>
            <span className="mt-0.5 block text-[0.9rem] font-medium max-[22.4rem]:hidden">{t('Data and Evidence, Cameroon', 'Données probantes, Cameroun')}</span>
            <span className="sr-only">, {t('home', 'accueil')}</span>
          </span>
        </Link>

        {/* French labels are longer, so the French menu needs a wider screen to sit in one row. */}
        <nav aria-label={t('Main', 'Principale')} className={`hidden items-center min-[1400px]:gap-1 ${lang === 'fr' ? 'min-[1440px]:flex' : 'xl:flex'}`}>
          {navItems.map((item) => {
            const current = isCurrent(item.href)
            return (
              <Link
                key={item.href}
                href={localHref(lang, item.href)}
                aria-current={current ? 'page' : undefined}
                className={`rounded-full whitespace-nowrap px-2.5 py-2 font-display text-[0.97rem] font-semibold transition-colors duration-150 min-[1400px]:px-3 min-[1400px]:text-[1.02rem] 2xl:px-4 ${
                  current ? 'bg-sand text-ink' : 'text-white hover:bg-white/15'
                }`}
              >
                {t(item.label)}
              </Link>
            )
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <div className="hidden sm:block">
            <LanguageSwitch lang={lang} path={path} dark />
          </div>
          <JoinMenu lang={lang} />
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={open}
            className={`grid size-12 place-items-center rounded-full bg-brown text-white active:scale-95 ${lang === 'fr' ? 'min-[1440px]:hidden' : 'xl:hidden'}`}
          >
            <Menu className="size-6" aria-hidden="true" />
            <span className="sr-only">{t('Open menu', 'Ouvrir le menu')}</span>
          </button>
        </div>
      </div>

      <dialog
        ref={dialog}
        onClose={() => setOpen(false)}
        aria-label={t('Menu', 'Menu')}
        className="grain m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-forest text-white backdrop:bg-soil/60 open:flex open:flex-col"
      >
        <div className="wrap flex h-[4.5rem] shrink-0 items-center justify-between lg:h-[5.25rem]">
          <LanguageSwitch lang={lang} path={path} dark />
          <button type="button" onClick={() => setOpen(false)} className="grid size-12 place-items-center rounded-full bg-white text-ink active:scale-95">
            <X className="size-6" aria-hidden="true" />
            <span className="sr-only">{t('Close menu', 'Fermer le menu')}</span>
          </button>
        </div>
        <nav aria-label={t('Menu', 'Menu')} className="wrap flex grow flex-col justify-center gap-1 py-6">
          {[{ href: '/', label: { en: 'Home', fr: 'Accueil' } }, ...navItems].map((item) => {
            const current = item.href === '/' ? path === '/' : isCurrent(item.href)
            return (
              <Link
                key={item.href}
                href={localHref(lang, item.href)}
                onClick={() => setOpen(false)}
                aria-current={current ? 'page' : undefined}
                className={`w-fit rounded-xl py-1.5 font-display text-[clamp(2rem,9vw,3.5rem)] font-extrabold leading-[1.1] tracking-tight ${current ? 'text-sand' : ''}`}
              >
                {t(item.label)}
              </Link>
            )
          })}
          <div className="mt-8 max-w-md rounded-2xl bg-pine p-5">
            <p className="font-display text-xl font-semibold leading-tight">{t('Join the CoP on WhatsApp', 'Rejoindre la CoP sur WhatsApp')}</p>
            <p className="mt-1 text-[0.95rem]">{t('Choose the group for your region.', 'Choisissez le groupe de votre région.')}</p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {whatsappGroups.map((g) => (
                <a
                  key={g.id}
                  href={g.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t(g.name)}, ${t(g.place)}: ${t('join the WhatsApp group', 'rejoindre le groupe WhatsApp')}${t(newTab)}`}
                  className="btn btn-white gap-2"
                >
                  <span className="size-2.5 shrink-0 rotate-45 rounded-[2px]" style={{ background: regionColor[g.id] }} aria-hidden="true" />
                  {t(g.name)}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </nav>
        <div className="ndop-band shrink-0 text-mint" aria-hidden="true" />
      </dialog>
    </header>
  )
}
