/**
 * Fachadas de prédios desenhadas em SVG (sem fotos de terceiros).
 * Janelas em grade; algumas acesas em dourado, como apartamentos à noite.
 */
function rng(seed: number) {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296
    return s / 4294967296
  }
}

type Tower = { x: number; w: number; h: number; cols: number; seed: number }

const TOWERS: Tower[] = [
  { x: 20, w: 150, h: 520, cols: 6, seed: 7 },
  { x: 190, w: 200, h: 700, cols: 8, seed: 21 },
  { x: 410, w: 130, h: 430, cols: 5, seed: 3 },
  { x: 560, w: 180, h: 600, cols: 7, seed: 41 },
  { x: 760, w: 120, h: 360, cols: 5, seed: 12 },
]

export default function Facade({ className = '' }: { className?: string }) {
  const H = 800
  return (
    <svg
      viewBox="0 0 900 800"
      preserveAspectRatio="xMidYMax slice"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="fc" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1a1a1c" />
          <stop offset="1" stopColor="#070707" />
        </linearGradient>
      </defs>
      {TOWERS.map((t, i) => {
        const rand = rng(t.seed)
        const top = H - t.h
        const gap = 7
        const cw = (t.w - gap * (t.cols + 1)) / t.cols
        const ch = 15
        const rows = Math.floor((t.h - 16) / (ch + gap))
        const cells = []
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < t.cols; c++) {
            const v = rand()
            const lit = v > 0.9
            const dim = v > 0.72
            cells.push(
              <rect
                key={`${r}-${c}`}
                x={t.x + gap + c * (cw + gap)}
                y={top + 12 + r * (ch + gap)}
                width={cw}
                height={ch}
                fill={lit ? '#f6b646' : dim ? '#f6b646' : '#2b2b2e'}
                opacity={lit ? 0.95 : dim ? 0.28 : 0.7}
              />,
            )
          }
        }
        return (
          <g key={i}>
            <rect x={t.x} y={top} width={t.w} height={t.h} fill="url(#fc)" stroke="#2a2a2d" />
            <rect x={t.x + t.w * 0.3} y={top - 18} width={t.w * 0.4} height="18" fill="#161617" stroke="#2a2a2d" />
            {cells}
          </g>
        )
      })}
    </svg>
  )
}
