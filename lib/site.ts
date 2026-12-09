import type { PhotoId } from '@/lib/content/photos'
import type { Text } from '@/lib/i18n'

/** The general contact address, shown in the footer. */
export const contactEmail = 'admin@ebaseafrica.org'
export const secretariatEmail = 'cop-secretariat@ebaseafrica.org'
export const dataEmail = 'data@ebaseafrica.org'

export const siteName: Text = {
  en: 'Foundational Learning Data and Evidence Platform',
  fr: 'Plateforme de données probantes sur l’apprentissage fondamental',
}

export const navItems: { href: string; label: Text }[] = [
  { href: '/about', label: { en: 'About', fr: 'À propos' } },
  { href: '/regions', label: { en: 'Regions', fr: 'Régions' } },
  { href: '/evidence-hub', label: { en: 'Evidence', fr: 'Données probantes' } },
  { href: '/data-hub', label: { en: 'Data', fr: 'Données' } },
  { href: '/reports', label: { en: 'Library', fr: 'Publications' } },
  { href: '/gallery', label: { en: 'Gallery', fr: 'Galerie' } },
  { href: '/get-involved', label: { en: 'Get involved', fr: 'Participer' } },
]

export const joinLabel: Text = { en: 'Join the CoP', fr: 'Rejoindre la CoP' }

/** The Community of Practice WhatsApp groups, one per region. "Join the CoP" in the header offers both. */
export const whatsappGroups: { id: 'centre' | 'northwest'; name: Text; place: Text; url: string }[] = [
  {
    id: 'centre',
    name: { en: 'Centre region', fr: 'Région du Centre' },
    place: { en: 'Yaoundé', fr: 'Yaoundé' },
    url: 'https://chat.whatsapp.com/K4549O2nkDc74sSSEEz3Gf',
  },
  {
    id: 'northwest',
    name: { en: 'Northwest region', fr: 'Région du Nord-Ouest' },
    place: { en: 'Bamenda', fr: 'Bamenda' },
    url: 'https://chat.whatsapp.com/IqJSxExu8TMBkS9HdZS7KP',
  },
]

export const partnerLinks = {
  minedub: 'https://www.minedub.cm/',
  ebase: 'https://www.ebaseafrica.org',
  unlockingData: 'https://unlockingdata.africa/',
  library: 'https://docs.unlockingdata.africa/lib',
}

export const socialLinks = [
  { name: 'YouTube', url: 'https://www.youtube.com/@ebaseafrica5615' },
  { name: 'Instagram', url: 'https://www.instagram.com/ebase_africa/' },
  { name: 'X', url: 'https://twitter.com/ebase_africa' },
]

/** A YouTube video and the photo shown before it plays. */
export type Film = { id: string; minutes: number; title: Text; still: PhotoId; position?: string }

export const films: Film[] = [
  {
    id: 'U63TqBe_lFg',
    minutes: 7,
    still: 'nw-portrait-row',
    position: '40% 22%',
    title: {
      en: 'The Northwest community launches in Bamenda',
      fr: 'Lancement de la communauté du Nord-Ouest à Bamenda',
    },
  },
  {
    id: 'jNcysIBb0io',
    minutes: 3,
    still: 'ce-36',
    position: '60% 40%',
    title: {
      en: 'Training members to review evidence',
      fr: 'Former les membres à l’analyse des données probantes',
    },
  },
]
