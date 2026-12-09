import type { PhotoId } from '@/lib/content/photos'
import type { Lang } from '@/lib/i18n'
import { Photo } from './photo'
import { Shape, type ShapeName } from './shapes'

const pieces: { photo: PhotoId; position?: string; shape?: ShapeName; box: string; cloth?: string }[] = [
  { photo: 'nw-groupwork', position: '50% 40%', shape: 'step', box: 'col-span-6 lg:col-span-4 lg:row-span-2', cloth: 'text-brown' },
  { photo: 'nw-family', position: '58% 62%', box: 'col-span-6 rounded-[2rem] aspect-[16/9] lg:col-span-5 lg:aspect-auto' },
  { photo: 'ce-16', position: '78% 50%', shape: 'arch', box: 'col-span-3 lg:col-span-3 lg:row-span-2', cloth: 'text-pine' },
  { photo: 'ce-22', position: '70% 40%', shape: 'petal', box: 'col-span-3 self-center lg:col-span-2' },
  { photo: 'ce-41', position: '20% 50%', box: 'col-span-6 rounded-[2rem] aspect-[16/9] lg:col-span-3 lg:aspect-auto' },
]

/** Photos cut to different shapes, some with ndop cloth behind them. */
export function PhotoMosaic({ lang }: { lang: Lang }) {
  return (
    <div className="grid grid-cols-6 gap-4 lg:grid-cols-12 lg:grid-rows-[repeat(2,minmax(0,1fr))] lg:gap-6">
      {pieces.map((p) =>
        p.shape ? (
          <div key={p.photo} className={`relative ${p.box}`}>
            {p.cloth ? (
              <Shape name={p.shape} className="absolute inset-0 translate-x-[5%] translate-y-[4%]">
                <div className={`ndop-field size-full ${p.cloth}`} aria-hidden="true" />
              </Shape>
            ) : null}
            <Shape name={p.shape} className="relative w-full">
              <Photo id={p.photo} lang={lang} position={p.position} sizes="(min-width: 64rem) 33vw, 100vw" className="size-full" />
            </Shape>
          </div>
        ) : (
          <div key={p.photo} className={`relative overflow-hidden ${p.box}`}>
            <Photo id={p.photo} lang={lang} position={p.position} sizes="(min-width: 64rem) 42vw, 100vw" className="absolute inset-0 size-full" />
          </div>
        ),
      )}
    </div>
  )
}
