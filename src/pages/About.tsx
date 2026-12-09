import { IMG } from '../data/images'
import { site } from '../data/site'
import { Img } from '../components/Img'
import { Button } from '../components/Button'
import { Reveal } from '../components/Reveal'
import { Gallery } from '../components/Gallery'
import { ReelPlayer } from '../components/ReelPlayer'
import { usePageMeta } from '../hooks/usePageMeta'

/**
 * Bio copy is the client's own text (supplied 2026-11-21), lightly typeset.
 * Years of experience is computed from site.careerStartYear (16 years in 2024, per client).
 * CONFIRM WITH CLIENT: "kitchens of Italy", full name "Marco Runco".
 */
const gallery = [
  { asset: IMG.shrimpMartini },
  { asset: IMG.seafoodRavioli },
  { asset: IMG.boardsTable },
  { asset: IMG.pestoPasta },
  { asset: IMG.board },
  { asset: IMG.champagne },
  { asset: IMG.christmasBoard },
  { asset: IMG.rainbowPasta },
  { asset: IMG.burrata },
  { asset: IMG.boardsLine },
  { asset: IMG.dirtyMartini },
  { asset: IMG.ravioliTrio },
  { asset: IMG.potatoes },
  { asset: IMG.treeBox },
  { asset: IMG.gnocchi },
  { asset: IMG.heartBox },
  { asset: IMG.chowder },
  { asset: IMG.boardBites },
  { asset: IMG.thanksgivingTable },
  { asset: IMG.buffet },
  { asset: IMG.easterRavioli },
  { asset: IMG.tenderloin },
]

export default function About() {
  const years = new Date().getFullYear() - site.careerStartYear
  usePageMeta(
    'About Chef Marco Runco | Boujee Foods',
    `Meet Chef Marco Runco, a private chef with ${years} years in the kitchen, known for handmade pasta and artful charcuterie boards. Serving the GTA and York Region.`,
  )

  return (
    <>
      {/* INTRO */}
      <section className="bg-charcoal pt-36 pb-20 text-cream md:pt-44 md:pb-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-6">About</p>
            <h1 className="display text-[clamp(2.8rem,7vw,6rem)]">
              Chef Marco Runco, <em className="font-light text-gold-soft">Over 20 years in the kitchen.</em>
            </h1>
            <p className="mt-8 max-w-xl text-base text-cream/80 md:text-lg">
              A seasoned culinary maestro, renowned for his mastery of pasta creations and artfully crafted charcuterie boards.
            </p>
          </div>
          <div className="lg:col-span-5">
            <Img asset={IMG.chef} sizes="(min-width: 1024px) 40vw, 100vw" priority className="aspect-[4/5] w-full object-cover object-[50%_20%] lg:ml-auto lg:max-w-md" />
          </div>
        </div>
      </section>

      {/* STORY */}
      <section className="bg-cream py-20 text-charcoal md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow mb-5 text-gold-ink">His story</p>
            <h2 className="display text-4xl md:text-5xl">A lifelong affair with pasta.</h2>
          </Reveal>
          <Reveal className="space-y-6 text-base leading-relaxed text-charcoal/80 md:text-lg lg:col-span-7" delay={100}>
            <p>
              Chef Runco’s culinary journey is a testament to his unwavering dedication to the craft. From the bustling kitchens of Italy to the
              vibrant food scenes of cosmopolitan cities, his passion for pasta has been a lifelong affair.
            </p>
            <p>
              With a deep understanding of traditional Italian techniques and a flair for innovation, he transforms humble ingredients into
              exquisite pasta dishes that tantalize the taste buds and warm the soul.
            </p>
          </Reveal>
        </div>
      </section>

      {/* CRAFT */}
      <section className="bg-cream pb-20 text-charcoal md:pb-28">
        <div className="container-x grid gap-16 lg:grid-cols-2 lg:gap-8">
          <Reveal className="grid gap-8">
            <div className="relative aspect-[4/3] w-full min-w-0">
              <div className="absolute inset-y-0 left-0 w-[calc(50%-0.375rem)] overflow-hidden">
                <Img asset={IMG.seafoodRavioli} sizes="(min-width: 1024px) 22vw, 50vw" className="absolute inset-0 h-full w-full object-cover object-[50%_55%]" />
              </div>
              <div className="absolute inset-y-0 right-0 w-[calc(50%-0.375rem)] overflow-hidden">
                <Img asset={IMG.pestoPasta} sizes="(min-width: 1024px) 22vw, 50vw" className="absolute inset-0 h-full w-full object-cover object-[50%_50%]" />
              </div>
            </div>
          </Reveal>
          <Reveal className="grid gap-8 lg:mt-24" delay={120}>
            <div className="relative aspect-[4/3] w-full min-w-0">
              <div className="absolute inset-y-0 left-0 w-[calc(50%-0.375rem)] overflow-hidden">
                <Img asset={IMG.ravioliTrio} sizes="(min-width: 1024px) 22vw, 50vw" className="absolute inset-0 h-full w-full object-cover object-[35%_50%]" />
              </div>
              <div className="absolute inset-y-0 right-0 w-[calc(50%-0.375rem)] overflow-hidden">
                <Img asset={IMG.ravioli} sizes="(min-width: 1024px) 22vw, 50vw" className="absolute inset-0 h-full w-full object-cover object-center" />
              </div>
            </div>
            <div className="lg:pr-12">
              <p className="eyebrow mb-4 text-gold-ink">Pasta</p>
              <p className="text-base leading-relaxed text-charcoal/80">
                Handmade fettuccine, ravioli and gnocchi, shaped by hand.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="bg-charcoal py-20 text-cream md:py-28">
        <Reveal className="container-x max-w-4xl text-center">
          <p className="display text-3xl leading-snug md:text-5xl">
            “Passion, creativity, and <em className="font-light text-gold-soft">a touch of Italian flair.</em>”
          </p>
          <p className="mx-auto mt-10 max-w-2xl text-base leading-relaxed text-cream/75">
            With each dish he creates, Chef Marco Runco brings a piece of his culinary heritage to the table. Whether crafting handmade pasta or
            assembling a stunning charcuterie spread, his dedication to excellence and commitment to quality shine through, leaving a lasting
            impression on diners and fellow chefs alike.
          </p>
        </Reveal>
      </section>

      {/* FILM */}
      <section className="bg-ink py-20 text-cream md:py-28">
        <div className="container-x">
          <Reveal className="mb-10 max-w-xl">
            <p className="eyebrow mb-5">The film</p>
            <h2 className="display text-4xl md:text-5xl">See the table come together.</h2>
          </Reveal>
          <Reveal delay={100}>
            <ReelPlayer />
          </Reveal>
        </div>
      </section>

      {/* GALLERY */}
      <section className="bg-cream py-20 text-charcoal md:py-28">
        <div className="container-x">
          <Reveal className="mb-12 max-w-xl">
            <p className="eyebrow mb-5 text-gold-ink">Gallery</p>
            <h2 className="display text-4xl md:text-5xl">From the kitchen and the table.</h2>
          </Reveal>
          <Gallery items={gallery} />
        </div>
      </section>

      {/* CTA */}
      <section className="bg-charcoal py-20 text-center text-cream md:py-28">
        <Reveal className="container-x">
          <h2 className="display mx-auto max-w-3xl text-4xl md:text-6xl">
            Let {site.chef} cook for <em className="font-light text-gold-soft">your next gathering.</em>
          </h2>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button to="/events#inquiry">Plan Your Event</Button>
            <Button to="/menu" variant="outline">View the Menu</Button>
          </div>
        </Reveal>
      </section>
    </>
  )
}
