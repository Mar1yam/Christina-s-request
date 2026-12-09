import { Fragment, useCallback, useEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { categories } from '../data/menu'
import { site } from '../data/site'
import { Img } from '../components/Img'
import { Button } from '../components/Button'
import { Reveal } from '../components/Reveal'
import { MenuGroup } from '../components/menu/MenuGroup'
import { usePageMeta } from '../hooks/usePageMeta'

const idFromHash = () => {
  const h = window.location.hash.replace('#', '')
  return categories.some((c) => c.id === h) ? h : categories[0].id
}

export default function Menu() {
  usePageMeta(
    'Menu | Boujee Foods Private Chef & Catering',
    'Explore catering, private dining, grazing boards, handmade pasta and seasonal menus by Chef Marco in the GTA and York Region.',
  )
  const [active, setActive] = useState(idFromHash)
  const review = new URLSearchParams(window.location.search).get('review') === '1'
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const panelTop = useRef<HTMLDivElement>(null)

  const select = useCallback((id: string, focus = false) => {
    setActive(id)
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}#${id}`)
    if (focus) tabRefs.current[categories.findIndex((c) => c.id === id)]?.focus()
  }, [])

  useEffect(() => {
    const onHash = () => setActive(idFromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  // keep the active tab visible in the scrollable bar on small screens
  useEffect(() => {
    const el = tabRefs.current[categories.findIndex((c) => c.id === active)]
    el?.scrollIntoView({ block: 'nearest', inline: 'center' })
  }, [active])

  const onKey = (e: KeyboardEvent, i: number) => {
    const n = categories.length
    const map: Record<string, number> = { ArrowRight: (i + 1) % n, ArrowLeft: (i - 1 + n) % n, Home: 0, End: n - 1 }
    if (e.key in map) {
      e.preventDefault()
      select(categories[map[e.key]].id, true)
    }
  }

  const chooseTab = (id: string) => {
    select(id)
    const top = panelTop.current?.getBoundingClientRect().top ?? 0
    if (top < 0) panelTop.current?.scrollIntoView()
  }

  const cat = categories.find((c) => c.id === active) ?? categories[0]
  const mid = Math.ceil(cat.groups.length / 2)

  return (
    <>
      {/* INTRO */}
      <section className="bg-charcoal pt-40 pb-16 text-cream md:pt-48 md:pb-20">
        <div className="container-x">
          <p className="eyebrow mb-6">The Menu</p>
          <h1 className="display max-w-4xl text-[clamp(2.8rem,7vw,6rem)]">
            Made by hand, <em className="font-light text-gold-soft">shaped around your table.</em>
          </h1>
          <p className="mt-8 max-w-xl text-base text-cream/75 md:text-lg">
            A look at what {site.chef} prepares. Every event is tailored, so use this as a starting point and tell us what you have in mind.
          </p>
          {review && (
            <p className="mt-8 inline-block border border-gold px-4 py-2 text-xs uppercase tracking-widest text-gold">
              Review mode: items marked "Confirm" need the client's answer
            </p>
          )}
        </div>
      </section>

      {/* TABS */}
      <div className="sticky top-[68px] z-30 border-b border-cream/10 bg-ink/95 backdrop-blur md:top-[69px]">
        <div className="container-x">
          <div
            role="tablist"
            aria-label="Menu categories"
            className="-mx-5 flex gap-8 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:justify-center md:gap-14 md:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {categories.map((c, i) => {
              const on = c.id === active
              return (
                <button
                  key={c.id}
                  ref={(el) => {
                    tabRefs.current[i] = el
                  }}
                  role="tab"
                  id={`tab-${c.id}`}
                  aria-selected={on}
                  aria-controls={`panel-${c.id}`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => chooseTab(c.id)}
                  onKeyDown={(e) => onKey(e, i)}
                  className={`relative shrink-0 whitespace-nowrap py-5 text-[0.7rem] font-medium uppercase tracking-[0.22em] transition-colors duration-500 ${
                    on ? 'text-gold' : 'text-cream/60 hover:text-cream'
                  }`}
                >
                  {c.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-px bg-gold transition-opacity duration-500 ${on ? 'opacity-100' : 'opacity-0'}`}
                  />
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* PANEL */}
      <div ref={panelTop} className="scroll-mt-32 bg-cream text-charcoal">
        <div key={cat.id} role="tabpanel" id={`panel-${cat.id}`} aria-labelledby={`tab-${cat.id}`} tabIndex={0} className="menu-fade container-x py-16 outline-none md:py-24">
          <header className="grid items-center gap-10 pb-6 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="eyebrow mb-5 text-gold-ink">{cat.eyebrow}</p>
              <h2 className="display text-4xl md:text-6xl">{cat.title}</h2>
              <p className="mt-6 max-w-md text-base text-charcoal/75">{cat.intro}</p>
              <div className="mt-8">
                <Button to="/events#inquiry">{cat.ctaLabel}</Button>
              </div>
            </div>
            <Img
              asset={cat.image}
              sizes="(min-width: 1024px) 45vw, 100vw"
              className={`aspect-[4/3] w-full object-cover ${cat.imagePosition ?? ''}`}
              priority
            />
          </header>

          {cat.groups.map((g, i) => (
            <Fragment key={g.title + (g.kicker ?? '')}>
              <MenuGroup group={g} review={review} />
              {i === mid - 1 && (
                <div className="grid grid-cols-2 gap-4 pb-12 md:gap-8 lg:pb-16">
                  {cat.accents.map((a) => (
                    <Img
                      key={a.image.name}
                      asset={a.image}
                      sizes="(min-width: 1024px) 45vw, 50vw"
                      className={`aspect-[4/5] w-full object-cover md:aspect-[3/2] ${a.position ?? ''}`}
                    />
                  ))}
                </div>
              )}
            </Fragment>
          ))}
        </div>
      </div>

      {/* CLOSING CTA */}
      <section className="bg-charcoal py-20 text-center text-cream md:py-28">
        <Reveal className="container-x">
          <p className="eyebrow mb-5 justify-center">Custom menus</p>
          <h2 className="display mx-auto max-w-3xl text-4xl md:text-6xl">
            Don't see exactly what you want? <em className="font-light text-gold-soft">Let's build it.</em>
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-cream/75">
            Tell us the occasion, the guest count and any dietary needs. {site.chef} will recommend a menu and a quote.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button to="/events#inquiry">Request a Quote</Button>
            <a href={site.phoneHref} className="inline-flex items-center px-8 py-4 text-[0.72rem] uppercase tracking-[0.24em] text-cream/80 hover:text-gold">
              {site.phone}
            </a>
          </div>
        </Reveal>
      </section>
    </>
  )
}
