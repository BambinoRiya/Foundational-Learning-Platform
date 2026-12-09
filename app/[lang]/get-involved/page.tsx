import Link from 'next/link'
import { Database, Handshake, Megaphone, Sparkles, Users } from 'lucide-react'
import { JoinForm } from '@/components/site/join-form'
import { PageHero } from '@/components/site/page-hero'
import { Photo } from '@/components/site/photo'
import { translator, type Lang } from '@/lib/i18n'
import { pageMetadata } from '@/lib/metadata'
import { dataEmail, secretariatEmail } from '@/lib/site'

type Props = { params: Promise<{ lang: Lang }> }

export async function generateMetadata({ params }: Props) {
  const { lang } = await params
  return pageMetadata(
    lang,
    '/get-involved',
    { en: 'Join the Community of Practice', fr: 'Rejoindre la Communauté de Pratique' },
    {
      en: 'Membership is free and open to anyone who works on foundational learning in Cameroon. Join, or write to the secretariat.',
      fr: 'L’adhésion est gratuite et ouverte à toute personne qui travaille sur l’apprentissage fondamental au Cameroun. Rejoignez-nous ou écrivez au secrétariat.',
    },
  )
}

export default async function GetInvolvedPage({ params }: Props) {
  const { lang } = await params
  const t = translator(lang)

  const gains = [
    { Icon: Database, name: t('Fresh data', 'Des données fraîches') },
    { Icon: Megaphone, name: t('A real say', 'Une vraie voix') },
    { Icon: Users, name: t('Peers to learn from', 'Des pairs avec qui apprendre') },
    { Icon: Handshake, name: t('Joint funding bids', 'Des financements communs') },
    { Icon: Sparkles, name: t('Your work, seen', 'Votre travail, visible') },
  ]

  const subjects = [
    { name: t('A question', 'Une question'), subject: t('General enquiry', 'Question générale') },
    { name: t('Data', 'Des données'), subject: t('Data access request', 'Demande d’accès à des données'), to: dataEmail },
    { name: t('Sharing your work', 'Partager vos travaux'), subject: t('Knowledge product or publication', 'Produit de connaissance ou publication') },
    { name: t('A partnership', 'Un partenariat'), subject: t('Partnership or collaboration', 'Partenariat ou collaboration') },
    { name: t('The press', 'La presse'), subject: t('Media or press enquiry', 'Demande de la presse') },
  ]

  return (
    <>
      <PageHero
        lang={lang}
        tone="brown"
        photo="nw-mic"
        position="45% 40%"
        title={t('Add your voice', 'Faites entendre votre voix')}
        lead={t('If you work with children aged 4 to 10, or with the data about them, you belong here.', 'Si vous travaillez avec des enfants de 4 à 10 ans, ou avec les données qui les concernent, votre place est ici.')}
      >
        <Link href="#join" className="btn btn-green">
          {t('Join now', 'Rejoindre')}
        </Link>
        <Link href="#contact" className="btn btn-line">
          {t('Write to us', 'Nous écrire')}
        </Link>
      </PageHero>

      <section className="grain bg-brown py-14 text-white lg:py-20" aria-label={t('What members get', 'Ce que gagnent les membres')}>
        <ul className="wrap grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
          {gains.map(({ Icon, name }) => (
            <li key={name} className="flex flex-col gap-5 lg:items-center lg:text-center">
              <Icon className="size-14 text-sand lg:size-20" strokeWidth={1.5} aria-hidden="true" />
              <p className="max-w-[12ch] font-display text-[clamp(1.35rem,1.9vw,2rem)] font-bold leading-[1.08]">{name}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="join" className="grain bg-ash py-[var(--section)]">
        <div className="mx-auto w-full max-w-[112rem] px-3 sm:px-[var(--gutter)]">
          <JoinForm lang={lang} />
        </div>
      </section>

      <section id="contact" className="grid lg:grid-cols-2" aria-labelledby="contact-title">
        <Photo id="nw-conversation" lang={lang} position="50% 30%" sizes="(min-width: 64rem) 50vw, 100vw" className="h-[20rem] w-full sm:h-[28rem] lg:h-full" />
        <div className="grain bg-pine px-[var(--gutter)] py-[var(--section)] text-white lg:pl-[clamp(2.5rem,5vw,6rem)]">
          <h2 id="contact-title" className="display-2">
            {t('Is it about something else?', 'C’est pour autre chose ?')}
          </h2>
          <ul className="mt-9 flex flex-wrap gap-3">
            {subjects.map((s) => (
              <li key={s.name}>
                <a href={`mailto:${s.to ?? secretariatEmail}?subject=${encodeURIComponent(s.subject)}`} className="btn btn-white !min-h-14 !px-7 !text-xl">
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
          <p className="lead mt-10 max-w-[38ch]">
            {t('Each button starts an email to eBASE Africa in Yaoundé. We answer within 5 working days.', 'Chaque bouton ouvre un e-mail à eBASE Africa, à Yaoundé. Nous répondons sous 5 jours ouvrables.')}
          </p>
          <p className="mt-4">
            <a href={`mailto:${secretariatEmail}`} className="link lead break-words">
              {secretariatEmail}
            </a>
          </p>
        </div>
      </section>
    </>
  )
}
