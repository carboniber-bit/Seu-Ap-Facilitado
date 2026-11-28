import { Doc, Home, Shield } from './Icons'
import { Section, Tag } from './ui'

const services = [
  {
    icon: <Home />,
    title: 'Escolher o empreendimento',
    text: 'Lançamentos e obras na planta em Osasco, Barueri e Alphaville, escolhidos pelo seu orçamento, bairro e prazo.',
  },
  {
    icon: <Shield />,
    title: 'Negociar com clareza',
    text: 'Cada valor e cada condição explicados antes de você decidir. Sem letra miúda e sem pressa.',
  },
  {
    icon: <Doc />,
    title: 'Resolver a papelada',
    text: 'Contrato, financiamento e documentação acompanhados até a entrega das chaves.',
  },
]

export default function Services() {
  return (
    <Section id="servicos">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Tag>Serviços</Tag>
          <h2 className="mt-5 text-[clamp(1.9rem,4vw,3.2rem)] font-semibold leading-tight tracking-tight">
            <span className="text-gold">Comprar na planta fica mais simples</span> quando alguém cuida de
            tudo com você.
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-3 lg:col-span-8">
          {services.map((s) => (
            <article
              key={s.title}
              className="group flex min-h-72 flex-col justify-between rounded-3xl border border-dashed border-line bg-surface p-6 transition-colors hover:border-gold/60"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold text-black">
                {s.icon}
              </span>
              <div>
                <h3 className="text-lg font-semibold text-gold">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">{s.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  )
}
