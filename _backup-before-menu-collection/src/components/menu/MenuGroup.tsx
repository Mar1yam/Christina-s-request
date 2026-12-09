import type { Group, Item, Price } from '../../data/menu'
import { Img } from '../Img'

interface Props {
  group: Group
  review: boolean
}

function Flag({ children }: { children: string }) {
  return (
    <p className="mt-3 border-l-2 border-gold bg-gold/10 px-3 py-2 text-xs leading-relaxed text-charcoal">
      <strong className="font-semibold uppercase tracking-widest text-[0.65rem]">Confirm: </strong>
      {children}
    </p>
  )
}

function PriceCell({ price, review }: { price: Price; review: boolean }) {
  if (price.amount === null) {
    if (!review) return null
    return (
      <span className="flex items-baseline gap-2 text-gold-ink">
        {price.label && <span className="text-[0.65rem] uppercase tracking-widest text-charcoal/50">{price.label}</span>}
        <span className="text-xs italic">TBC {price.source ? `(${price.source})` : ''}</span>
      </span>
    )
  }
  return (
    <span className="flex items-baseline gap-2">
      {price.label && <span className="text-[0.68rem] uppercase tracking-widest text-charcoal/65">{price.label}</span>}
      <span className="font-serif text-xl text-charcoal tabular-nums md:text-[1.35rem]">{price.amount}</span>
    </span>
  )
}

function MenuItem({ item, seasonal, review }: { item: Item; seasonal?: boolean; review: boolean }) {
  const visible = (item.prices ?? []).filter((x) => review || x.amount !== null)
  const hasPrices = (item.prices ?? []).length > 0
  const showInquire = hasPrices && visible.length === 0 && !seasonal
  return (
    <li className="py-5 first:pt-0">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h4 className="font-serif text-xl leading-snug text-charcoal md:text-[1.4rem]">
          {item.tag && (
            <span className="mr-3 align-middle text-[0.62rem] font-medium uppercase tracking-[0.22em] text-gold-ink">{item.tag}</span>
          )}
          {item.name}
        </h4>
        {(visible.length > 0 || showInquire) && (
          <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
            {visible.map((p, i) => (
              <PriceCell key={i} price={p} review={review} />
            ))}
            {showInquire && <span className="text-[0.68rem] uppercase tracking-widest text-charcoal/65">Inquire</span>}
          </div>
        )}
      </div>
      {item.description && <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-charcoal/80 md:text-[0.9375rem]">{item.description}</p>}
      {review && item.flag && <Flag>{item.flag}</Flag>}
    </li>
  )
}

export function MenuGroup({ group, review }: Props) {
  return (
    <section className="grid gap-8 border-t border-charcoal/15 py-12 lg:grid-cols-[minmax(0,17rem)_1fr] lg:gap-16 lg:py-16">
      <header>
        {group.kicker && <p className="eyebrow mb-3 text-gold-ink">{group.kicker}</p>}
        <h3 className="display text-3xl text-charcoal md:text-4xl">{group.title}</h3>
        {group.subtitle && <p className="mt-3 text-sm text-charcoal/75">{group.subtitle}</p>}
        {group.priceLine && <p className="mt-4 font-serif text-2xl text-gold-ink">{group.priceLine}</p>}
        {group.seasonal && !review && (
          <p className="mt-4 text-xs uppercase tracking-widest text-charcoal/55">Past menu · pricing on request</p>
        )}
        {group.image && (
          <Img
            asset={group.image}
            sizes="(min-width: 1024px) 17rem, 20rem"
            className={`mt-6 aspect-[4/3] w-full max-w-xs object-cover lg:max-w-none ${group.imagePosition ?? ''}`}
          />
        )}
        {review && group.flag && <Flag>{group.flag}</Flag>}
      </header>
      <ul
        className={`divide-y divide-charcoal/10 ${group.columns === 2 ? 'md:grid md:grid-cols-2 md:gap-x-14 md:divide-y-0 [&>li]:border-b [&>li]:border-charcoal/10' : ''}`}
      >
        {group.items.map((item) => (
          <MenuItem key={item.name + (item.tag ?? '')} item={item} seasonal={group.seasonal} review={review} />
        ))}
      </ul>
    </section>
  )
}
