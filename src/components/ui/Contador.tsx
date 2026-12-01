import { useInView } from 'motion/react'
import { useRef } from 'react'
import { numeros } from '../../content/numeros'
import type { Numero } from '../../content/types'
import { useCountUp } from '../../hooks/useCountUp'
import { formatarNumero } from '../../lib/formatar'

type Props = { numero: Numero; className?: string; duracaoMs?: number }

/** Número que conta ao entrar na tela. Leitores de tela recebem só o valor final. */
export function Contador({ numero, className = '', duracaoMs }: Props) {
  const ref = useRef<HTMLSpanElement>(null)
  const visivel = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const valor = useCountUp(numero.valor, visivel, duracaoMs)
  const final = `${formatarNumero(numero.valor, numero.casas)}${numero.sufixo ?? ''}`
  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      <span aria-hidden="true">
        {formatarNumero(valor, numero.casas)}
        {numero.sufixo}
      </span>
      <span className="sr-only">{final}</span>
    </span>
  )
}

/** Linha de fonte padrão: "Fonte: RBT/ABTO 2025". */
export function LinhaFonte({
  numero,
  className = '',
  escuro = false,
}: {
  numero: Numero
  className?: string
  escuro?: boolean
}) {
  return (
    <span className={`text-[0.8rem] ${escuro ? 'text-white/75' : 'text-muted'} ${className}`}>
      {numeros.rotuloFonte} {numero.fonte.rotulo}
    </span>
  )
}
