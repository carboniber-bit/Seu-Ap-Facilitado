import ScrollFloat from './ScrollFloat'
import Videos from './Videos'
import { Section, Tag } from './ui'

const steps = [
  {
    title: 'Conversa inicial',
    text: 'Você conta o que busca, o orçamento e o prazo. A gente ouve antes de indicar qualquer coisa.',
  },
  {
    title: 'Escolha do empreendimento',
    text: 'Apresentamos lançamentos e obras em andamento em Osasco, Barueri e Alphaville, explicando planta, localização e construtora.',
  },
  {
    title: 'Visita e negociação',
    text: 'Acompanhamos você no stand e no decorado e negociamos entrada e condições de pagamento com transparência.',
  },
  {
    title: 'Contrato e chaves',
    text: 'Cuidamos do contrato, da documentação e do financiamento, e seguimos com você até a entrega das chaves.',
  },
]

export default function Process() {
  return (
    <Section id="processo" className="bg-surface/40">
      <div className="mx-auto max-w-[1320px] px-5 py-20 md:px-8 md:py-28">
        <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Tag>Como funciona</Tag>
            <ScrollFloat effect="blur" splitBy="words" containerClassName="mt-5 text-[clamp(1.9rem,4vw,3.2rem)] font-semibold leading-tight tracking-tight">
              <span className="text-gold">Quatro passos.</span> Você sabe onde está em todos eles.
            </ScrollFloat>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/70">
              Sem surpresa no meio do caminho: a cada etapa o corretor mostra o que já foi feito e o que
              vem a seguir.
            </p>
          </div>
        </div>

        <ol className="flex flex-col gap-5 lg:col-span-7">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className={`relative rounded-3xl border border-dashed border-line bg-black p-6 md:p-8 ${
                i % 2 ? 'lg:ml-16' : 'lg:mr-16'
              }`}
            >
              <span className="absolute -top-px right-6 -translate-y-1/2 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-black">
                Passo {i + 1}
              </span>
              <h3 className="text-xl font-semibold text-gold">{s.title}</h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-white/70">{s.text}</p>
            </li>
          ))}
        </ol>
        </div>
        <Videos />
      </div>
    </Section>
  )
}
