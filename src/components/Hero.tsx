import { waLink } from '../lib'
import Facade from './Facade'
import { Chat, Key } from './Icons'
import { Button, Section } from './ui'

const cards = [
  {
    icon: <Key />,
    title: 'Encontre o seu AP',
    text: 'Conte o que você procura e a gente apresenta opções que cabem no seu bolso.',
  },
  {
    icon: <Chat />,
    title: 'Fale com um corretor',
    text: 'Atendimento direto, sem robô. Tire todas as dúvidas antes de decidir.',
  },
]

export default function Hero() {
  return (
    <Section id="topo" className="relative isolate min-h-[100svh] overflow-hidden">
      <Facade className="absolute inset-0 -z-20 h-full w-full opacity-90" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black via-black/70 to-black/10" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-transparent to-black/60" />

      <div className="mx-auto grid min-h-[100svh] max-w-[1320px] grid-cols-1 gap-10 px-5 pb-12 pt-28 md:px-8 lg:grid-cols-12 lg:items-end">
        <div className="flex flex-col justify-end lg:col-span-7">
          <p className="animate-rise text-xs font-medium tracking-wide text-white/70">
            Imobiliária em Osasco, SP
          </p>
          <h1
            className="animate-rise mt-5 text-[clamp(2.6rem,7vw,5.6rem)] font-semibold leading-[1.02] tracking-tight"
            style={{ animationDelay: '.1s' }}
          >
            <span className="block text-gold">Seu AP facilitado.</span>
            <span className="block">Do primeiro clique à chave na mão.</span>
          </h1>
          <p
            className="animate-rise mt-6 max-w-md text-base leading-relaxed text-white/75"
            style={{ animationDelay: '.25s' }}
          >
            Consultoria do início ao fim para quem quer comprar com segurança, entender cada etapa e
            fechar negócio com gente de confiança.
          </p>
          <div className="animate-rise mt-9 flex flex-wrap gap-3" style={{ animationDelay: '.4s' }}>
            <Button href={waLink()} external>
              Chamar no WhatsApp
            </Button>
            <Button href="#processo" variant="outline">
              Ver como funciona
            </Button>
          </div>
        </div>

        <div className="animate-rise flex flex-col gap-4 lg:col-span-5 lg:pb-2" style={{ animationDelay: '.3s' }}>
          {cards.map((c) => (
            <article
              key={c.title}
              className="border border-dashed border-line bg-black/55 p-6 backdrop-blur-sm"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-black">
                {c.icon}
              </span>
              <h2 className="mt-5 text-lg font-semibold text-gold">{c.title}</h2>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/70">{c.text}</p>
            </article>
          ))}
        </div>
      </div>
    </Section>
  )
}
