import { useState } from 'react'
import emblema from '../assets/emblema.png'
import { NAV, waLink } from '../lib'
import { Close, Menu } from './Icons'
import { Button } from './ui'

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-dashed border-line bg-black/70 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-6 px-5 md:px-8">
        <a href="#topo" className="flex items-center gap-3" aria-label="Seu Ap Facilitado, início">
          <img src={emblema} alt="" className="h-10 w-10 rounded-full" />
          <span className="text-sm font-semibold leading-tight">
            Seu Ap
            <span className="block text-gold">Facilitado</span>
          </span>
        </a>

        <nav className="hidden items-center gap-6 xl:flex" aria-label="Principal">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="text-sm text-white/75 transition-colors hover:text-gold">
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button href={waLink()} external className="hidden md:inline-flex">
            Falar com um corretor
          </Button>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-white xl:hidden"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-dashed border-line bg-black px-5 pb-6 pt-2 xl:hidden" aria-label="Mobile">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="block border-b border-dashed border-line py-4 text-base text-white/85"
            >
              {n.label}
            </a>
          ))}
          <Button href={waLink()} external className="mt-5 w-full justify-between">
            Falar com um corretor
          </Button>
        </nav>
      )}
    </header>
  )
}
