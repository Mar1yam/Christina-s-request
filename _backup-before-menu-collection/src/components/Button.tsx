import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

interface Props {
  to: string
  children: ReactNode
  variant?: 'solid' | 'outline' | 'text'
  className?: string
}

const base =
  'group inline-flex items-center justify-center gap-3 text-[0.72rem] font-medium uppercase tracking-[0.24em] transition-all duration-500 ease-luxe'

const variants = {
  solid: 'bg-gold px-8 py-4 text-ink hover:bg-gold-soft',
  outline: 'border border-cream/40 px-8 py-4 text-cream hover:border-gold hover:text-gold',
  text: 'pb-1 text-gold border-b border-gold/40 hover:border-gold',
} as const

export function Button({ to, children, variant = 'solid', className = '' }: Props) {
  return (
    <Link to={to} className={`${base} ${variants[variant]} ${className}`}>
      <span>{children}</span>
      <ArrowRight
        aria-hidden="true"
        className="h-4 w-4 -translate-x-1 opacity-70 transition-transform duration-500 ease-luxe group-hover:translate-x-0.5 group-hover:opacity-100"
      />
    </Link>
  )
}
