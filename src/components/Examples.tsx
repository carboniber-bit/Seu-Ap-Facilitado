import { waLink } from '../lib'
import { Button, Section, Tag } from './ui'

type Room = { x: number; y: number; w: number; h: number; label: string }

const PLANS: Record<string, Room[]> = {
  studio: [
    { x: 10, y: 10, w: 110, h: 120, label: 'Sala e dormitório' },
    { x: 120, y: 10, w: 70, h: 50, label: 'Cozinha' },
    { x: 120, y: 60, w: 70, h: 35, label: 'Banho' },
    { x: 120, y: 95, w: 70, h: 35, label: 'Varanda' },
  ],
  dois: [
    { x: 10, y: 10, w: 60, h: 55, label: 'Dorm. 1' },
    { x: 10, y: 65, w: 60, h: 65, label: 'Dorm. 2' },
    { x: 70, y: 10, w: 35, h: 40, label: 'Banho' },
    { x: 105, y: 10, w: 85, h: 40, label: 'Cozinha' },
    { x: 70, y: 50, w: 120, h: 45, label: 'Sala' },
    { x: 70, y: 95, w: 120, h: 35, label: 'Varanda' },
  ],
  tres: [
    { x: 10, y: 10, w: 55, h: 40, label: 'Suíte 1' },
    { x: 10, y: 50, w: 55, h: 40, label: 'Suíte 2' },
    { x: 10, y: 90, w: 55, h: 40, label: 'Suíte 3' },
    { x: 65, y: 10, w: 50, h: 35, label: 'Cozinha' },
    { x: 115, y: 10, w: 30, h: 35, label: 'Lavabo' },
    { x: 145, y: 10, w: 45, h: 35, label: 'Serviço' },
    { x: 65, y: 45, w: 125, h: 50, label: 'Living' },
    { x: 65, y: 95, w: 125, h: 35, label: 'Varanda gourmet' },
  ],
}

function FloorPlan({ plan, name }: { plan: keyof typeof PLANS; name: string }) {
  return (
    <svg viewBox="0 0 200 140" role="img" aria-label={`Planta baixa ilustrativa: ${name}`} className="h-full w-full">
      <defs>
        <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M10 0H0V10" fill="none" stroke="#f6b646" strokeOpacity="0.07" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="200" height="140" fill="url(#grid)" />
      {PLANS[plan].map((r) => (
        <g key={r.label}>
          <rect x={r.x} y={r.y} width={r.w} height={r.h} fill="rgba(246,182,70,0.04)" stroke="#f6b646" strokeWidth="1.4" />
          <text
            x={r.x + r.w / 2}
            y={r.y + r.h / 2 + 2.5}
            textAnchor="middle"
            fontSize="7"
            fontWeight="600"
            fill="#ffffff"
            fillOpacity="0.8"
          >
            {r.label}
          </text>
        </g>
      ))}
    </svg>
  )
}

const examples = [
  {
    plan: 'studio' as const,
    name: 'Studio compacto',
    region: 'Osasco',
    stage: 'Lançamento',
    specs: ['1 dormitório', 'Varanda', 'Ideal para morar ou investir'],
    text: 'Planta enxuta, perto de transporte e comércio. Costuma atrair quem compra o primeiro imóvel ou quer renda de aluguel.',
  },
  {
    plan: 'dois' as const,
    name: '2 dormitórios com varanda',
    region: 'Barueri',
    stage: 'Em obra',
    specs: ['2 dormitórios', 'Varanda', 'Vaga de garagem'],
    text: 'O formato mais procurado por famílias pequenas: espaço para home office, lazer no condomínio e parcelas durante a obra.',
  },
  {
    plan: 'tres' as const,
    name: '3 suítes com varanda gourmet',
    region: 'Alphaville',
    stage: 'Lançamento',
    specs: ['3 suítes', 'Varanda gourmet', 'Vagas de garagem'],
    text: 'Padrão alto, com áreas de convivência amplas. Comprar na planta ajuda a escolher andar e posição do apartamento.',
  },
]

const phases = [
  { title: 'Entrada', text: 'Um valor inicial garante a unidade escolhida na planta.' },
  { title: 'Parcelas durante a obra', text: 'O pagamento é dividido enquanto o prédio está sendo construído.' },
  { title: 'Chaves e financiamento', text: 'Na entrega, o saldo é quitado ou financiado e você recebe as chaves.' },
]

export default function Examples() {
  return (
    <Section id="exemplos">
      <div className="mx-auto max-w-[1320px] px-5 py-20 md:px-8 md:py-28">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Tag>Exemplos de apartamentos na planta</Tag>
            <h2 className="mt-5 text-[clamp(1.9rem,4vw,3.2rem)] font-semibold leading-tight tracking-tight">
              <span className="text-gold">Compre antes de a obra terminar</span> e escolha a planta que combina com você.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/65 lg:col-span-5 lg:justify-self-end">
            Exemplos ilustrativos de como é um apartamento na planta. Empreendimentos, plantas e condições
            reais variam: fale com um corretor para ver o que está disponível agora.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {examples.map((e) => (
            <article key={e.name} className="flex flex-col overflow-hidden rounded-3xl border border-dashed border-line bg-surface">
              <div className="relative aspect-[10/7] border-b border-dashed border-line bg-black p-4">
                <FloorPlan plan={e.plan} name={e.name} />
                <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-black">
                  {e.stage}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between gap-6 p-6">
                <div>
                  <p className="text-xs font-medium text-mist">{e.region}</p>
                  <h3 className="mt-1 text-xl font-semibold text-gold">{e.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/70">{e.text}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {e.specs.map((s) => (
                      <li key={s} className="rounded-full border border-line px-3 py-1 text-xs text-white/80">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
                <Button
                  href={waLink(`Olá! Tenho interesse em um apartamento na planta parecido com o exemplo "${e.name}" (${e.region}).`)}
                  external
                  variant="outline"
                  className="w-full justify-between"
                >
                  Quero um parecido
                </Button>
              </div>
            </article>
          ))}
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
