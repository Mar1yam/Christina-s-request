import { useCallback, useEffect, useRef, useState } from 'react'
import type { ImageAsset } from '../data/images'
import { Img } from './Img'
import { imgSrc } from '../data/images'

interface Props {
  items: { asset: ImageAsset; position?: string }[]
}

export function Gallery({ items }: Props) {
  const [open, setOpen] = useState<number | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const lastFocus = useRef<HTMLElement | null>(null)

  const close = useCallback(() => {
    setOpen(null)
    lastFocus.current?.focus()
  }, [])
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length])

  useEffect(() => {
    if (open === null) return
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open, close, step])

  return (
    <>
      <ul className="columns-2 gap-3 md:columns-3 md:gap-5 [&>li]:mb-3 md:[&>li]:mb-5">
        {items.map((it, i) => (
          <li key={it.asset.name} className="break-inside-avoid">
            <button
              type="button"
              onClick={(e) => {
                lastFocus.current = e.currentTarget
                setOpen(i)
              }}
              aria-label={`Enlarge photo: ${it.asset.alt}`}
              className="group block w-full overflow-hidden"
            >
              <Img
                asset={it.asset}
                sizes="(min-width: 768px) 33vw, 50vw"
                className="h-auto w-full transition-transform duration-[1200ms] ease-luxe group-hover:scale-[1.04]"
              />
            </button>
          </li>
        ))}
      </ul>

      {open !== null && (
        <div role="dialog" aria-modal="true" aria-label="Photo viewer" className="menu-fade fixed inset-0 z-[70] flex items-center justify-center bg-ink/95 p-4 md:p-10">
          <img
            src={imgSrc(items[open].asset)}
            alt={items[open].asset.alt}
            className="max-h-full max-w-full object-contain"
          />
          <button ref={closeRef} type="button" onClick={close} aria-label="Close" className="absolute top-4 right-4 p-3 text-3xl leading-none text-cream hover:text-gold md:top-6 md:right-8">
            ×
          </button>
          <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="absolute top-1/2 left-1 -translate-y-1/2 p-4 text-4xl text-cream hover:text-gold md:left-6">
            ‹
          </button>
          <button type="button" onClick={() => step(1)} aria-label="Next photo" className="absolute top-1/2 right-1 -translate-y-1/2 p-4 text-4xl text-cream hover:text-gold md:right-6">
            ›
          </button>
        </div>
      )}
    </>
  )
}
