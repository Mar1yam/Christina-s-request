import { useCallback, useEffect, useRef, useState } from 'react'
import type { ImageAsset } from '../data/images'
import { Img } from './Img'
import { imgSrc } from '../data/images'

interface Props {
  items: { asset: ImageAsset; position?: string }[]
}

/**
 * Masonry columns that end level: photos are placed in order into the currently shortest column
 * (by aspect ratio), then each column stretches to the tallest one. Any extra height is shared by
 * that column's photos, which are cropped (object-cover), never distorted.
 */
function balance(items: Props['items'], cols: number) {
  const columns: number[][] = Array.from({ length: cols }, () => [])
  const heights = new Array(cols).fill(0)
  // height in column widths, plus roughly one gap per photo
  const h = items.map((it) => it.asset.height / it.asset.width + 0.05)
  items.forEach((_, i) => {
    const c = heights.indexOf(Math.min(...heights))
    columns[c].push(i)
    heights[c] += h[i]
  })
  // refine: swap photos between columns while that brings the column heights closer together
  const spread = () => Math.max(...heights) - Math.min(...heights)
  for (let improved = true; improved; ) {
    improved = false
    for (let a = 0; a < cols; a++)
      for (let b = a + 1; b < cols; b++)
        for (let x = 0; x < columns[a].length; x++)
          for (let y = 0; y < columns[b].length; y++) {
            const d = h[columns[b][y]] - h[columns[a][x]]
            const before = spread()
            heights[a] += d
            heights[b] -= d
            if (spread() < before - 1e-6) {
              ;[columns[a][x], columns[b][y]] = [columns[b][y], columns[a][x]]
              improved = true
            } else {
              heights[a] -= d
              heights[b] += d
            }
          }
  }
  // keep the original photo order within each column
  return columns.map((col) => col.sort((p, q) => p - q))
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

  const tile = (i: number) => {
    const it = items[i]
    return (
      <li
        key={it.asset.name}
        className="relative min-h-0 grow"
        style={{ aspectRatio: `${it.asset.width} / ${it.asset.height}` }}
      >
        <button
          type="button"
          onClick={(e) => {
            lastFocus.current = e.currentTarget
            setOpen(i)
          }}
          aria-label={`Enlarge photo: ${it.asset.alt}`}
          className="group absolute inset-0 block overflow-hidden"
        >
          <Img
            asset={it.asset}
            sizes="(min-width: 768px) 33vw, 50vw"
            className="h-full w-full object-cover transition-transform duration-[1200ms] ease-luxe group-hover:scale-[1.04]"
          />
        </button>
      </li>
    )
  }

  const renderColumns = (cols: number) => (
    <div className="flex gap-3 md:gap-5">
      {balance(items, cols).map((col, c) => (
        <ul key={c} className="flex min-w-0 flex-1 flex-col gap-3 md:gap-5">
          {col.map(tile)}
        </ul>
      ))}
    </div>
  )

  return (
    <>
      {/* Two columns on small screens, three from md: each layout is balanced separately so the gallery ends level */}
      <div className="md:hidden">{renderColumns(2)}</div>
      <div className="hidden md:block">{renderColumns(3)}</div>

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
