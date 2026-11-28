import type { ReactNode } from 'react'
import { Arrow } from './Icons'

type BtnProps = {
  href: string
  children: ReactNode
  variant?: 'gold' | 'outline'
  external?: boolean
  className?: string
}

/** Botão com "cápsula" de seta, como na referência Court Club. */
export function Button({ href, children, variant = 'gold', external, className = '' }: BtnProps) {
  const gold = variant === 'gold'
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`group ${className.includes('hidden') ? '' : 'inline-flex'} min-h-12 items-stretch rounded-full border text-sm font-semibold transition-colors ${
        gold
          ? 'border-gold bg-gold text-black hover:bg-gold-soft hover:border-gold-soft'
          : 'border-white/70 bg-black text-white hover:border-gold hover:text-gold'
      } ${className}`}
    >
      <span className="flex items-center px-5">{children}</span>
      <span
        className={`m-1 flex w-10 items-center rounded-full justify-center transition-transform group-hover:translate-x-0.5 ${
          gold ? 'bg-black text-gold' : 'bg-gold text-black'
        }`}
      >
        <Arrow width={16} height={16} />
      </span>
    </a>
  )
}

/** Rótulo entre colchetes, igual à referência. */
export function Tag({ children }: { children: ReactNode }) {
  return <p className="text-xs font-medium tracking-wide text-mist">[ {children} ]</p>
}

export function Section({
  id,
  children,
  className = '',
}: {
  id?: string
  children: ReactNode
  className?: string
}) {
  return (
    <section id={id} className={`border-b border-dashed border-line ${className}`}>
      {children}
    </section>
  )
}
