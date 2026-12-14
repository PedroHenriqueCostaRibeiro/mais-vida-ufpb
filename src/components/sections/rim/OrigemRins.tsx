import { motion } from 'motion/react'
import { STATS } from '../../../content/mv/stats'
import { rim } from '../../../content/rim'
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion'
import { ContadorValor, LinhaFonte } from '../../ui/ContadorValor'
import { EASE } from '../../ui/entrada'
import { Subsecao } from '../../ui/Subsecao'

export function OrigemRins() {
  const reduz = usePrefersReducedMotion()
  const { titulo } = rim.doadores
  const itens = rim.doadores.itens.map((id) => STATS[id])
  const total = itens.reduce((soma, s) => soma + s.value, 0)
  const cor = (i: number) => (i === 0 ? 'bg-coral' : 'bg-violet')
  return (
    <Subsecao id="origem-rins" titulo={titulo}>
      <div className="rounded-[16px] bg-ink p-7 text-white sm:p-9">
        <div aria-hidden="true" className="flex h-4 overflow-hidden rounded-full bg-white/10">
          {itens.map((n, i) =>
            reduz ? (
              <span key={n.id} className={cor(i)} style={{ width: `${(n.value / total) * 100}%` }} />
            ) : (
              <motion.span
                key={n.id}
                className={cor(i)}
                style={{ width: `${(n.value / total) * 100}%`, transformOrigin: 'left' }}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: EASE, delay: i * 0.3 }}
              />
            ),
          )}
        </div>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2">
          {itens.map((n, i) => (
            <li key={n.id} className="flex min-w-0 flex-col">
              <span className="flex items-center gap-2">
                <span aria-hidden="true" className={`size-3 rounded-[3px] ${cor(i)}`} />
                <ContadorValor
                  valor={n.value}
                  casas={n.decimals}
                  sufixo={n.suffix}
                  className="text-4xl font-semibold tracking-[-0.03em]"
                />
              </span>
              <span className="mt-1 text-white/85">{n.label}</span>
              <LinhaFonte fonte={n.source} escuro className="mt-1" />
            </li>
          ))}
        </ul>
      </div>
    </Subsecao>
  )
}
