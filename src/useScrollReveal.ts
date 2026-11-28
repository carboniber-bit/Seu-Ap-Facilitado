import { useEffect } from 'react'

const SEL = 'main :is(article, figure, details, p, h3, h4, form, iframe, li, blockquote, .sr-target)'

/** Faz os itens do site aparecerem (subindo e surgindo) conforme entram na tela. */
export function useScrollReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const items = Array.from(document.querySelectorAll<HTMLElement>(SEL)).filter(
      (el) => !el.parentElement?.closest(SEL) && !el.closest('[data-no-reveal]'),
    )
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return
          const el = en.target as HTMLElement
          io.unobserve(el)
          el.classList.add('sr-in')
          el.addEventListener(
            'animationend',
            () => el.classList.remove('sr-item', 'sr-in'),
            { once: true },
          )
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' },
    )
    items.forEach((el) => {
      const sibs = el.parentElement ? Array.from(el.parentElement.children).filter((c) => items.includes(c as HTMLElement)) : []
      el.style.setProperty('--sr-d', `${Math.min(sibs.indexOf(el), 4) * 90}ms`)
      el.classList.add('sr-item')
      io.observe(el)
    })
    return () => io.disconnect()
  }, [])
}
