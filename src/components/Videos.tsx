import { INSTAGRAM, VIDEOS } from '../lib'

function VideoCard({ src, poster, title, text }: (typeof VIDEOS)[number]) {
  return (
    <figure className="flex flex-col overflow-hidden rounded-3xl border border-dashed border-line bg-surface">
      <div className="aspect-[9/16] w-full bg-black">
        <video
          className="h-full w-full object-cover"
          src={src}
          poster={poster}
          controls
          playsInline
          preload="none"
          aria-label={`Vídeo: ${title}`}
          onPlay={(e) => {
            // Pausa os outros vídeos para tocar um de cada vez.
            document.querySelectorAll('video').forEach((v) => {
              if (v !== e.currentTarget) v.pause()
            })
          }}
        />
      </div>
      <figcaption className="p-6">
        <h4 className="text-base font-semibold text-gold">{title}</h4>
        <p className="mt-2 text-sm leading-relaxed text-white/70">{text}</p>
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
          <VideoCard key={v.src} {...v} />
        ))}
      </div>
    </div>
  )
}
