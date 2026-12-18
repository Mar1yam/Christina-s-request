import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { categories } from '../data/menu'
import type { Category, MenuDoc } from '../data/menu'
import { site } from '../data/site'
import { Img } from '../components/Img'
import { Button } from '../components/Button'
import { Reveal } from '../components/Reveal'
import { Flag, MenuGroup } from '../components/menu/MenuGroup'
import { SeasonalAccent } from '../components/menu/SeasonalAccent'
import { usePageMeta } from '../hooks/usePageMeta'

const review = new URLSearchParams(window.location.search).get('review') === '1'

/** Draft menus are only listed in review mode. */
const menusOf = (c: Category) => c.menus.filter((m) => review || !m.draft)
const cats = categories.filter((c) => menusOf(c).length > 0)

interface Selection {
  cat: string
  menu: string
}

/** The hash may name a category (#seasonal) or a single menu (#christmas). */
const fromHash = (): Selection => {
  const h = decodeURIComponent(window.location.hash.replace('#', ''))
  const byCat = cats.find((c) => c.id === h)
  if (byCat) return { cat: byCat.id, menu: menusOf(byCat)[0].id }
  for (const c of cats) {
    const m = menusOf(c).find((x) => x.id === h)
    if (m) return { cat: c.id, menu: m.id }
  }
  return { cat: cats[0].id, menu: menusOf(cats[0])[0].id }
}

const setHash = (id: string) =>
  window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}#${id}`)

/** Arrow-key handling shared by both tab lists. */
const arrowTarget = (key: string, i: number, n: number): number | null => {
  const map: Record<string, number> = { ArrowRight: (i + 1) % n, ArrowLeft: (i - 1 + n) % n, Home: 0, End: n - 1 }
  return key in map ? map[key] : null
}

function MenuView({ menu, category }: { menu: MenuDoc; category: Category }) {
  const past = menu.status === 'past'
  return (
    <article>
      <header className={`grid items-center gap-10 pb-6 ${menu.image ? 'lg:grid-cols-2 lg:gap-20' : ''}`}>
        <div className="max-w-xl">
          {menu.accent && <SeasonalAccent accent={menu.accent} />}
          <p className="eyebrow mb-5 text-gold-ink">{category.label}</p>
          <h2 className="display text-4xl md:text-6xl">{menu.title}</h2>
          {menu.description && <p className="mt-6 max-w-md text-base text-charcoal/75">{menu.description}</p>}
          {menu.details && (
            <ul className="mt-5 space-y-1 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-charcoal/65">
              {menu.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          )}
          {menu.priceLine && (!past || review) && <p className="mt-6 font-serif text-2xl text-gold-ink">{menu.priceLine}</p>}
          {past && (
            <p className="mt-6 text-xs uppercase tracking-widest text-charcoal/60">Past menu · Availability and pricing on request</p>
          )}
          <div className="mt-8">
            <Button to="/events#inquiry">{menu.ctaLabel}</Button>
          </div>
          {review && (
            <div className="mt-6">
              {menu.draft && <Flag>Draft menu: hidden from the public site until confirmed.</Flag>}
              {menu.flag && <Flag>{menu.flag}</Flag>}
              <p className="mt-3 text-xs font-semibold uppercase tracking-widest text-charcoal/60">Source files</p>
              <ul className="mt-1 list-disc space-y-1 pl-4 text-xs leading-relaxed text-charcoal/70">
                {menu.sources.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
        {menu.image && (
          <Img
            asset={menu.image}
            sizes="(min-width: 1024px) 45vw, 100vw"
            className={`aspect-[4/3] w-full object-cover ${menu.imagePosition ?? ''}`}
            priority
          />
        )}
      </header>

      {menu.groups.map((g, i) => (
        <Fragment key={(g.title ?? '') + i}>
          <MenuGroup group={g} review={review} hidePrices={past} />
          {menu.photos && i === Math.ceil(menu.groups.length / 2) - 1 && (
            <div className={`grid gap-3 pb-12 md:gap-8 lg:pb-16 ${menu.photos.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}>
              {menu.photos.map((ph) => (
                <Img
                  key={ph.image.name}
                  asset={ph.image}
                  sizes={menu.photos!.length === 3 ? '(min-width: 1024px) 30vw, 33vw' : '(min-width: 1024px) 45vw, 50vw'}
                  className={`aspect-[4/5] w-full object-cover ${ph.position ?? ''}`}
                />
              ))}
            </div>
          )}
        </Fragment>
      ))}
    </article>
  )
}

export default function Menu() {
  usePageMeta(
    'Menu | Boujee Foods Private Chef & Catering',
    'Explore catering, private dining, grazing boards, handmade pasta and seasonal menus by Chef Marco in the GTA and York Region.',
  )
  const [sel, setSel] = useState<Selection>(fromHash)
  const catRefs = useRef<(HTMLButtonElement | null)[]>([])
  const menuRefs = useRef<(HTMLButtonElement | null)[]>([])
  const panelTop = useRef<HTMLDivElement>(null)
  const menuBar = useRef<HTMLDivElement>(null)

  const cat = cats.find((c) => c.id === sel.cat) ?? cats[0]
  const menus = useMemo(() => menusOf(cat), [cat])
  const menu = menus.find((m) => m.id === sel.menu) ?? menus[0]

  useEffect(() => {
    const onHash = () => setSel(fromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  // keep the active category visible in the scrollable bar on small screens
  useEffect(() => {
    catRefs.current[cats.findIndex((c) => c.id === cat.id)]?.scrollIntoView({ block: 'nearest', inline: 'center' })
  }, [cat.id])

  useEffect(() => {
    const bar = menuBar.current
    const tab = menuRefs.current[menus.findIndex((m) => m.id === menu.id)]
    if (!bar || !tab || bar.scrollWidth <= bar.clientWidth) return
    bar.scrollLeft = tab.offsetLeft - bar.offsetLeft - (bar.clientWidth - tab.offsetWidth) / 2
  }, [menu.id, menus])

  const revealPanel = () => {
    const top = panelTop.current?.getBoundingClientRect().top ?? 0
    if (top < 0) panelTop.current?.scrollIntoView()
  }

  const chooseCategory = useCallback((id: string, focus = false) => {
    const c = cats.find((x) => x.id === id) ?? cats[0]
    setSel({ cat: c.id, menu: menusOf(c)[0].id })
    setHash(c.id)
    if (focus) catRefs.current[cats.indexOf(c)]?.focus()
  }, [])

  const chooseMenu = useCallback(
    (id: string, focus = false) => {
      setSel({ cat: cat.id, menu: id })
      setHash(id)
      if (focus) menuRefs.current[menus.findIndex((m) => m.id === id)]?.focus()
    },
    [cat.id, menus],
  )

  const onCatKey = (e: KeyboardEvent, i: number) => {
    const t = arrowTarget(e.key, i, cats.length)
    if (t === null) return
    e.preventDefault()
    chooseCategory(cats[t].id, true)
  }

  const onMenuKey = (e: KeyboardEvent, i: number) => {
    const t = arrowTarget(e.key, i, menus.length)
    if (t === null) return
    e.preventDefault()
    chooseMenu(menus[t].id, true)
  }

  return (
    <>
      {/* INTRO */}
      <section className="bg-charcoal pt-40 pb-16 text-cream md:pt-48 md:pb-20">
        <div className="container-x">
          <p className="eyebrow mb-6">The Menu</p>
          <h1 className="display max-w-4xl text-[clamp(2.8rem,7vw,6rem)]">
            A Taste of <em className="font-light text-gold-soft">Something Exceptional.</em>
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

      {/* CATEGORY TABS */}
      <div className="sticky top-[68px] z-30 border-b border-cream/10 bg-ink/95 backdrop-blur lg:top-[69px]">
        <div className="container-x">
          <div
            role="tablist"
            aria-label="Menu categories"
            className="-mx-5 flex gap-8 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:justify-center md:gap-14 md:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {cats.map((c, i) => {
              const on = c.id === cat.id
              return (
                <button
                  key={c.id}
                  ref={(el) => {
                    catRefs.current[i] = el
                  }}
                  role="tab"
                  id={`tab-${c.id}`}
                  aria-selected={on}
                  aria-controls={`panel-${c.id}`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => {
                    chooseCategory(c.id)
                    revealPanel()
                  }}
                  onKeyDown={(e) => onCatKey(e, i)}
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
      <div ref={panelTop} className="scroll-mt-32 bg-[#f7f7f5] text-charcoal">
        <div role="tabpanel" id={`panel-${cat.id}`} aria-labelledby={`tab-${cat.id}`} className="container-x py-14 md:py-20">
          {/* MENU SELECTOR (only when a category holds more than one menu) */}
          {menus.length > 1 && (
            <div className="sticky top-[128px] z-20 mb-12 border-b border-charcoal/15 bg-[#f7f7f5] md:mb-16 lg:top-[129px]">
              <div
                ref={menuBar}
                role="tablist"
                aria-label={`${cat.label} menus`}
                className="-mb-px flex gap-x-8 gap-y-1 overflow-x-auto pb-px [scrollbar-width:none] md:gap-x-10 xl:flex-wrap xl:overflow-visible [&::-webkit-scrollbar]:hidden"
              >
                {menus.map((m, i) => {
                  const on = m.id === menu.id
                  return (
                    <button
                      key={m.id}
                      ref={(el) => {
                        menuRefs.current[i] = el
                      }}
                      role="tab"
                      id={`menu-tab-${m.id}`}
                      aria-selected={on}
                      aria-controls="menu-panel"
                      tabIndex={on ? 0 : -1}
                      onClick={() => {
                        chooseMenu(m.id)
                        revealPanel()
                      }}
                      onKeyDown={(e) => onMenuKey(e, i)}
                      className={`relative -mb-px shrink-0 whitespace-nowrap border-b py-3 text-left font-serif text-lg transition-colors duration-500 md:text-xl ${
                        on ? 'border-gold text-charcoal' : 'border-transparent text-charcoal/55 hover:text-charcoal'
                      }`}
                    >
                      {m.title}
                      {m.draft && <span className="ml-2 align-middle text-[0.6rem] uppercase tracking-widest text-gold-ink">Draft</span>}
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          <div
            key={menu.id}
            id="menu-panel"
            role={menus.length > 1 ? 'tabpanel' : undefined}
            aria-labelledby={menus.length > 1 ? `menu-tab-${menu.id}` : undefined}
            tabIndex={0}
            className="menu-fade outline-none"
          >
            <MenuView menu={menu} category={cat} />
          </div>
        </div>
      </div>

      {/* CLOSING CTA */}
      <section className="bg-charcoal py-20 text-center text-cream md:py-28">
        <Reveal className="container-x">
          <p className="eyebrow mb-5 justify-center">Custom menus</p>
          <h2 className="display mx-auto max-w-3xl text-4xl md:text-6xl">
            Your Occasion. <em className="font-light text-gold-soft">Your Menu.</em>
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-cream/75">
            From intimate gatherings to grand celebrations, {site.chef} creates personalized menus inspired by your occasion.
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
