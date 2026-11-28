import ScrollFloat from './ScrollFloat'
import { BOREAL, MAXIMA, AZZURE } from '../empreendimentos'
import Empreendimento from './Empreendimento'
import { Section, Tag } from './ui'

const phases = [
  { title: 'Entrada', text: 'Um valor inicial garante a unidade escolhida na planta.' },
  { title: 'Parcelas durante a obra', text: 'O pagamento é dividido enquanto o prédio está sendo construído.' },
  { title: 'Chaves e financiamento', text: 'Na entrega, o saldo é quitado ou financiado e você recebe as chaves.' },
]

export default function Apartamentos() {
  return (
    <Section id="apartamentos">
      <div className="mx-auto max-w-[1320px] px-5 py-20 md:px-8 md:py-28">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Tag>Apartamentos</Tag>
            <ScrollFloat effect="blur" splitBy="words" containerClassName="mt-5 text-[clamp(1.9rem,4vw,3.2rem)] font-semibold leading-tight tracking-tight">
              <span className="text-gold">Compre antes de a obra terminar</span> e escolha a planta que combina com você.
            </ScrollFloat>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/65 lg:col-span-5 lg:justify-self-end">
            Empreendimentos reais que a gente atende em Osasco. Veja fotos, plantas e vídeos dos decorados e fale
            com um corretor para saber o que está disponível agora.
          </p>
        </div>

        <div className="mt-14 flex flex-col gap-6">
          <Empreendimento data={BOREAL} />
          <Empreendimento data={MAXIMA} />
          <Empreendimento data={AZZURE} />
        </div>

        <div className="mt-14 rounded-[2rem] border border-dashed border-line bg-surface/50 p-7 md:p-10">
          <p className="text-sm font-medium text-gold">Como costuma funcionar a compra na planta</p>
          <ol className="mt-6 grid gap-4 md:grid-cols-3">
            {phases.map((p, i) => (
              <li key={p.title} className="rounded-2xl border border-dashed border-line bg-black p-6">
                <span className="text-xs font-semibold text-mist">Etapa {i + 1}</span>
                <h3 className="mt-2 text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{p.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-xs text-mist">
            Valores, prazos e formas de pagamento mudam a cada empreendimento. Peça uma simulação ao seu corretor.
          </p>
        </div>
      </div>
    </Section>
  )
}
