import { Link } from 'react-router-dom'
import { IMG } from '../data/images'
import type { ImageAsset } from '../data/images'
import { site } from '../data/site'
import { Img } from '../components/Img'
import { Reveal } from '../components/Reveal'
import { InquiryForm } from '../components/InquiryForm'
import { usePageMeta } from '../hooks/usePageMeta'

interface Service {
  n: string
  title: string
  text: string
  points: string[]
  menuTab: string
  img: ImageAsset
  pos: string
  dark: boolean
}

// Descriptions reuse the homepage and menu copy. Nothing about capacity, lead time or travel is stated because the client has not supplied it.
const services: Service[] = [
  {
    n: '01',
    title: 'Private Dining',
    text: 'Multi-course dinners plated at your table, from the first bite to the last spoonful of dessert.',
    points: ["Fine Dining menu: hors d'oeuvres, soups and salads, pasta, mains, dessert", "Chef's three-course dinner", 'Handmade pasta, plated'],
    menuTab: 'private-dining',
    img: IMG.platedRavioli,
    pos: 'object-center',
    dark: false,
  },
  {
    n: '02',
    title: 'Event Catering',
    text: 'Buffets, grazing tables and boards, prepared for celebrations big and small.',
    points: ['Boujee Buffet', 'Trays, platters and homemade lasagna', 'Grazing tables, boards and boxes'],
    menuTab: 'catering',
    img: IMG.buffet,
    pos: 'object-[30%_50%]',
    dark: true,
  },
  {
    n: '03',
    title: 'Holidays & Special Occasions',
    text: 'Seasonal menus for the dates that matter. Chef Marco has made menus for Valentine’s Day, Mother’s Day and more.',
    points: ['Heart-shaped pasta and charcuterie boxes', 'Festive boards', 'Ask what is available for your date'],
    menuTab: 'seasonal',
    img: IMG.thanksgivingTable,
    pos: 'object-center',
    dark: false,
  },
]

const steps = [
  ['Tell us about it', 'Share the occasion, the date, your guest count and any dietary needs.'],
  ['We build the menu', 'Chef Marco recommends a menu around your event and sends a quote.'],
  ['We bring the table', 'The food is made by hand and brought to you.'],
]

export default function Events() {
  usePageMeta(
    'Events & Contact | Boujee Foods Private Chef & Catering',
    'Plan a private dinner, catered event or holiday menu with Chef Marco. Serving the Greater Toronto Area and York Region, Ontario.',
  )

  return (
    <>
      {/* INTRO */}
      <section className="bg-charcoal pt-36 pb-20 text-cream md:pt-44 md:pb-28">
        <div className="container-x">
          <p className="eyebrow mb-6">Events &amp; Contact</p>
          <h1 className="display max-w-4xl text-[clamp(2.8rem,7vw,6rem)]">
            Let’s plan your table, <em className="font-light text-gold-soft">wherever it is.</em>
          </h1>
          <p className="mt-8 max-w-xl text-base text-cream/80 md:text-lg">
            Private dinners, catered celebrations and seasonal menus for guests across the {site.serviceArea}.
          </p>
          <div className="mt-10 flex flex-col gap-4 text-cream sm:flex-row sm:gap-10">
            <a href={site.phoneHref} className="font-serif text-2xl transition-colors hover:text-gold">{site.phone}</a>
            <a href={`mailto:${site.email}`} className="font-serif text-2xl transition-colors hover:text-gold">{site.email}</a>
          </div>
        </div>
      </section>

      {/* SERVICES, alternating */}
      {services.map((s, i) => (
        <section key={s.title} className={`${s.dark ? 'bg-charcoal text-cream' : 'bg-cream text-charcoal'} py-20 md:py-28`}>
          <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className={`lg:col-span-6 ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
              <Img asset={s.img} sizes="(min-width: 1024px) 48vw, 100vw" className={`aspect-[4/5] w-full object-cover sm:aspect-[4/3] lg:aspect-[4/5] ${s.pos}`} />
            </Reveal>
            <Reveal className={`lg:col-span-5 ${i % 2 === 1 ? 'lg:order-1' : 'lg:col-start-8'}`} delay={120}>
              <p className={`eyebrow mb-5 ${s.dark ? '' : 'text-gold-ink'}`}>{s.n}</p>
              <h2 className="display text-4xl md:text-6xl">{s.title}</h2>
              <p className={`mt-6 max-w-md text-base md:text-lg ${s.dark ? 'text-cream/75' : 'text-charcoal/75'}`}>{s.text}</p>
              <ul className={`mt-8 border-t ${s.dark ? 'border-cream/15' : 'border-charcoal/15'}`}>
                {s.points.map((p) => (
                  <li key={p} className={`border-b py-3 font-serif text-lg ${s.dark ? 'border-cream/15 text-cream/85' : 'border-charcoal/15 text-charcoal/85'}`}>{p}</li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
                <Link
                  to={`/menu#${s.menuTab}`}
                  className={`border-b pb-1 text-[0.7rem] font-medium uppercase tracking-[0.24em] transition-colors ${s.dark ? 'border-gold/40 text-gold hover:border-gold' : 'border-charcoal/30 text-charcoal hover:border-charcoal'}`}
                >
                  See the menu
                </Link>
                <a
                  href="#inquiry"
                  className={`border-b pb-1 text-[0.7rem] font-medium uppercase tracking-[0.24em] transition-colors ${s.dark ? 'border-gold/40 text-gold hover:border-gold' : 'border-charcoal/30 text-charcoal hover:border-charcoal'}`}
                >
                  Inquire
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      ))}

      {/* HOW IT WORKS */}
      <section className="bg-cream pb-20 text-charcoal md:pb-28">
        <div className="container-x">
          <ol className="grid gap-10 border-t border-charcoal/15 pt-12 md:grid-cols-3 md:gap-12">
            {steps.map(([t, d], i) => (
              <li key={t}>
                <span className="text-xs tracking-[0.3em] text-gold-ink">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="display mt-3 text-3xl">{t}</h3>
                <p className="mt-3 max-w-xs text-sm text-charcoal/70">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* INQUIRY */}
      <section id="inquiry" className="scroll-mt-20 bg-ink py-20 text-cream md:py-28">
        <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow mb-5">Inquire</p>
            <h2 className="display text-4xl md:text-5xl">Tell us about your event.</h2>
            <p className="mt-6 text-cream/70">We will build a menu around it. Prefer to talk? Call or message directly.</p>
            <dl className="mt-10 space-y-6 text-sm">
              <div>
                <dt className="eyebrow mb-2">Phone</dt>
                <dd><a href={site.phoneHref} className="font-serif text-xl hover:text-gold">{site.phone}</a></dd>
              </div>
              <div>
                <dt className="eyebrow mb-2">Email</dt>
                <dd><a href={`mailto:${site.email}`} className="font-serif text-xl hover:text-gold">{site.email}</a></dd>
              </div>
              <div>
                <dt className="eyebrow mb-2">Follow</dt>
                <dd className="flex flex-col gap-1 text-cream/80">
                  <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gold">Instagram {site.instagramHandle}</a>
                  <a href={site.facebookUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gold">Facebook {site.facebookHandle}</a>
                </dd>
              </div>
              <div>
                <dt className="eyebrow mb-2">Service area</dt>
                <dd className="text-cream/80">{site.serviceArea}</dd>
              </div>
            </dl>
          </Reveal>
          <Reveal className="relative lg:col-span-8" delay={120}>
            <InquiryForm />
          </Reveal>
        </div>
      </section>
    </>
  )
}
