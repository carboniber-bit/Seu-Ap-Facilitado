import { useState } from 'react'
import fachada from '../assets/azzure-predio.jpg'
import planta98 from '../assets/azzure-planta-98.jpg'
import planta120 from '../assets/azzure-planta-120.jpg'
import { waLink } from '../lib'
import { Pin } from './Icons'
import { Button } from './ui'

const gallery = [
  { src: fachada, label: 'Fachada', alt: 'Fachada das torres do Azzure Resort Life ao entardecer', fit: 'cover' },
  { src: planta98, label: 'Planta 98 m²', alt: 'Planta do apartamento decorado Azzure de 98 metros quadrados, com 2 suítes e 2 vagas', fit: 'contain' },
  { src: planta120, label: 'Planta 120 m²', alt: 'Planta do apartamento decorado Azzure de 120 metros quadrados, com 3 suítes e 2 vagas', fit: 'contain' },
] as const

const plantas = [
  { area: '63 m²', desc: '2 dorms (1 suíte)' },
  { area: '72 m²', desc: '2 suítes' },
  { area: '80 m²', desc: '3 dorms (1 suíte)' },
  { area: '98 m²', desc: '3 dorms + lavabo' },
  { area: '120 m²', desc: '3 suítes' },
]

const ficha = [
  { k: 'Terreno', v: '+9.500 m²' },
  { k: 'Torres', v: '2 torres' },
  { k: 'Vagas', v: '1 ou 2 vagas' },
]

export default function Azzure() {
  const [i, setI] = useState(0)
  const cur = gallery[i]
  return (
    <article className="grid overflow-hidden rounded-[2rem] border border-dashed border-gold/50 bg-surface lg:grid-cols-12">
      <div className="bg-black p-4 sm:p-6 lg:col-span-5">
        <a
          href={cur.src}
          target="_blank"
          rel="noopener noreferrer"
          className="relative block aspect-[4/5] overflow-hidden rounded-2xl bg-white"
          aria-label={`Abrir imagem em tamanho maior: ${cur.label}`}
        >
          <img
            key={cur.src}
            src={cur.src}
            alt={cur.alt}
            className={`h-full w-full ${cur.fit === 'cover' ? 'object-cover' : 'object-contain'}`}
            loading={i === 0 ? 'eager' : 'lazy'}
          />
          <span className="absolute left-3 top-3 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-black">
            Exemplo real
          </span>
        </a>
        <div className="mt-3 grid grid-cols-3 gap-2" role="tablist" aria-label="Imagens do empreendimento">
          {gallery.map((g, idx) => (
            <button
              key={g.label}
              type="button"
              role="tab"
              aria-selected={idx === i}
              onClick={() => setI(idx)}
              className={`overflow-hidden rounded-xl border text-left transition-colors ${
                idx === i ? 'border-gold' : 'border-line hover:border-white/40'
              }`}
            >
              <img src={g.src} alt="" className="aspect-[4/3] w-full bg-white object-cover object-top" loading="lazy" />
              <span className={`block px-2 py-1.5 text-[11px] font-medium ${idx === i ? 'text-gold' : 'text-white/70'}`}>
                {g.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col justify-between gap-8 p-7 md:p-10 lg:col-span-7">
        <div>
          <p className="flex items-center gap-2 text-xs font-medium text-mist">
            <Pin width={16} height={16} className="text-gold" /> Avenida Bussocaba, Osasco
          </p>
          <h3 className="mt-3 text-[clamp(1.8rem,3.5vw,2.8rem)] font-semibold leading-tight tracking-tight text-gold">
            Azzure Resort Life
          </h3>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/70">
            Empreendimento em frente à Cidade de Deus (Bradesco), em Osasco. É um dos trabalhos reais da Seu AP
            Facilitado: a gente apresenta as plantas, leva você ao decorado e acompanha a compra.
          </p>

          <dl className="mt-7 grid grid-cols-3 gap-3">
            {ficha.map((f) => (
              <div key={f.k} className="rounded-2xl border border-dashed border-line bg-black p-4">
                <dt className="text-xs text-mist">{f.k}</dt>
                <dd className="mt-1 text-sm font-semibold">{f.v}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-8 text-sm font-medium text-gold">Plantas disponíveis</p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {plantas.map((p) => (
              <li
                key={p.area}
                className="flex items-center justify-between gap-4 rounded-full border border-line bg-black px-5 py-2.5 text-sm"
              >
                <span className="font-semibold">{p.area}</span>
                <span className="text-white/70">{p.desc}</span>
              </li>
            ))}
          </ul>
        </div>

        <Button
          href={waLink('Olá! Tenho interesse no Azzure Resort Life (Av. Bussocaba, Osasco). Pode me passar as plantas e condições?')}
          external
          className="w-full justify-between sm:w-auto"
        >
          Quero saber mais do Azzure
        </Button>
      </div>
    </article>
  )
}
