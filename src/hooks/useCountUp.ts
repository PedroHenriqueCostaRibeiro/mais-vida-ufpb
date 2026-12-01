import { useEffect, useState } from 'react'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

const suavizar = (t: number) => 1 - Math.pow(1 - t, 3)

/**
 * Conta de 0 até `alvo` quando `ativo` vira true.
 * Com movimento reduzido, devolve o valor final desde o primeiro render.
 */
export function useCountUp(alvo: number, ativo: boolean, duracaoMs = 1600): number {
  const reduz = usePrefersReducedMotion()
  const [valor, setValor] = useState(0)

  useEffect(() => {
    if (reduz || !ativo) return
    let quadro = 0
    let inicio: number | null = null
    const passo = (agora: number) => {
      if (inicio === null) inicio = agora
      const t = Math.min(1, (agora - inicio) / duracaoMs)
      setValor(alvo * suavizar(t))
      if (t < 1) quadro = requestAnimationFrame(passo)
    }
    quadro = requestAnimationFrame(passo)
    return () => cancelAnimationFrame(quadro)
  }, [alvo, ativo, duracaoMs, reduz])

  return reduz ? alvo : valor
}
