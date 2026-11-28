import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { INSTAGRAM, VIDEOS } from '../lib'

function PlayIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5v14l11-7z" />
    </svg>
  )
}

/** Player em tela cheia (ou quase): fecha com Esc, clique fora ou no botão. */
function VideoModal({ video, onClose }: { video: (typeof VIDEOS)[number]; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Vídeo: ${video.title}`}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-0 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative h-full max-h-[100dvh] sm:h-[94dvh]"
        style={{ aspectRatio: '9 / 16', maxWidth: '100%' }}
        onClick={(e) => e.stopPropagation()}
      >
        <video
          className="h-full w-full bg-black object-contain sm:rounded-3xl"
          src={video.src}
          poster={video.poster}
          controls
          autoPlay
          playsInline
        />
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Fechar vídeo"
          className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/70 text-white ring-1 ring-white/30 backdrop-blur hover:bg-gold hover:text-black sm:right-4 sm:top-4"
          style={{ marginTop: 'env(safe-area-inset-top)' }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
    </div>,
    document.body,
  )
}

export default function Videos() {
  const [active, setActive] = useState<number | null>(null)

  return (
    <div className="mt-20 border-t border-dashed border-line pt-14">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium tracking-wide text-mist">[ Vídeos de apresentação ]</p>
          <h3 className="mt-4 max-w-xl text-[clamp(1.5rem,3vw,2.2rem)] font-semibold leading-tight tracking-tight">
            Veja como funciona <span className="text-gold">na prática.</span>
          </h3>
        </div>
        <a
          href={INSTAGRAM}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium text-white/70 underline-offset-4 hover:text-gold hover:underline"
        >
          Mais vídeos no Instagram
        </a>
      </div>

      {/* Três vídeos lado a lado, inclusive no celular. Toque para ampliar. */}
      <div className="mt-10 grid grid-cols-3 gap-2 sm:gap-5">
        {VIDEOS.map((v, i) => (
          <figure key={v.src} className="min-w-0">
            <button
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Assistir em tela cheia: ${v.title}`}
              className="group relative block aspect-[9/16] w-full overflow-hidden rounded-2xl border border-dashed border-line bg-black sm:rounded-3xl"
            >
              <img src={v.poster} alt="" className="h-full w-full object-cover" loading="lazy" />
              <span className="absolute inset-0 bg-black/25 transition-colors group-hover:bg-black/10" />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold text-black transition-transform group-hover:scale-105 sm:h-16 sm:w-16">
                  <PlayIcon size={22} />
                </span>
              </span>
            </button>
            <figcaption className="mt-3 px-1">
              <h4 className="text-xs font-semibold leading-snug text-gold sm:text-base">{v.title}</h4>
              <p className="mt-1 hidden text-sm leading-relaxed text-white/70 sm:block">{v.text}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      {active !== null && <VideoModal video={VIDEOS[active]} onClose={() => setActive(null)} />}
    </div>
  )
}
