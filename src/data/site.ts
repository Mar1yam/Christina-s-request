// Single source of truth for business facts.
// Only publish values the client has confirmed. Anything marked UNCONFIRMED must stay out of the UI until verified.
export const site = {
  name: 'Boujee Foods',
  chef: 'Chef Marco',
  serviceArea: 'Greater Toronto Area & York Region',
  instagramUrl: 'https://www.instagram.com/boujeeefoods/',
  instagramHandle: '@boujeeefoods',
  facebookUrl: 'https://www.facebook.com/boujeefoods/',
  facebookHandle: '@boujeefoods',
  /** Chef Marco had 16 years of experience in 2024 (client), so he started in 2008. */
  careerStartYear: 2008,
  // Confirmed by the client on 2026-11-17. (A Valentine's flyer shows a different spelling, boujeeefoods@gmail.com; the client's version is used.)
  email: 'boujeefoods@gmail.com',
  phone: '647-201-5428',
  phoneHref: 'tel:+16472015428',
}

export const nav = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Menu', to: '/menu' },
  { label: 'Events & Contact', to: '/events' },
] as const
