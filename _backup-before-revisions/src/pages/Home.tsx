import { Link } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import { IMG } from '../data/images'
import { site } from '../data/site'
import { Img } from '../components/Img'
import { Button } from '../components/Button'
import { Reveal } from '../components/Reveal'
import { HeroVideo } from '../components/HeroVideo'
import { usePageMeta } from '../hooks/usePageMeta'

const offerings = [
  {
    n: '01',
    title: 'Private Dining',
    text: 'Multi-course dinners plated at your table, from the first bite to the last spoonful of dessert.',
    img: IMG.burrata,
    pos: 'object-center',
    to: '/menu',
    cta: 'View the menu',
  },
  {
    n: '02',
    title: 'Event Catering',
    text: 'Buffets, grazing tables and boards, prepared for celebrations big and small.',
    img: IMG.buffet,
    pos: 'object-[30%_50%]',
    to: '/events',
    cta: 'Plan an event',
  },
  {
    n: '03',
    title: 'Handmade Pasta',
    text: 'Ravioli, gnocchi and fettuccine shaped by hand, in the colours and fillings of the season.',
    img: IMG.ravioli,
    pos: 'object-[50%_50%]',
    to: '/menu',
    cta: 'Explore pasta',
  },
]

const occasions = ['Private dinners', 'Buffets & catering', 'Grazing tables & boards', 'Holiday & seasonal menus']

export default function Home() {
  usePageMeta(
    'Boujee Foods | Private Chef & Catering in the GTA & York Region',
    'Private dining, handcrafted Italian cuisine and exceptional catering by Chef Marco. Serving the Greater Toronto Area and York Region, Ontario.',
  )

  return (
    <>
      {/* HERO */}
      <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden">
        <HeroVideo />
        <div className="container-x pt-40 pb-24 md:pb-32">
          <p className="eyebrow mb-8">Private Chef &amp; Bespoke Catering</p>
          <h1 className="display max-w-5xl text-[clamp(2.9rem,8vw,7.25rem)] text-cream">
            An Elevated Dining Experience, <em className="font-light text-gold-soft">Wherever You Are.</em>
          </h1>
          <p className="mt-8 max-w-xl text-base text-cream/80 md:text-lg">
            Private dining, handcrafted Italian cuisine, and exceptional catering experiences by {site.chef}.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button to="/menu">Explore Menu</Button>
            <Button to="/events#inquiry" variant="outline">Plan Your Event</Button>
          </div>
        </div>
        <a
          href="#chef"
          aria-label="Scroll to content"
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-cream/60 transition-colors hover:text-gold md:block"
        >
          <ChevronDown className="h-6 w-6" aria-hidden="true" />
        </a>
      </section>

      {/* SERVICE STRIP */}
      <div className="border-y border-cream/10 bg-charcoal">
        <p className="container-x py-5 text-center text-[0.68rem] font-medium uppercase tracking-[0.32em] text-cream/55">
          Private Dining <span className="mx-3 text-gold">&middot;</span> Handmade Pasta{' '}
          <span className="mx-3 text-gold">&middot;</span> Event Catering{' '}
          <span className="mx-3 hidden text-gold sm:inline">&middot;</span>
          <span className="hidden sm:inline">Serving the {site.serviceArea}</span>
        </p>
      </div>

      {/* MEET THE CHEF */}
      <section id="chef" className="bg-cream py-24 text-charcoal md:py-36">
        <div className="container-x grid items-center gap-14 md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-5">
            <div className="relative mx-auto max-w-md md:max-w-none">
              <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-full border border-gold md:translate-x-6 md:translate-y-6" />
              <Img
                asset={IMG.chef}
                sizes="(min-width: 768px) 40vw, 90vw"
                className="relative aspect-[5/6] w-full rounded-t-full object-cover object-[50%_30%]"
              />
            </div>
          </Reveal>
          <Reveal className="md:col-span-6 md:col-start-7" delay={150}>
            <p className="eyebrow">Meet the Chef</p>
            <h2 className="display mt-6 text-5xl md:text-7xl">{site.chef}</h2>
            <div className="mt-8 max-w-lg space-y-5 text-base text-charcoal/75 md:text-lg">
              <p>
                Handmade pasta, Italian-inspired plates and a table set wherever you gather. Boujee Foods is a private
                chef and catering experience built around the food that Marco loves to make.
              </p>
              <p>
                From intimate dinners to full catered celebrations, every menu is prepared with care for guests across
                the {site.serviceArea}.
              </p>
            </div>
            <div className="mt-10">
              <Button to="/about" variant="text" className="!text-charcoal border-charcoal/30 hover:!border-charcoal">
                Read the story
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FEATURED OFFERINGS */}
      <section className="bg-charcoal py-24 md:py-36">
        <div className="container-x">
          <Reveal className="mb-16 grid gap-6 md:mb-24 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="eyebrow">What We Do</p>
              <h2 className="display mt-6 text-5xl md:text-7xl">Three ways to gather</h2>
            </div>
            <p className="max-w-md text-cream/65 md:col-span-4 md:col-start-9">
              Whether it is a table for eight or a room for a hundred, the food is made by hand and brought to you.
            </p>
          </Reveal>

          <div className="grid gap-16 md:grid-cols-3 md:gap-8 lg:gap-12">
            {offerings.map((o, i) => (
              <Reveal key={o.title} delay={i * 120} className={i === 1 ? 'md:mt-20' : ''}>
                <Link to={o.to} className="group block" aria-label={`${o.title}: ${o.cta}`}>
                  <div className="aspect-[4/5] overflow-hidden bg-ink">
                    <Img
                      asset={o.img}
                      sizes="(min-width: 768px) 30vw, 90vw"
                      className={`h-full w-full object-cover ${o.pos} transition-transform duration-[1400ms] ease-luxe group-hover:scale-[1.045]`}
                    />
                  </div>
                  <div className="mt-6 flex items-baseline gap-4">
                    <span className="text-xs tracking-[0.3em] text-gold">{o.n}</span>
                    <h3 className="display text-4xl md:text-[2.6rem]">{o.title}</h3>
                  </div>
                  <p className="mt-4 max-w-sm text-sm text-cream/65">{o.text}</p>
                  <span className="mt-5 inline-block border-b border-gold/40 pb-1 text-[0.7rem] font-medium uppercase tracking-[0.24em] text-gold transition-colors group-hover:border-gold">
                    {o.cta}
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SIGNATURE DISHES */}
      <section className="bg-cream py-24 text-charcoal md:py-36">
        <div className="container-x">
          <Reveal className="mb-14 flex flex-col gap-6 md:mb-20 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">From the Kitchen</p>
              <h2 className="display mt-6 text-5xl md:text-7xl">Signature dishes</h2>
            </div>
            <Button to="/menu" variant="text" className="!text-charcoal border-charcoal/30 hover:!border-charcoal self-start md:self-auto">
              Full menu
            </Button>
          </Reveal>

          <div className="grid gap-12 md:grid-cols-12 md:gap-8">
            <Reveal className="md:col-span-5">
              <figure>
                <Img asset={IMG.gnocchi} sizes="(min-width: 768px) 42vw, 92vw" className="aspect-[3/4] w-full object-cover" />
                <figcaption className="display mt-5 text-3xl">Handmade Gnocchi</figcaption>
              </figure>
            </Reveal>
            <Reveal className="md:col-span-4 md:mt-28" delay={120}>
              <figure>
                <Img asset={IMG.chowder} sizes="(min-width: 768px) 34vw, 92vw" className="aspect-[4/5] w-full object-cover" />
                <figcaption className="display mt-5 text-3xl">Seafood Chowder</figcaption>
              </figure>
            </Reveal>
            <Reveal className="md:col-span-3 md:mt-10" delay={240}>
              <figure>
                <Img asset={IMG.tenderloin} sizes="(min-width: 768px) 25vw, 92vw" className="aspect-[3/4] w-full object-cover" />
                <figcaption className="display mt-5 text-3xl">Tenderloin &amp; Shrimp</figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* EVENTS PREVIEW */}
      <section className="overflow-hidden bg-charcoal py-24 md:py-36">
        <div className="container-x grid items-center gap-20 md:grid-cols-12 md:gap-8">
          <Reveal className="relative md:col-span-7">
            <Img asset={IMG.champagne} sizes="(min-width: 768px) 58vw, 92vw" className="aspect-[4/3] w-full object-cover" />
            <div className="absolute -bottom-10 -right-2 w-[34%] border-[10px] border-charcoal md:-right-10">
              <Img asset={IMG.thanksgiving} sizes="(min-width: 768px) 20vw, 34vw" className="aspect-[3/4] w-full object-cover" />
            </div>
          </Reveal>
          <Reveal className="md:col-span-4 md:col-start-9" delay={150}>
            <p className="eyebrow">Celebrations</p>
            <h2 className="display mt-6 text-5xl md:text-6xl">Every occasion, set with intention.</h2>
            <ul className="mt-10 border-t border-cream/15">
              {occasions.map((o) => (
                <li key={o} className="border-b border-cream/15 py-4 font-serif text-xl text-cream/85">
                  {o}
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <Button to="/events" variant="text">Explore events</Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative isolate flex min-h-[78svh] items-center overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Img asset={IMG.cta} sizes="100vw" alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-ink/55" />
          <div className="absolute inset-0 bg-linear-to-t from-ink/70 via-transparent to-ink/40" />
        </div>
        <Reveal className="container-x py-28 text-center">
          <p className="eyebrow">Book Chef Marco</p>
          <h2 className="display mx-auto mt-6 max-w-4xl text-[clamp(2.6rem,6vw,5.5rem)]">
            Planning something worth <em className="text-gold-soft">gathering for?</em>
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-cream/75">
            Tell us about your event and we will build a menu around it. Serving the {site.serviceArea}.
          </p>
          <div className="mt-10 flex justify-center">
            <Button to="/events#inquiry">Plan Your Event</Button>
          </div>
        </Reveal>
      </section>
    </>
  )
}
