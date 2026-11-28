import { useEffect, useState, type ReactNode } from 'react'
import { motion } from 'framer-motion'

interface Props {
  mediaSrc: string
  mediaAlt: string
  /** Segunda imagem: aparece (fade) conforme a mídia expande. */
  secondMediaSrc?: string
  secondMediaAlt?: string
  bgImageSrc: string
  /** Primeira e segunda parte do título: uma sai para a esquerda, a outra para a direita. */
  titleLeft: string
  titleRight: string
  date?: string
  scrollToExpand?: string
  /** Conteúdo que aparece sobre a dobra inicial e some ao rolar. */
  intro?: ReactNode
  topIntro?: ReactNode
  children?: ReactNode
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Hero com expansão no scroll: a rolagem da página fica travada até a mídia
 * ocupar a tela, depois o conteúdo é liberado. Adaptado do componente
 * ScrollExpandMedia (Next.js) para Vite + React.
 */
export default function ScrollExpandMedia({
  mediaSrc,
  mediaAlt,
  secondMediaSrc,
  secondMediaAlt = '',
  bgImageSrc,
  titleLeft,
  titleRight,
  date,
  scrollToExpand,
  intro,
  topIntro,
  children,
}: Props) {
  const startExpanded = prefersReducedMotion() || (typeof window !== 'undefined' && !!window.location.hash)
  const [scrollProgress, setScrollProgress] = useState(startExpanded ? 1 : 0)
  const [showContent, setShowContent] = useState(startExpanded)
  const [mediaFullyExpanded, setMediaFullyExpanded] = useState(startExpanded)
  const [touchStartY, setTouchStartY] = useState(0)
  const [isMobile, setIsMobile] = useState(false)
  const [vh, setVh] = useState(900)

  const expandAll = () => {
    setScrollProgress(1)
    setMediaFullyExpanded(true)
    setShowContent(true)
  }

  const applyProgress = (value: number) => {
    const p = Math.min(Math.max(value, 0), 1)
    setScrollProgress(p)
    if (p >= 1) {
      setMediaFullyExpanded(true)
      setShowContent(true)
    } else if (p < 0.75) {
      setShowContent(false)
    }
  }

  useEffect(() => {
    const onWheel = (e: globalThis.WheelEvent) => {
      if (mediaFullyExpanded && e.deltaY < 0 && window.scrollY <= 5) {
        setMediaFullyExpanded(false)
        e.preventDefault()
      } else if (!mediaFullyExpanded) {
        e.preventDefault()
        applyProgress(scrollProgress + e.deltaY * 0.0009)
      }
    }

    const onTouchStart = (e: globalThis.TouchEvent) => setTouchStartY(e.touches[0].clientY)

    const onTouchMove = (e: globalThis.TouchEvent) => {
      if (!touchStartY) return
      const y = e.touches[0].clientY
      const deltaY = touchStartY - y
      if (mediaFullyExpanded && deltaY < -20 && window.scrollY <= 5) {
        setMediaFullyExpanded(false)
        e.preventDefault()
      } else if (!mediaFullyExpanded) {
        e.preventDefault()
        const factor = deltaY < 0 ? 0.008 : 0.005
        applyProgress(scrollProgress + deltaY * factor)
        setTouchStartY(y)
      }
    }

    const onTouchEnd = () => setTouchStartY(0)

    const onScroll = () => {
      if (!mediaFullyExpanded) window.scrollTo(0, 0)
    }

    // Teclado: mantém a página acessível enquanto a rolagem está travada.
    const onKey = (e: KeyboardEvent) => {
      if (mediaFullyExpanded) return
      const t = e.target as HTMLElement | null
      if (t && ['INPUT', 'TEXTAREA', 'SELECT'].includes(t.tagName)) return
      if (['ArrowDown', 'PageDown', ' ', 'End'].includes(e.key)) {
        e.preventDefault()
        applyProgress(e.key === 'ArrowDown' ? scrollProgress + 0.08 : 1)
      } else if (['ArrowUp', 'PageUp', 'Home'].includes(e.key)) {
        e.preventDefault()
        applyProgress(scrollProgress - 0.08)
      }
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('scroll', onScroll)
    window.addEventListener('touchstart', onTouchStart, { passive: false })
    window.addEventListener('touchmove', onTouchMove, { passive: false })
    window.addEventListener('touchend', onTouchEnd)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('touchend', onTouchEnd)
      window.removeEventListener('keydown', onKey)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scrollProgress, mediaFullyExpanded, touchStartY])

  // Enquanto travado, esconde a barra de rolagem.
  useEffect(() => {
    document.body.style.overflowY = mediaFullyExpanded ? '' : 'hidden'
    return () => {
      document.body.style.overflowY = ''
    }
  }, [mediaFullyExpanded])

  // Links de âncora (#servicos etc.) liberam o conteúdo antes de rolar até ele.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]')
      if (a && a.getAttribute('href') !== '#topo' && !mediaFullyExpanded) {
        expandAll()
        const id = a.getAttribute('href')!
        requestAnimationFrame(() => document.querySelector(id)?.scrollIntoView())
      }
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [mediaFullyExpanded])

  useEffect(() => {
    const check = () => {
      setIsMobile(window.innerWidth < 768)
      setVh(window.innerHeight)
    }
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  const mediaWidth = 300 + scrollProgress * (isMobile ? 650 : 1250)
  const baseHeight = Math.min(400, vh * 0.4)
  const mediaHeight = baseHeight + scrollProgress * (isMobile ? 200 : 400)
  const textShift = scrollProgress * (isMobile ? 180 : 150)
  const fade = Math.min(Math.max((scrollProgress - 0.3) / 0.5, 0), 1)
  const introOpacity = Math.max(0, 1 - scrollProgress * 2.5)

  return (
    <div id="topo" className="overflow-x-hidden">
      <section className="relative flex min-h-[100dvh] flex-col items-center justify-start">
        <div className="relative flex min-h-[100dvh] w-full flex-col items-center">
          {/* Fundo: o mesmo prédio, desfocado, que se apaga ao expandir */}
          <motion.div
            className="absolute inset-x-0 top-0 z-0 h-[100dvh] overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 - scrollProgress }}
            transition={{ duration: 0.1 }}
          >
            <img
              src={bgImageSrc}
              alt=""
              className="h-full w-full scale-125 object-cover blur-2xl"
            />
            <div className="absolute inset-0 bg-black/70" />
          </motion.div>

          <div className="relative z-10 flex w-full flex-col items-center">
            <div className="relative flex h-[100dvh] w-full flex-col items-center justify-center">
              <motion.div
                className="absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 rounded-[2rem]"
                style={{
                  width: `${mediaWidth}px`,
                  height: `${mediaHeight}px`,
                  maxWidth: '95vw',
                  maxHeight: '85vh',
                  boxShadow: '0 0 60px rgba(246, 182, 70, 0.18)',
                }}
              >
                <div className="relative h-full w-full overflow-hidden rounded-[2rem] border border-white/15">
                  <img
                    src={mediaSrc}
                    alt={mediaAlt}
                    className="absolute inset-0 h-full w-full object-cover"
                    style={{ objectPosition: `50% ${40 + scrollProgress * 22}%`, opacity: secondMediaSrc ? 1 - fade : 1 }}
                    fetchPriority="high"
                  />
                  {secondMediaSrc && (
                    <div className="absolute inset-0 overflow-hidden" style={{ opacity: fade }}>
                      {isMobile && (
                        <img
                          src={secondMediaSrc}
                          alt=""
                          aria-hidden="true"
                          className="absolute inset-0 h-full w-full scale-110 object-cover blur-2xl"
                        />
                      )}
                      <img
                        src={secondMediaSrc}
                        alt={secondMediaAlt}
                        className={`relative h-full w-full ${isMobile ? 'object-contain' : 'object-cover'}`}
                      />
                    </div>
                  )}
                  <motion.div
                    className="absolute inset-0 bg-black"
                    initial={{ opacity: 0.5 }}
                    animate={{ opacity: 0.5 - scrollProgress * 0.35 }}
                    transition={{ duration: 0.2 }}
                  />
                </div>

                {date && (
                  <p
                    className="absolute inset-x-0 -top-9 z-10 text-center text-lg font-medium text-gold"
                    style={{ transform: `translateX(-${textShift}vw)` }}
                  >
                    {date}
                  </p>
                )}
                {scrollToExpand && (
                  <p
                    className="absolute inset-x-0 -bottom-8 z-10 text-center text-sm font-medium text-white/75"
                    style={{ transform: `translateX(${textShift}vw)` }}
                  >
                    {scrollToExpand}
                  </p>
                )}
              </motion.div>

              <div className="pointer-events-none relative z-10 flex w-full flex-col items-center justify-center gap-3 text-center">
                <h1 className="flex flex-col items-center gap-2">
                  <motion.span
                    className="text-[clamp(2.6rem,8vw,6rem)] font-semibold leading-none tracking-tight text-gold"
                    style={{ transform: `translateX(-${textShift}vw)` }}
                  >
                    {titleLeft}
                  </motion.span>
                  <motion.span
                    className="text-[clamp(2.6rem,8vw,6rem)] font-semibold leading-none tracking-tight text-white"
                    style={{ transform: `translateX(${textShift}vw)` }}
                  >
                    {titleRight}
                  </motion.span>
                </h1>
              </div>

              {topIntro && (
                <div
                  className="absolute inset-x-0 top-24 z-10 flex justify-center px-5 text-center"
                  style={{ opacity: introOpacity }}
                >
                  {topIntro}
                </div>
              )}
              {intro && (
                <div
                  className="absolute inset-x-0 bottom-6 z-10 flex justify-center px-5 text-center sm:bottom-10"
                  style={{ opacity: introOpacity, pointerEvents: introOpacity < 0.2 ? 'none' : 'auto' }}
                >
                  {intro}
                </div>
              )}
            </div>

            <motion.div
              className="flex w-full flex-col"
              initial={{ opacity: 0 }}
              animate={{ opacity: showContent ? 1 : 0 }}
              transition={{ duration: 0.7 }}
            >
              {children}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
