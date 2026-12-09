'use client'

import { memo, useCallback, useEffect, useRef, useState } from 'react'
import { ChevronDown, ChevronUp, Download, List, Maximize2, Minimize2, Minus, Plus, X } from 'lucide-react'
import type { PDFDocumentProxy, RenderTask } from 'pdfjs-dist'
import { translator, type Lang } from '@/lib/i18n'

type PdfJs = typeof import('pdfjs-dist')
type Entry = { title: string; page: number; level: number }
type Loaded = { pdfjs: PdfJs; doc: PDFDocumentProxy; ratio: number; contents: Entry[] }

const zooms = [0.75, 1, 1.25, 1.5, 2, 2.5]

/**
 * Reads a PDF inside the page. Only the pages near the screen are fetched and
 * drawn, so long reports open quickly on slow connections.
 */
export function PdfReader({
  lang,
  file,
  title,
  pages,
  cover,
  coverHeight,
}: {
  lang: Lang
  file: string
  title: string
  pages: number
  cover: string
  /** Cover height for a 720px wide cover. */
  coverHeight: number
}) {
  const t = translator(lang)
  const box = useRef<HTMLDivElement>(null)
  const scroller = useRef<HTMLDivElement>(null)
  const [wanted, setWanted] = useState(false)
  const [loaded, setLoaded] = useState<Loaded | null>(null)
  const [failed, setFailed] = useState(false)
  const [width, setWidth] = useState(0)
  const [zoom, setZoom] = useState(1)
  const [page, setPage] = useState(1)
  const [showContents, setShowContents] = useState(false)
  const [full, setFull] = useState(false)

  // Start when the reader comes near the screen.
  useEffect(() => {
    const el = box.current
    if (!el || wanted) return
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setWanted(true), { rootMargin: '600px' })
    observer.observe(el)
    return () => observer.disconnect()
  }, [wanted])

  useEffect(() => {
    if (!wanted) return
    let stopped = false
    let destroy: (() => void) | undefined
    const open = async () => {
      // The legacy build also runs in older phone browsers.
      const pdfjs = (await import('pdfjs-dist/legacy/build/pdf.mjs')) as unknown as PdfJs
      pdfjs.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/legacy/build/pdf.worker.min.mjs', import.meta.url).toString()
      const task = pdfjs.getDocument({ url: file, disableAutoFetch: true, disableStream: true, rangeChunkSize: 131072 })
      destroy = () => void task.destroy()
      const doc = await task.promise
      const view = (await doc.getPage(1)).getViewport({ scale: 1 })
      const contents = await readContents(doc)
      if (!stopped) setLoaded({ pdfjs, doc, ratio: view.height / view.width, contents })
    }
    open().catch((error) => {
      if (stopped) return
      console.error('The PDF could not be opened', error)
      setFailed(true)
    })
    return () => {
      stopped = true
      destroy?.()
    }
  }, [wanted, file])

  useEffect(() => {
    const el = scroller.current
    if (!el) return
    const measure = () => setWidth(Math.min(el.clientWidth - (el.clientWidth < 640 ? 16 : 64), 960))
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const change = () => setFull(document.fullscreenElement === box.current)
    document.addEventListener('fullscreenchange', change)
    return () => document.removeEventListener('fullscreenchange', change)
  }, [])

  const goTo = useCallback((n: number, smooth = true) => {
    const el = scroller.current
    const target = el?.querySelector<HTMLElement>(`[data-page="${n}"]`)
    if (!el || !target) return
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollTo({ top: target.offsetTop - 12, behavior: smooth && !calm ? 'smooth' : 'instant' })
  }, [])

  // The page under the upper third of the window is the one being read.
  const onScroll = () => {
    const el = scroller.current
    if (!el) return
    const line = el.scrollTop + el.clientHeight / 3
    let now = 1
    for (const p of el.querySelectorAll<HTMLElement>('[data-page]')) {
      if (p.offsetTop <= line) now = Number(p.dataset.page)
      else break
    }
    setPage(now)
  }

  const changeZoom = (step: number) => {
    const next = zooms[Math.min(zooms.length - 1, Math.max(0, zooms.indexOf(zoom) + step))]
    const reading = page
    setZoom(next)
    requestAnimationFrame(() => requestAnimationFrame(() => goTo(reading, false)))
  }

  const total = loaded?.doc.numPages ?? pages
  const pageWidth = Math.max(0, Math.round(width * zoom))
  const ratio = loaded?.ratio ?? coverHeight / 720
  const contents = loaded?.contents ?? []

  return (
    <div ref={box} className={`relative flex flex-col overflow-hidden bg-brown text-white ${full ? 'h-dvh' : 'rounded-[1.75rem]'}`} role="group" aria-label={t(`Reader: ${title}`, `Lecteur : ${title}`)}>
      <div className="flex items-center justify-between gap-2 p-2 sm:p-3">
        <div className="flex items-center gap-1">
          {contents.length > 1 ? (
            <Tool label={t('Contents', 'Sommaire')} onClick={() => setShowContents(!showContents)} pressed={showContents} text>
              <List className="size-5" aria-hidden="true" />
            </Tool>
          ) : null}
          <Tool label={t('Previous page', 'Page précédente')} onClick={() => goTo(page - 1)} disabled={page <= 1}>
            <ChevronUp className="size-6" aria-hidden="true" />
          </Tool>
          <Tool label={t('Next page', 'Page suivante')} onClick={() => goTo(page + 1)} disabled={page >= total}>
            <ChevronDown className="size-6" aria-hidden="true" />
          </Tool>
          <p className="whitespace-nowrap px-1 font-display font-semibold tabular-nums sm:px-2">
            <span className="sr-only">{t('Page', 'Page')} </span>
            {page}
            <span className="text-mint"> / {total}</span>
          </p>
        </div>
        <div className="flex items-center gap-1">
          <span className="contents">
            <Tool label={t('Zoom out', 'Réduire')} onClick={() => changeZoom(-1)} disabled={zoom === zooms[0]}>
              <Minus className="size-5" aria-hidden="true" />
            </Tool>
          </span>
          <Tool label={t('Zoom in', 'Agrandir')} onClick={() => changeZoom(1)} disabled={zoom === zooms[zooms.length - 1]}>
            <Plus className="size-5" aria-hidden="true" />
          </Tool>
          <Tool
            label={full ? t('Leave full screen', 'Quitter le plein écran') : t('Full screen', 'Plein écran')}
            onClick={() => (full ? document.exitFullscreen() : box.current?.requestFullscreen?.())}
            className="hidden md:grid"
          >
            {full ? <Minimize2 className="size-5" aria-hidden="true" /> : <Maximize2 className="size-5" aria-hidden="true" />}
          </Tool>
          <a href={file} download className="btn btn-green ml-1 !min-h-11 !px-4 !text-base">
            <Download className="size-5" aria-hidden="true" />
            <span className="sr-only sm:not-sr-only">{t('Download', 'Télécharger')}</span>
          </a>
        </div>
      </div>

      <div className="relative flex min-h-0 grow">
        {showContents ? (
          <nav aria-label={t('Contents', 'Sommaire')} className="absolute inset-y-0 left-0 z-10 w-[min(20rem,86%)] overflow-y-auto overscroll-contain bg-white p-3 text-ink shadow-2xl lg:static lg:shrink-0 lg:shadow-none">
            <button type="button" onClick={() => setShowContents(false)} className="float-right grid size-11 place-items-center rounded-full hover:bg-mist lg:hidden" aria-label={t('Close contents', 'Fermer le sommaire')}>
              <X className="size-5" aria-hidden="true" />
            </button>
            <ol>
              {contents.map((entry, i) => (
                <li key={i}>
                  <button
                    type="button"
                    onClick={() => {
                      goTo(entry.page)
                      if (window.innerWidth < 1024) setShowContents(false)
                    }}
                    className={`flex w-full items-baseline justify-between gap-3 rounded-xl px-3 py-2.5 text-left leading-snug hover:bg-mist ${entry.level === 0 ? 'font-bold' : ''}`}
                    style={{ paddingLeft: `${0.75 + entry.level * 0.9}rem` }}
                  >
                    <span>{entry.title}</span>
                    <span className="shrink-0 tabular-nums text-mute">{entry.page}</span>
                  </button>
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        <div
          ref={scroller}
          onScroll={onScroll}
          tabIndex={0}
          aria-label={title}
          role="region"
          className={`relative grow overflow-auto overscroll-contain bg-[#d8d2c7] focus-visible:outline-offset-[-6px] ${full ? 'h-full' : 'h-[min(78svh,46rem)] lg:h-[min(86svh,64rem)]'}`}
        >
          {failed ? (
            <div className="mx-auto max-w-md px-6 py-16 text-center text-ink">
              <p className="display-3">{t('This document did not open here.', 'Ce document ne s’est pas ouvert ici.')}</p>
              <p className="mt-3">{t('Check your connection and reload the page, or download the file.', 'Vérifiez votre connexion et rechargez la page, ou téléchargez le fichier.')}</p>
              <a href={file} download className="btn btn-brown mt-6">
                {t('Download the file', 'Télécharger le fichier')}
              </a>
            </div>
          ) : (
            <div className="mx-auto w-fit min-w-full space-y-3 py-3 sm:space-y-5 sm:py-5">
              {Array.from({ length: total }, (_, i) => (
                <Page key={i} number={i + 1} loaded={loaded} width={pageWidth} ratio={ratio} cover={i === 0 ? cover : undefined} scroller={scroller} />
              ))}
            </div>
          )}
        </div>
      </div>
      <p role="status" className="sr-only">
        {loaded ? t('Document ready', 'Document prêt') : t('Opening the document', 'Ouverture du document')}
      </p>
    </div>
  )
}

function Tool({
  label,
  onClick,
  disabled,
  pressed,
  text = false,
  className = 'grid',
  children,
}: {
  label: string
  onClick: () => void
  disabled?: boolean
  pressed?: boolean
  /** Show the label beside the icon on wider screens. */
  text?: boolean
  className?: string
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      aria-pressed={pressed}
      title={label}
      className={`${text ? 'flex items-center gap-2 px-3 font-display font-semibold sm:px-4' : `w-11 place-items-center ${className}`} h-11 shrink-0 rounded-full transition-colors duration-150 hover:bg-white/15 active:scale-95 disabled:opacity-35 ${pressed ? 'bg-white/20' : ''}`}
    >
      {children}
      {text ? <span className="hidden sm:inline">{label}</span> : null}
    </button>
  )
}

const Page = memo(function Page({
  number,
  loaded,
  width,
  ratio,
  cover,
  scroller,
}: {
  number: number
  loaded: Loaded | null
  width: number
  ratio: number
  cover?: string
  scroller: React.RefObject<HTMLDivElement | null>
}) {
  const holder = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const text = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(number === 1)
  const [drawn, setDrawn] = useState(false)
  const [ownRatio, setOwnRatio] = useState<number | null>(null)

  useEffect(() => {
    const el = holder.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), { root: scroller.current, rootMargin: '900px 0px' })
    observer.observe(el)
    return () => observer.disconnect()
  }, [scroller])

  useEffect(() => {
    if (!near || !loaded || width < 50) return
    let stopped = false
    let task: RenderTask | undefined
    const draw = async () => {
      const pdfPage = await loaded.doc.getPage(number)
      if (stopped || !canvas.current || !text.current) return
      const base = pdfPage.getViewport({ scale: 1 })
      setOwnRatio(base.height / base.width)
      const viewport = pdfPage.getViewport({ scale: width / base.width })
      const sharp = Math.min(window.devicePixelRatio || 1, 2)
      const surface = canvas.current
      surface.width = Math.floor(viewport.width * sharp)
      surface.height = Math.floor(viewport.height * sharp)
      task = pdfPage.render({ canvas: surface, viewport, transform: sharp === 1 ? undefined : [sharp, 0, 0, sharp, 0, 0] })
      await task.promise
      if (stopped || !text.current) return
      setDrawn(true)
      text.current.replaceChildren()
      text.current.style.setProperty('--total-scale-factor', String(viewport.scale))
      await new loaded.pdfjs.TextLayer({ textContentSource: pdfPage.streamTextContent(), container: text.current, viewport }).render()
    }
    draw().catch((error) => {
      if (!stopped && error?.name !== 'RenderingCancelledException') console.error(`Page ${number} could not be drawn`, error)
    })
    return () => {
      stopped = true
      task?.cancel()
    }
  }, [near, loaded, number, width])

  return (
    <div
      ref={holder}
      data-page={number}
      className="relative mx-auto overflow-hidden bg-white shadow-[0_2px_18px_-4px_rgb(46_34_18/0.35)]"
      style={{ width: width || '100%', aspectRatio: String(1 / (ownRatio ?? ratio)) }}
    >
      {cover && !drawn ? <img src={cover} alt="" className="absolute inset-0 size-full" /> : null}
      {near ? (
        <>
          <canvas ref={canvas} className="absolute inset-0 size-full" aria-hidden="true" />
          <div ref={text} className="pdf-text" />
        </>
      ) : null}
    </div>
  )
})

/** The PDF's own bookmarks, two levels deep. */
async function readContents(doc: PDFDocumentProxy): Promise<Entry[]> {
  const entries: Entry[] = []
  type Items = Awaited<ReturnType<PDFDocumentProxy['getOutline']>>
  const walk = async (items: Items, level: number) => {
    for (const item of items ?? []) {
      try {
        const dest = typeof item.dest === 'string' ? await doc.getDestination(item.dest) : item.dest
        const name = item.title.trim()
        if (dest?.[0] && name) entries.push({ title: name, page: (await doc.getPageIndex(dest[0])) + 1, level })
      } catch {
        // A bookmark that points nowhere is left out.
      }
      if (level < 1) await walk(item.items, level + 1)
    }
  }
  await walk(await doc.getOutline(), 0)
  return entries
}
