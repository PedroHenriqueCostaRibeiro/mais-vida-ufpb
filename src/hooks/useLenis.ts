import Lenis from 'lenis'
import { useEffect } from 'react'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

function alvoDoHash(hash: string): HTMLElement | null {
  if (!hash || hash === '#') return null
  try {
    return document.getElementById(decodeURIComponent(hash.slice(1)))
  } catch {
    return null
  }
}

function focar(el: HTMLElement) {
  if (!el.hasAttribute('tabindex') && !/^(A|BUTTON|INPUT|SELECT|TEXTAREA)$/.test(el.tagName)) {
    el.setAttribute('tabindex', '-1')
  }
  el.focus({ preventScroll: true })
}

/**
 * Rolagem suave (Lenis) e navegação por âncoras.
 * - Sem movimento reduzido: Lenis + cliques em a[href^="#"] rolam suavemente.
 *   O recuo do menu fixo vem do scroll-margin-top das seções (scroll-mt-28),
 *   que o Lenis já desconta.
 * - Com movimento reduzido: rolagem nativa, instantânea.
 * - Ao abrir com #ancora na URL, rola até a seção depois de montar.
 */
export function useLenis(): void {
  const reduz = usePrefersReducedMotion()

  // abrir a página já com #ancora
  useEffect(() => {
    const alvo = alvoDoHash(window.location.hash)
    if (!alvo) return
    const quadro = requestAnimationFrame(() => alvo.scrollIntoView({ block: 'start' }))
    return () => cancelAnimationFrame(quadro)
  }, [])

  useEffect(() => {
    if (reduz) return
    let lenis: Lenis
    try {
      lenis = new Lenis({ autoRaf: true, lerp: 0.12 })
    } catch {
      return
    }

    const aoClicar = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const link = (e.target as Element | null)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null
      if (!link) return
      const hash = link.getAttribute('href') ?? ''
      const alvo = alvoDoHash(hash)
      if (!alvo) return
      e.preventDefault()
      // O foco vai já para o destino (sem rolar): o onComplete do Lenis não dispara quando
      // não há o que rolar (ex.: "Pular para o conteúdo" no topo), e o teclado ficaria para trás.
      focar(alvo)
      lenis.scrollTo(hash === '#inicio' ? 0 : alvo, { offset: 0 })
      if (window.location.hash !== hash) history.pushState(null, '', hash)
    }

    document.addEventListener('click', aoClicar)
    return () => {
      document.removeEventListener('click', aoClicar)
      lenis.destroy()
    }
  }, [reduz])
}
