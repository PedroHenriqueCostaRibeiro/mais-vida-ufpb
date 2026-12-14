import { useInView } from 'motion/react'
import { useRef } from 'react'
import { useCountUp } from '../../hooks/useCountUp'
import { formatarNumero } from '../../lib/formatar'

type Props = { valor: number; casas?: number; sufixo?: string; className?: string; duracaoMs?: number }

/** Número que conta ao entrar na tela (com movimento reduzido, já mostra o final). Leitores de tela recebem só o valor final. */
export function ContadorValor({ valor, casas = 0, sufixo = '', className = '', duracaoMs }: Props) {
  const ref = useRef<HTMLSpanElement>(null)
  const visivel = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const atual = useCountUp(valor, visivel, duracaoMs)
  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      <span aria-hidden="true">
        {formatarNumero(atual, casas)}
        {sufixo}
      </span>
      <span className="sr-only">
        {formatarNumero(valor, casas)}
        {sufixo}
      </span>
    </span>
  )
}

/** Linha de fonte padrão: "Fonte: RBT/ABTO 2025". */
export function LinhaFonte({
  fonte,
  className = '',
  escuro = false,
}: {
  fonte: string
  className?: string
  escuro?: boolean
}) {
  return <span className={`text-[0.8rem] ${escuro ? 'text-white/75' : 'text-muted'} ${className}`}>Fonte: {fonte}</span>
}
