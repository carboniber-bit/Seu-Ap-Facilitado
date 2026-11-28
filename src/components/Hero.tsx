import torre from '../assets/hero-torre.jpg'
import dunaWind from '../assets/hero-duna-wind-16x9.jpg'
import dunaWindMobile from '../assets/hero-duna-wind-4x5.jpg'
import { waLink } from '../lib'
import { Button } from './ui'
import ScrollExpandMedia from './ScrollExpandMedia'
import type { ReactNode } from 'react'

/** Dobra inicial no estilo Lindo Lar, com o apartamento no centro e expansão no scroll. */
export default function Hero({ children }: { children: ReactNode }) {
  return (
    <ScrollExpandMedia
      mediaSrc={torre}
      mediaAlt="Torre residencial iluminada à noite"
      secondMediaSrc={dunaWind}
      secondMediaSrcMobile={dunaWindMobile}
      secondMediaAlt="Duas torres residenciais com varandas jardim, iluminadas à noite"
      bgImageSrc={torre}
      titleLeft="Seu AP"
      titleRight="facilitado."
      date="Osasco, SP"
      scrollToExpand="Role para ver mais"
      topIntro={
        <p className="rounded-full border border-white/20 bg-black/40 px-4 py-2 text-xs font-medium text-white/85 backdrop-blur">
          Bem-vindo à Seu Ap Facilitado
        </p>
      }
      intro={
        <div className="flex max-w-xl flex-col items-center gap-5">
          <p className="hidden text-sm leading-relaxed text-white/80 sm:block sm:text-base [@media(max-height:780px)]:!hidden">
            Descubra o apartamento certo para a sua próxima história, com um corretor ao seu lado do
            primeiro clique à chave na mão.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button href="#apartamentos">Descubra seu AP</Button>
            <Button href={waLink()} external variant="outline" className="hidden sm:inline-flex">
              Falar no WhatsApp
            </Button>
          </div>
        </div>
      }
    >
      {children}
    </ScrollExpandMedia>
  )
}
