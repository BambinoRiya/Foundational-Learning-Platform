'use client'

import { useEffect, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { translator, type Lang } from '@/lib/i18n'

const key = 'still'

/** Stops every moving drawing on the site, for people who find movement distracting. Remembered between visits. */
export function MotionSwitch({ lang }: { lang: Lang }) {
  const t = translator(lang)
  const [still, setStill] = useState(false)

  useEffect(() => {
    try {
      setStill(localStorage.getItem(key) === '1')
    } catch {}
  }, [])

  useEffect(() => {
    document.documentElement.toggleAttribute('data-still', still)
  }, [still])

  const toggle = () => {
    setStill(!still)
    try {
      localStorage.setItem(key, still ? '0' : '1')
    } catch {}
  }

  const Icon = still ? Play : Pause
  return (
    <button type="button" onClick={toggle} className="mt-6 inline-flex min-h-11 items-center gap-2.5 rounded-full border-2 border-white/40 px-5 font-display font-semibold hover:border-white">
      <Icon className="size-4 fill-current" aria-hidden="true" />
      {still ? t('Start movement', 'Activer les animations') : t('Stop movement', 'Arrêter les animations')}
    </button>
  )
}
