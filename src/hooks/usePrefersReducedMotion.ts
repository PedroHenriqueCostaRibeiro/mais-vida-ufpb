import { useSyncExternalStore } from 'react'

const CONSULTA = '(prefers-reduced-motion: reduce)'

function consultar(): MediaQueryList | null {
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function' ? window.matchMedia(CONSULTA) : null
}

function assinar(aoMudar: () => void) {
  const mq = consultar()
  mq?.addEventListener?.('change', aoMudar)
  return () => mq?.removeEventListener?.('change', aoMudar)
}

function ler() {
  return consultar()?.matches ?? false
}

/** true quando o sistema pede movimento reduzido. Lido já no primeiro render. */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(assinar, ler, () => false)
}
