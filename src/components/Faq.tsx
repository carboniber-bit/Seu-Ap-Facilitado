import ScrollFloat from './ScrollFloat'
import { waLink } from '../lib'
import { Button, Section, Tag } from './ui'

const faqs = [
  {
    q: 'O que significa comprar um apartamento na planta?',
    a: 'Você compra a unidade antes de o prédio ficar pronto, escolhendo a planta, o andar e a posição. A obra acontece depois, e você acompanha até receber as chaves.',
  },
  {
    q: 'Preciso pagar o valor todo antes de receber as chaves?',
    a: 'Normalmente não. Em geral há uma entrada, parcelas durante a obra e o saldo na entrega, que pode ser quitado ou financiado. As condições mudam a cada empreendimento.',
  },
  {
    q: 'Posso financiar o apartamento?',
    a: 'Na maioria dos casos o saldo pode ser financiado por banco, depois da análise de crédito. Um corretor explica como funciona e ajuda com a documentação.',
  },
  {
    q: 'Dá para conhecer o apartamento antes de comprar?',
    a: 'Os empreendimentos costumam ter apartamento decorado para visita. A gente combina o horário e acompanha você na visita.',
  },
  {
    q: 'Quando eu recebo as chaves?',
    a: 'Cada empreendimento tem uma data de entrega prevista em contrato. Por exemplo, o Boreal está previsto para outubro de 2028 e o Máxima para junho de 2029.',
  },
  {
    q: 'Como funciona a consultoria da Seu AP Facilitado?',
    a: 'Conversamos sobre o seu perfil, apresentamos os empreendimentos, acompanhamos visitas e negociação e seguimos com você no contrato e no financiamento até a entrega das chaves.',
  },
  {
    q: 'Quais regiões vocês atendem?',
    a: 'Osasco, Barueri e Alphaville, com apartamentos na planta, em construção e prontos.',
  },
  {
    q: 'Posso comprar na planta para investir?',
    a: 'É uma possibilidade. Conversamos sobre região, planta e prazo para ver se faz sentido para o seu objetivo.',
  },
]

export default function Faq() {
  return (
    <Section id="duvidas">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Tag>Dúvidas</Tag>
            <ScrollFloat effect="blur" splitBy="words" containerClassName="mt-5 text-[clamp(1.9rem,4vw,3.2rem)] font-semibold leading-tight tracking-tight">
              <span className="text-gold">Perguntas</span> que todo mundo faz antes de comprar.
            </ScrollFloat>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/70">
              Não achou a sua? Mande no WhatsApp que um corretor responde.
            </p>
            <div className="mt-7">
              <Button href={waLink('Olá! Tenho uma dúvida sobre apartamentos na planta.')} external>
                Tirar dúvida no WhatsApp
              </Button>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 lg:col-span-8">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="group rounded-3xl border border-dashed border-line bg-surface open:border-gold/50"
            >
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 px-6 py-4 text-base font-semibold marker:hidden [&::-webkit-details-marker]:hidden">
                {f.q}
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold text-lg font-semibold leading-none text-black transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="px-6 pb-6 text-sm leading-relaxed text-white/70">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  )
}
