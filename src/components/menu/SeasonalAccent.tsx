import type { Accent } from '../../data/menu'

/** Small line-drawn ornament shown above a seasonal menu's title. Uses the brand gold only. */
export function SeasonalAccent({ accent }: { accent: Accent }) {
  const common = {
    'aria-hidden': true,
    className: 'mb-5 h-7 w-auto text-gold-ink',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.1,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  }

  if (accent === 'christmas') {
    // holly sprig: two leaves and three berries
    return (
      <svg viewBox="0 0 64 28" {...common}>
        <path d="M31 15c-4-1-7-4-9-8 1 2-2 3-3 2 1 2-1 4-3 3 1 2 0 4-2 4 3 2 8 2 12 0 2-1 4-1 5-1z" />
        <path d="M31 15c-4-1-7-4-9-8M31 15c-5 0-10-1-15 0" opacity=".55" />
        <path d="M33 15c4-1 7-4 9-8-1 2 2 3 3 2-1 2 1 4 3 3-1 2 0 4 2 4-3 2-8 2-12 0-2-1-4-1-5-1z" />
        <path d="M33 15c4-1 7-4 9-8M33 15c5 0 10-1 15 0" opacity=".55" />
        <circle cx="29.5" cy="19.5" r="2.4" fill="currentColor" stroke="none" />
        <circle cx="34.5" cy="19.5" r="2.4" fill="currentColor" stroke="none" />
        <circle cx="32" cy="23.5" r="2.4" fill="currentColor" stroke="none" />
      </svg>
    )
  }

  if (accent === 'valentine') {
    // a single fine-line heart between two short rules
    return (
      <svg viewBox="0 0 64 28" {...common}>
        <path d="M6 14h16M42 14h16" opacity=".55" />
        <path d="M32 21c-5-3.5-8-6.4-8-9.6 0-2.4 1.8-4.2 4-4.2 1.7 0 3.1 1 4 2.4.9-1.4 2.3-2.4 4-2.4 2.2 0 4 1.8 4 4.2 0 3.2-3 6.1-8 9.6z" />
      </svg>
    )
  }

  // floral: a small five-petal bloom between two short rules
  return (
    <svg viewBox="0 0 64 28" {...common}>
      <path d="M6 14h14M44 14h14" opacity=".55" />
      {[0, 72, 144, 216, 288].map((r) => (
        <ellipse key={r} cx="32" cy="8.6" rx="2.9" ry="4.6" transform={`rotate(${r} 32 14)`} />
      ))}
      <circle cx="32" cy="14" r="1.9" fill="currentColor" stroke="none" />
    </svg>
  )
}
