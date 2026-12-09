import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { nav } from '../data/site'
import { wordmark } from '../data/images'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const solid = scrolled || open

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-luxe ${
        solid ? 'bg-ink/90 py-3 backdrop-blur-md' : 'bg-transparent py-6'
      }`}
    >
      <div className="container-x flex items-center justify-between">
        <Link to="/" aria-label="Boujee Foods, home" className="relative z-50 block">
          <img
            src={wordmark.src}
            width={wordmark.width}
            height={wordmark.height}
            alt="Boujee Foods"
            className={`w-auto transition-all duration-500 ease-luxe ${solid ? 'h-10' : 'h-12 md:h-14'}`}
          />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-10 lg:flex">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-2 text-[0.72rem] font-medium uppercase tracking-[0.24em] transition-colors duration-500 ${
                  isActive ? 'text-gold' : 'text-cream/80 hover:text-cream'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/events#inquiry"
            className="border border-gold/70 px-6 py-3 text-[0.72rem] font-medium uppercase tracking-[0.24em] text-gold transition-all duration-500 ease-luxe hover:bg-gold hover:text-ink"
          >
            Plan Your Event
          </Link>
        </nav>

        <button
          type="button"
          className="relative z-50 -mr-2 p-2 text-cream lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-7 w-7" aria-hidden="true" /> : <Menu className="h-7 w-7" aria-hidden="true" />}
        </button>
      </div>

    </header>
      {open && (
        <div id="mobile-menu" className="menu-fade fixed inset-0 z-40 flex h-[100dvh] flex-col justify-center overflow-y-auto bg-ink px-8 pt-24 pb-10">
          <nav aria-label="Mobile" className="flex flex-col gap-2">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `display border-b border-cream/10 py-5 text-5xl ${isActive ? 'text-gold' : 'text-cream'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <Link
            to="/events#inquiry"
            className="mt-10 bg-gold px-8 py-5 text-center text-[0.75rem] font-medium uppercase tracking-[0.24em] text-ink"
          >
            Plan Your Event
          </Link>
        </div>
      )}
    </>
  )
}
