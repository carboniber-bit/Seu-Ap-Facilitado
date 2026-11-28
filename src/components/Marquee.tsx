import { Star } from './Icons'

const items = [
  'Nota 5.0 no Google',
  'Apartamentos na planta, em construção e prontos',
  'Aberto 24 horas',
  'Osasco • Barueri • Alphaville',
  'Corretores atenciosos',
  'Tudo bem explicado',
]

export default function Marquee() {
  const row = [...items, ...items]
  return (
    <div className="overflow-hidden border-b border-dashed border-line bg-black/60 py-6" aria-label="Destaques">
      <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap">
        {[...row, ...row].map((t, i) => (
          <span key={i} className="flex items-center gap-10 text-xl font-semibold md:text-2xl">
            <span className={i % 2 ? 'text-white' : 'text-white/90'}>{t}</span>
            <Star width={12} height={12} className="text-gold" />
          </span>
        ))}
      </div>
    </div>
  )
}
