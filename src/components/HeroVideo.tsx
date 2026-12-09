import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { IMG, imgSrc, imgSrcSet } from '../data/images'

/**
 * Poster image paints first (it is the LCP element). The muted loop only starts after the page has loaded,
 * and never for visitors who prefer reduced motion or have data saver on.
 */
export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [allowed, setAllowed] = useState(false)
  const [playing, setPlaying] = useState(true)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    if (reduce || conn?.saveData) return
    const start = () => setAllowed(true)
    if (document.readyState === 'complete') {
      const t = window.setTimeout(start, 300)
      return () => window.clearTimeout(t)
    }
    window.addEventListener('load', start, { once: true })
    return () => window.removeEventListener('load', start)
  }, [])

  const toggle = () => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) {
      void v.play()
      setPlaying(true)
    } else {
      v.pause()
      setPlaying(false)
    }
  }

  return (
    <>
      <div className="absolute inset-0 -z-10 overflow-hidden bg-ink">
        <img
          src={imgSrc(IMG.heroPoster)}
          srcSet={imgSrcSet(IMG.heroPoster)}
          sizes="100vw"
          width={IMG.heroPoster.width}
          height={IMG.heroPoster.height}
          alt=""
          fetchPriority="high"
          className="h-full w-full object-cover object-[60%_50%]"
        />
        {allowed && (
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
            src={`${import.meta.env.BASE_URL}video/hero-loop.mp4`}
            poster={imgSrc(IMG.heroPoster, 1920)}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
          />
        )}
        <div className="absolute inset-0 bg-ink/10" />
        <div className="absolute inset-0 bg-linear-to-t from-ink/95 via-ink/30 to-transparent" />
        <div className="absolute inset-0 bg-linear-to-r from-ink/75 via-ink/10 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-ink/70 to-transparent" />
      </div>

      {allowed && (
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? 'Pause background video' : 'Play background video'}
          className="absolute right-6 bottom-8 z-10 hidden h-11 w-11 items-center justify-center rounded-full border border-cream/30 text-cream/80 transition-colors hover:border-gold hover:text-gold md:flex lg:right-16"
        >
          {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
        </button>
      )}
    </>
  )
}
