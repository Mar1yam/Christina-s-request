import { Link } from 'react-router-dom'
import { site, nav } from '../data/site'
import { logoCircle, wordmark } from '../data/images'

const svgProps = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const

function PhoneIcon({ className = '' }: { className?: string }) {
  return (
    <svg {...svgProps} className={className}>
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
    </svg>
  )
}

function MailIcon({ className = '' }: { className?: string }) {
  return (
    <svg {...svgProps} className={className}>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-10 6L2 7" />
    </svg>
  )
}

function FacebookIcon({ className = '' }: { className?: string }) {
  return (
    <svg {...svgProps} className={className}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

function InstagramIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-cream/10 bg-ink pt-20 pb-10">
      <div className="container-x">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <img src={wordmark.src} width={wordmark.width} height={wordmark.height} alt="Boujee Foods" className="h-16 w-auto" loading="lazy" />
            <p className="mt-6 max-w-sm text-sm text-cream/60">
              Private dining, handcrafted Italian cuisine and catering by {site.chef}, serving the {site.serviceArea}.
            </p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
            <p className="eyebrow mb-6 flex">Explore</p>
            <ul className="space-y-3">
              {nav.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="text-sm text-cream/70 transition-colors hover:text-gold">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="eyebrow mb-6 flex">Contact</p>
            <ul className="mb-[1.1rem] space-y-[1.1rem] text-sm">
              <li>
                <a href={site.phoneHref} className="inline-flex items-center gap-3 text-cream/70 transition-colors hover:text-gold">
                  <PhoneIcon className="h-5 w-5 shrink-0" />
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="inline-flex items-center gap-3 text-cream/70 transition-colors hover:text-gold">
                  <MailIcon className="h-5 w-5 shrink-0" />
                  {site.email}
                </a>
              </li>
            </ul>
            <div className="flex flex-col items-start gap-[1.1rem] text-sm">
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-sm text-cream/70 transition-colors hover:text-gold"
            >
              <InstagramIcon className="h-5 w-5" />
              {site.instagramHandle}
            </a>
            <a
              href={site.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-sm text-cream/70 transition-colors hover:text-gold"
            >
              <FacebookIcon className="h-5 w-5" />
              {site.facebookHandle}
            </a>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-cream/10 pt-8 text-xs text-cream/40 md:flex-row md:items-center">
          <p>&copy; {new Date().getFullYear()} Boujee Foods. All rights reserved.</p>
          <img src={logoCircle.src} width={logoCircle.width} height={logoCircle.height} alt="" aria-hidden="true" className="h-9 w-auto opacity-90" loading="lazy" />
        </div>
      </div>
    </footer>
  )
}
