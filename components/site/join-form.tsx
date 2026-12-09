'use client'

import { useId, useRef, useState } from 'react'
import { Check, CircleEllipsis, Copy, FlaskConical, HandCoins, HeartHandshake, Landmark, MapPinned, School, Send, type LucideIcon } from 'lucide-react'
import { translator, type Lang, type Text } from '@/lib/i18n'
import { secretariatEmail } from '@/lib/site'
import { Shape } from './shapes'

const groups: { id: string; Icon: LucideIcon; name: Text; formal: Text; gain: Text }[] = [
  {
    id: 'school',
    Icon: School,
    name: { en: 'School', fr: 'École' },
    formal: { en: 'School head or teacher', fr: 'Directeur, directrice ou enseignant(e)' },
    gain: { en: 'Decision-makers hear what happens in your classroom.', fr: 'Les décideurs entendent ce qui se passe dans votre classe.' },
  },
  {
    id: 'government',
    Icon: Landmark,
    name: { en: 'Government', fr: 'État' },
    formal: { en: 'Government official (MINEDUB or related agency)', fr: 'Agent de l’État (MINEDUB ou structure liée)' },
    gain: { en: 'See what official statistics miss.', fr: 'Voyez ce que les statistiques officielles ne montrent pas.' },
  },
  {
    id: 'council',
    Icon: MapPinned,
    name: { en: 'Council', fr: 'Commune' },
    formal: { en: 'Council or local authority', fr: 'Commune ou autorité locale' },
    gain: { en: 'Plan and budget with the latest data.', fr: 'Planifiez et budgétisez avec les dernières données.' },
  },
  {
    id: 'ngo',
    Icon: HeartHandshake,
    name: { en: 'NGO', fr: 'ONG' },
    formal: { en: 'Civil society organisation or NGO', fr: 'Organisation de la société civile ou ONG' },
    gain: { en: 'Take your evidence straight to government.', fr: 'Portez vos preuves directement auprès de l’État.' },
  },
  {
    id: 'research',
    Icon: FlaskConical,
    name: { en: 'Research', fr: 'Recherche' },
    formal: { en: 'Researcher or academic', fr: 'Chercheur(se) ou universitaire' },
    gain: { en: 'Study what the region needs, and be read by those who decide.', fr: 'Étudiez ce dont la région a besoin, et soyez lu par ceux qui décident.' },
  },
  {
    id: 'partner',
    Icon: HandCoins,
    name: { en: 'Partner', fr: 'Partenaire' },
    formal: { en: 'Development partner or donor', fr: 'Partenaire au développement ou bailleur' },
    gain: { en: 'Put resources where the region needs them most.', fr: 'Orientez les ressources là où la région en a le plus besoin.' },
  },
  {
    id: 'other',
    Icon: CircleEllipsis,
    name: { en: 'Other', fr: 'Autre' },
    formal: { en: 'Other', fr: 'Autre' },
    gain: { en: 'There is a place for you here too.', fr: 'Il y a aussi une place pour vous.' },
  },
]

const regions: { id: 'northwest' | 'centre' | 'both'; name: Text }[] = [
  { id: 'northwest', name: { en: 'Northwest', fr: 'Nord-Ouest' } },
  { id: 'centre', name: { en: 'Centre', fr: 'Centre' } },
  { id: 'both', name: { en: 'Both', fr: 'Les deux' } },
]

type Field = 'group' | 'name' | 'email' | 'organisation' | 'region'

/**
 * There is no mail server behind the site yet, so this writes the registration
 * as an email in the visitor's own mail app and says so plainly.
 */
export function JoinForm({ lang }: { lang: Lang }) {
  const t = translator(lang)
  const id = useId()
  const form = useRef<HTMLFormElement>(null)
  const done = useRef<HTMLDivElement>(null)
  const [group, setGroup] = useState<string | null>(null)
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({})
  const [message, setMessage] = useState<{ subject: string; body: string } | null>(null)
  const [copied, setCopied] = useState(false)
  const chosen = groups.find((g) => g.id === group)

  const clear = (field: Field) => setErrors((e) => (e[field] ? { ...e, [field]: undefined } : e))

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const get = (k: string) => String(data.get(k) ?? '').trim()
    const found: Partial<Record<Field, string>> = {}
    if (!get('group')) found.group = t('Choose the one that fits best.', 'Choisissez ce qui vous correspond le mieux.')
    if (!get('name')) found.name = t('Write your full name.', 'Indiquez votre nom complet.')
    if (!/^\S+@\S+\.\S+$/.test(get('email'))) found.email = t('Write an address like name@example.org.', 'Indiquez une adresse comme nom@exemple.org.')
    if (!get('organisation')) found.organisation = t('Write the name of your school or organisation.', 'Indiquez votre école ou votre organisation.')
    if (!get('region')) found.region = t('Choose a region.', 'Choisissez une région.')
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }

    const region = regions.find((r) => r.id === get('region'))!
    const lines = [
      [t('Full name', 'Nom complet'), get('name')],
      [t('Email', 'E-mail'), get('email')],
      [t('Organisation', 'Organisation'), get('organisation')],
      [t('Member category', 'Catégorie de membre'), t(groups.find((g) => g.id === get('group'))!.formal)],
      [t('Region', 'Région'), t(region.name)],
      [t('Role', 'Fonction'), get('role')],
      [t('Heard about the CoP through', 'A connu la CoP par'), get('heard')],
    ].filter(([, v]) => v)
    const subject = t('I would like to join the Community of Practice', 'Je souhaite rejoindre la Communauté de Pratique')
    const body = lines.map(([k, v]) => `${k}: ${v}`).join('\n')
    setMessage({ subject, body })
    setCopied(false)
    window.location.href = `mailto:${secretariatEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`
    requestAnimationFrame(() => done.current?.focus())
  }

  const copy = async () => {
    if (!message) return
    try {
      await navigator.clipboard.writeText(`${secretariatEmail}\n${message.subject}\n\n${message.body}`)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  const error = (field: Field) =>
    errors[field] ? (
      <p id={`${id}-${field}-error`} className="mt-2 font-semibold text-[#a92a14]">
        {errors[field]}
      </p>
    ) : null

  const describe = (field: Field) => (errors[field] ? { 'aria-invalid': true, 'aria-describedby': `${id}-${field}-error` } : {})

  return (
    <form ref={form} onSubmit={submit} noValidate>
      <fieldset>
        <legend className="display-2 max-w-[16ch]">{t('Where do you work?', 'Où travaillez-vous ?')}</legend>
        <div className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3 lg:mt-12 lg:grid-cols-7">
          {groups.map(({ id: value, Icon, name }) => (
            <label
              key={value}
              className={`relative flex cursor-pointer flex-col justify-between gap-6 rounded-[1.75rem] p-5 transition-[background-color,color,transform] duration-200 ease-[var(--ease-out)] last:max-sm:col-span-2 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-ink lg:aspect-[4/5] lg:p-6 ${
                group === value ? 'grain bg-forest text-white lg:-translate-y-3' : 'bg-white hover:bg-mint'
              }`}
            >
              <input
                type="radio"
                name="group"
                value={value}
                checked={group === value}
                onChange={() => {
                  setGroup(value)
                  clear('group')
                }}
                className="absolute inset-0 size-full cursor-pointer opacity-0"
                {...describe('group')}
              />
              <Icon className={`size-14 lg:size-[clamp(3.5rem,5vw,6rem)] ${group === value ? 'text-sand' : 'text-forest'}`} strokeWidth={1.6} aria-hidden="true" />
              <span className="font-display text-[clamp(1.2rem,1.6vw,1.75rem)] font-extrabold leading-none tracking-tight">{t(name)}</span>
            </label>
          ))}
        </div>
        {error('group')}
      </fieldset>

      <div className="mt-3 overflow-hidden rounded-[2rem] bg-white lg:mt-4 lg:grid lg:grid-cols-[1fr_1.5fr] lg:rounded-[3rem]">
        <div className="grain relative overflow-hidden bg-forest p-7 text-white sm:p-10 lg:p-14">
          <div className="ndop-field absolute inset-0 text-mint/25" style={{ clipPath: 'circle(16rem at 100% 100%)' }} aria-hidden="true" />
          <p aria-live="polite" className="relative max-w-[14ch] font-display text-[clamp(2rem,3.5vw,3.75rem)] font-extrabold leading-[1.02] tracking-[-0.02em] lg:sticky lg:top-32">
            {chosen ? t(chosen.gain) : t('Free, open and voluntary.', 'Gratuit, ouvert et volontaire.')}
          </p>
        </div>

        <div className="p-6 sm:p-10 lg:p-14">
          <div className="grid gap-x-6 gap-y-6 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor={`${id}-name`} className="mb-2 block font-display font-bold">
                {t('Full name', 'Nom complet')}
              </label>
              <input id={`${id}-name`} name="name" type="text" autoComplete="name" className="field" onChange={() => clear('name')} {...describe('name')} />
              {error('name')}
            </div>
            <div>
              <label htmlFor={`${id}-email`} className="mb-2 block font-display font-bold">
                {t('Email', 'E-mail')}
              </label>
              <input id={`${id}-email`} name="email" type="email" inputMode="email" autoComplete="email" spellCheck={false} className="field" onChange={() => clear('email')} {...describe('email')} />
              {error('email')}
            </div>
            <div>
              <label htmlFor={`${id}-organisation`} className="mb-2 block font-display font-bold">
                {t('School or organisation', 'École ou organisation')}
              </label>
              <input id={`${id}-organisation`} name="organisation" type="text" autoComplete="organization" className="field" onChange={() => clear('organisation')} {...describe('organisation')} />
              {error('organisation')}
            </div>
            <fieldset className="sm:col-span-2">
              <legend className="mb-2 font-display font-bold">{t('Your region', 'Votre région')}</legend>
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {regions.map((r) => (
                  <label
                    key={r.id}
                    className="relative flex cursor-pointer flex-col items-center justify-end gap-3 rounded-[1.5rem] border-2 border-[#8f8676] px-2 py-4 text-center transition-colors duration-200 hover:border-leaf has-[:checked]:border-leaf has-[:checked]:bg-mint has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-ink"
                  >
                    <input type="radio" name="region" value={r.id} onChange={() => clear('region')} className="absolute inset-0 size-full cursor-pointer opacity-0" {...describe('region')} />
                    <span className="flex h-16 items-end justify-center gap-1.5 sm:h-20" aria-hidden="true">
                      {r.id !== 'centre' ? <Shape name="northwest" className={`bg-leaf ${r.id === 'both' ? 'w-9 sm:w-14' : 'w-16 sm:w-20'}`} /> : null}
                      {r.id !== 'northwest' ? <Shape name="centre" className={`bg-brown ${r.id === 'both' ? 'w-10 sm:w-16' : 'w-14 sm:w-[4.75rem]'}`} /> : null}
                    </span>
                    <span className="font-display text-base font-bold leading-tight sm:text-lg">{t(r.name)}</span>
                  </label>
                ))}
              </div>
              {error('region')}
            </fieldset>
            <div className="self-end">
              <label htmlFor={`${id}-role`} className="mb-2 block font-display font-bold">
                {t('Your role', 'Votre fonction')} <span className="font-normal text-mute">{t('(optional)', '(facultatif)')}</span>
              </label>
              <input id={`${id}-role`} name="role" type="text" autoComplete="organization-title" className="field" />
            </div>
            <div className="self-end">
              <label htmlFor={`${id}-heard`} className="mb-2 block font-display font-bold">
                {t('How did you hear of us?', 'Comment nous avez-vous connus ?')} <span className="font-normal text-mute">{t('(optional)', '(facultatif)')}</span>
              </label>
              <input id={`${id}-heard`} name="heard" type="text" autoComplete="off" className="field" />
            </div>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <button type="submit" className="btn btn-green !min-h-16 !px-9 text-xl">
              <Send className="size-6" strokeWidth={2.3} aria-hidden="true" />
              {t('Write my email', 'Préparer mon e-mail')}
            </button>
            <p className="max-w-[34ch] text-base">
              {t('Opens your email app with everything filled in. We use your details only to add you to your community.', 'Ouvre votre messagerie avec tout rempli. Vos informations servent uniquement à vous ajouter à votre communauté.')}
            </p>
          </div>
          {message ? (
            <div ref={done} tabIndex={-1} className="mt-8 rounded-[1.5rem] bg-mist p-6">
              <p className="display-3">{t('Now press send in your email app', 'Appuyez sur envoyer dans votre messagerie')}</p>
              <p className="mt-2">
                {t('The secretariat replies within 5 working days. Did nothing open? Copy the message and send it to', 'Le secrétariat répond sous 5 jours ouvrables. Rien ne s’est ouvert ? Copiez le message et envoyez-le à')}{' '}
                <a href={`mailto:${secretariatEmail}`} className="link break-words">
                  {secretariatEmail}
                </a>
              </p>
              <button type="button" onClick={copy} className="btn btn-brown mt-4">
                {copied ? <Check className="size-5" aria-hidden="true" /> : <Copy className="size-5" aria-hidden="true" />}
                <span aria-live="polite">{copied ? t('Copied', 'Copié') : t('Copy the message', 'Copier le message')}</span>
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </form>
  )
}
