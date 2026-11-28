import logo from '../assets/logo.png'
import { CRECI, INSTAGRAM, INSTAGRAM_HANDLE, NAV, REGIOES, PHONE_DISPLAY, waLink } from '../lib'
import { Instagram, Whatsapp } from './Icons'

export default function Footer() {
  return (
    <footer className="mx-auto max-w-[1320px] px-5 pb-10 pt-16 md:px-8">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <img src={logo} alt="Seu Ap Facilitado, a um clique de distância" className="w-40 rounded-full" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/65">
            Seu AP a um clique de distância. Consultoria premium e exclusiva em apartamentos na planta, em construção e prontos.
          </p>
        </div>
        <nav className="md:col-span-3" aria-label="Rodapé">
          <p className="text-xs font-medium text-mist">Navegue</p>
          <ul className="mt-4 space-y-3">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="text-sm text-white/80 hover:text-gold">{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-4">
          <p className="text-xs font-medium text-mist">Fale com a gente</p>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="mt-4 flex items-center gap-2 text-sm text-white/80 hover:text-gold">
            <Whatsapp width={18} height={18} /> {PHONE_DISPLAY}
          </a>
          <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="mt-3 flex items-center gap-2 text-sm text-white/80 hover:text-gold">
            <Instagram width={18} height={18} /> {INSTAGRAM_HANDLE}
          </a>
        </div>
      </div>
      <div className="mt-14 flex flex-col justify-between gap-3 border-t border-dashed border-line pt-6 text-xs text-mist sm:flex-row">
        <p>© 2026 Seu Ap Facilitado. Todos os direitos reservados.</p>
        <p>{CRECI} · {REGIOES}</p>
      </div>
    </footer>
  )
}
