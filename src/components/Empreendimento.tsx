import { useState } from 'react'
import type { Empreendimento as Emp } from '../empreendimentos'
import { waLink } from '../lib'
import { Pin } from './Icons'
import { Button } from './ui'

export default function Empreendimento({ data }: { data: Emp }) {
  const [i, setI] = useState(0)
  const cur = data.media[i]

  return (
    <article className="grid overflow-hidden rounded-[2rem] border border-dashed border-gold/50 bg-surface lg:grid-cols-12">
      <div className="min-w-0 bg-black p-4 sm:p-6 lg:col-span-5">
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-black">
          {cur.type === 'video' ? (
            <video
              key={cur.src}
              className="h-full w-full object-contain"
              src={cur.src}
              poster={cur.poster}
              controls
              playsInline
              preload="none"
              aria-label={cur.alt}
            />
          ) : (
            <a
              href={cur.src}
              target="_blank"
              rel="noopener noreferrer"
              className="relative block h-full w-full overflow-hidden bg-white"
              aria-label={`Abrir imagem em tamanho maior: ${cur.label}`}
            >
              {cur.fit === 'blur' && (
                <img src={cur.src} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover blur-2xl" />
              )}
              <img
                key={cur.src}
                src={cur.src}
                alt={cur.alt}
                className={`relative h-full w-full ${cur.fit === 'contain' || cur.fit === 'blur' ? 'object-contain' : 'object-cover'}`}
                loading={i === 0 ? 'eager' : 'lazy'}
              />
            </a>
          )}
          <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-black">
            Empreendimento real
          </span>
        </div>

        <div
          className="mt-3 flex gap-2 overflow-x-auto pb-1"
          role="tablist"
          aria-label={`Imagens e vídeo de ${data.name}`}
        >
          {data.media.map((m, idx) => (
            <button
              key={m.src}
              type="button"
              role="tab"
              aria-selected={idx === i}
              onClick={() => setI(idx)}
              className={`w-24 shrink-0 overflow-hidden rounded-xl border text-left transition-colors ${
                idx === i ? 'border-gold' : 'border-line hover:border-white/40'
              }`}
            >
              <span className="relative block">
                <img
                  src={m.type === 'video' ? m.poster : m.src}
                  alt=""
                  className="aspect-[4/3] w-full bg-white object-cover object-top"
                  loading="lazy"
                />
                {m.type === 'video' && (
                  <span className="absolute inset-0 flex items-center justify-center bg-black/35">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold text-black">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                  </span>
                )}
              </span>
              <span className={`block px-2 py-1.5 text-[11px] font-medium ${idx === i ? 'text-gold' : 'text-white/70'}`}>
                {m.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col justify-between gap-8 p-7 md:p-10 lg:col-span-7">
        <div>
          <p className="flex items-center gap-2 text-xs font-medium text-mist">
            <Pin width={16} height={16} className="text-gold" /> {data.place}
          </p>
          <h3 className="mt-3 text-[clamp(1.8rem,3.5vw,2.8rem)] font-semibold leading-tight tracking-tight text-gold">
            {data.name}
          </h3>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/70">{data.summary}</p>

          {data.price && (
            <div className="mt-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-2 rounded-2xl border border-gold/40 bg-gold/[0.06] px-5 py-4">
              <div>
                <p className="text-xs font-medium text-mist">A partir de</p>
                <p className="mt-1 text-3xl font-semibold tracking-tight text-gold">{data.price.value}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-white/70">{data.price.note}</p>
                <p className="mt-1 inline-block rounded-full border border-line px-3 py-1 text-[11px] text-mist">
                  Valor ilustrativo, a confirmar
                </p>
              </div>
            </div>
          )}

          <dl className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {data.ficha.map((f) => (
              <div key={f.k} className="rounded-2xl border border-dashed border-line bg-black p-4">
                <dt className="text-xs text-mist">{f.k}</dt>
                <dd className="mt-1 text-sm font-semibold">{f.v}</dd>
              </div>
            ))}
          </dl>

          {data.list && (
            <>
              <p className="mt-8 text-sm font-medium text-gold">{data.listTitle}</p>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {data.list.map((p) => (
                  <li
                    key={p.a}
                    className="flex items-center justify-between gap-4 rounded-full border border-line bg-black px-5 py-2.5 text-sm"
                  >
                    <span className="font-semibold">{p.a}</span>
                    <span className="text-white/70">{p.b}</span>
                  </li>
                ))}
              </ul>
            </>
          )}

          {data.chips && (
            <>
              <p className="mt-8 text-sm font-medium text-gold">{data.chipsTitle}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {data.chips.map((c) => (
                  <li key={c} className="rounded-full border border-line bg-black px-4 py-2 text-sm text-white/85">
                    {c}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        <Button href={waLink(data.waMessage)} external className="w-full justify-between sm:w-auto">
          {data.cta}
        </Button>
      </div>
    </article>
  )
}
