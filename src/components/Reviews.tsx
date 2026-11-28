import ScrollFloat from './ScrollFloat'
import { MAPS_LINK } from '../lib'
import { Star } from './Icons'
import { Button, Section, Tag } from './ui'

const reviews = [
  {
    name: 'Caroline Rodrigues',
    when: 'há 6 meses',
    text: 'Recomendo muito o Lipe, quem estiver procurando um corretor de confiança que presta uma consultoria do início ao fim não vão se arrepender de fechar negócio com ele.',
  },
  {
    name: 'Jonatan Jesus',
    when: 'há 7 meses',
    text: 'Achei muito atenciosos. Fomos só conhecer, mas acabamos fazendo a aquisição do nosso imóvel com eles, com valor bem mais acessível do que imaginávamos. Certamente indico para todos!',
  },
  {
    name: 'Joscelaine Cereda',
    when: 'há 7 meses',
    text: 'Maravilhoso, tudo muito bem explicado, tirei todas as dúvidas, os corretores foram super atenciosos e dominam o ramo. Super indico de olhos fechados.',
  },
]

export default function Reviews() {
  return (
    <Section id="avaliacoes">
      <div className="mx-auto max-w-[1320px] px-5 py-20 md:px-8 md:py-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Tag>Avaliações</Tag>
            <ScrollFloat effect="blur" splitBy="words" containerClassName="mt-5 text-[clamp(1.9rem,4vw,3.2rem)] font-semibold leading-tight tracking-tight">
              <span className="text-gold">Quem fechou negócio</span> conta como foi.
            </ScrollFloat>
          </div>
          <div className="flex items-center gap-6 lg:col-span-5 lg:justify-end">
            <p className="text-7xl font-semibold leading-none tracking-tight text-gold">5.0</p>
            <div>
              <div className="flex gap-1 text-gold" role="img" aria-label="5 de 5 estrelas">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} width={18} height={18} />
                ))}
              </div>
              <p className="mt-2 text-sm text-white/70">18 avaliações no Google</p>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {reviews.map((r) => (
            <figure key={r.name} className="flex flex-col justify-between gap-8 rounded-3xl border border-dashed border-line bg-surface p-7">
              <blockquote className="text-[15px] leading-relaxed text-white/85">“{r.text}”</blockquote>
              <figcaption className="flex items-center justify-between gap-4 border-t border-dashed border-line pt-5">
                <span className="text-sm font-semibold">{r.name}</span>
                <span className="text-xs text-mist">{r.when}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-10">
          <Button href={MAPS_LINK} external variant="outline">
            Ver todas no Google
          </Button>
        </div>
      </div>
    </Section>
  )
}
