import ScrollFloat from './ScrollFloat'
import corretores from '../assets/corretores.jpg'
import { INSTAGRAM, waLink } from '../lib'
import { Button, Section, Tag } from './ui'

export default function About() {
  return (
    <Section id="imobiliaria">
      <div className="mx-auto max-w-[1320px] px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <Tag>Uma imobiliária diferente</Tag>
          <ScrollFloat effect="blur" splitBy="words" containerClassName="mt-5 text-[clamp(1.9rem,4vw,3.2rem)] font-semibold leading-tight tracking-tight">
            Atendimento próximo, do primeiro contato à assinatura.
          </ScrollFloat>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-[2rem] border border-dashed border-line bg-line lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-10 bg-black p-7 lg:col-span-4 lg:p-10">
            <p className="text-sm font-medium text-gold">A equipe</p>
            <div>
              <h3 className="text-2xl font-semibold leading-snug">
                Gente que explica, acompanha e fecha com você.
              </h3>
              <p className="mt-5 text-sm leading-relaxed text-white/70">
                Quem já comprou com a gente conta a mesma coisa: corretores atenciosos que dominam o
                mercado, respondem todas as dúvidas e conduzem a negociação sem enrolação.
              </p>
            </div>
          </div>

          <figure className="relative min-h-[420px] bg-black lg:col-span-4">
            <img
              src={corretores}
              alt="Dois corretores da Seu Ap Facilitado apertando as mãos após fechar negócio"
              className="absolute inset-0 h-full w-full object-cover object-[50%_30%]"
              loading="lazy"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          </figure>

          <div className="flex flex-col justify-between gap-10 bg-black p-7 lg:col-span-4 lg:p-10">
            <p className="text-sm font-medium text-gold">Como a gente trabalha</p>
            <div>
              <p className="text-5xl font-semibold tracking-tight">Do início ao fim.</p>
              <p className="mt-5 text-sm leading-relaxed text-white/70">
                Você não fica sozinho em nenhuma etapa: busca, visita, negociação, financiamento e
                documentação passam pelo mesmo time.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href={waLink()} external>
                  Conversar agora
                </Button>
                <Button href={INSTAGRAM} external variant="outline">
                  Ver no Instagram
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
