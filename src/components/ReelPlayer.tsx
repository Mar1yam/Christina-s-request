import { useRef, useState } from 'react'
import { Img } from './Img'
import { IMG } from '../data/images'

/** Click-to-play: nothing from the 9 MB video is downloaded until the visitor presses play. */
export function ReelPlayer() {
  const [playing, setPlaying] = useState(false)
  const ref = useRef<HTMLVideoElement>(null)

  if (playing) {
    return (
      <video
        ref={ref}
        src={`${import.meta.env.BASE_URL}video/about-reel.mp4`}
        poster={`${import.meta.env.BASE_URL}images/about-reel-poster-1280.webp`}
        controls
        autoPlay
        playsInline
        preload="auto"
        className="aspect-video w-full bg-ink"
      >
        Your browser does not support embedded video.
      </video>
    )
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label="Play the Boujee Foods film"
      className="group relative block aspect-video w-full overflow-hidden bg-ink"
    >
      <Img asset={IMG.reelPoster} sizes="(min-width: 1024px) 1100px, 100vw" className="h-full w-full object-cover transition-transform duration-[1200ms] ease-luxe group-hover:scale-[1.03]" />
      <span aria-hidden="true" className="absolute inset-0 bg-ink/35 transition-colors duration-500 group-hover:bg-ink/20" />
      <span aria-hidden="true" className="absolute top-1/2 left-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-cream/70 text-cream transition-all duration-500 group-hover:border-gold group-hover:text-gold md:h-24 md:w-24">
        <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7" fill="currentColor"><path d="M7 4.5v15l13-7.5z" /></svg>
      </span>
    </button>
  )
}
