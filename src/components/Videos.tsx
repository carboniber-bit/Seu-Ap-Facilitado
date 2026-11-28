import { useState } from 'react'
import { INSTAGRAM, VIDEOS } from '../lib'

function VideoCard({ code, title, text }: (typeof VIDEOS)[number]) {
  const [play, setPlay] = useState(false)
  return (
    <figure className="flex flex-col overflow-hidden rounded-3xl border border-dashed border-line bg-surface">
      <div className="relative aspect-[9/14] w-full overflow-hidden bg-black">
        {play ? (
          <iframe
            title={`Vídeo: ${title}`}
            src={`https://www.instagram.com/p/${code}/embed/`}
            className="absolute inset-0 h-full w-full border-0 bg-white"
            allow="autoplay; encrypted-media; fullscreen"
            allowFullScreen
            scrolling="no"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlay(true)}
            className="group absolute inset-0 flex flex-col items-center justify-center gap-5 bg-[radial-gradient(circle_at_50%_35%,rgba(246,182,70,0.22),transparent_60%)] p-6 text-center"
            aria-label={`Reproduzir vídeo: ${title}`}
          >
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-gold text-black transition-transform group-hover:scale-105">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
            <span className="text-lg font-semibold">{title}</span>
            <span className="text-xs text-white/60">Toque para assistir</span>
          </button>
        )}
      </div>
      <figcaption className="flex flex-1 flex-col justify-between gap-4 p-6">
        <div>
          <h4 className="text-base font-semibold text-gold">{title}</h4>
          <p className="mt-2 text-sm leading-relaxed text-white/70">{text}</p>
        </div>
        <a
          href={`https://www.instagram.com/p/${code}/`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-medium text-white/60 underline-offset-4 hover:text-gold hover:underline"
        >
          Abrir no Instagram
        </a>
      </figcaption>
    </figure>
  )
}

export default function Videos() {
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
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {VIDEOS.map((v) => (
          <VideoCard key={v.code} {...v} />
        ))}
      </div>
    </div>
  )
}
