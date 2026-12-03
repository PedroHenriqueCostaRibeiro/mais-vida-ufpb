import { motion } from 'motion/react'
import { BRAIN_DEATH } from '../../../content/mv/brainDeath'
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion'
import { EASE_SAIDA } from '../../ui/Reveal'

/** Traçados estilizados (não são EEG real): reta, ondas baixas e ciclos de sono e vigília. */
const PEQUENO = ' t10 0'.repeat(6)
const CAMINHOS: Record<'me' | 'coma' | 'evp', string> = {
  me: 'M0 20 H300',
  coma: `M0 20 q6 -5 12 0${' t12 0'.repeat(24)}`,
  evp: `M0 20 q5 -4 10 0${PEQUENO} q10 -16 20 0 t20 0 t20 0 q10 16 20 0 t20 0 q5 -4 10 0${PEQUENO} q10 -16 20 0 t20 0 t20 0 t20 0`,
}

const COR = { me: 'stroke-coral-ink', coma: 'stroke-ink', evp: 'stroke-violet-text' }

export function TracadosEncefalo({ className = '' }: { className?: string }) {
  const reduz = usePrefersReducedMotion()
  return (
    <figure className={className}>
      <figcaption className="text-lg font-medium tracking-[-0.02em] text-ink">{BRAIN_DEATH.activityTitle}</figcaption>
      <ul className="mt-5 space-y-5">
        {BRAIN_DEATH.activityLines.map((linha, i) => {
          const comum = {
            d: CAMINHOS[linha.id],
            fill: 'none',
            strokeWidth: 2,
            strokeLinecap: 'round' as const,
            className: COR[linha.id],
            'data-testid': 'activity-path',
          }
          return (
            <li key={linha.id}>
              <svg aria-hidden="true" viewBox="0 0 300 40" className="h-auto w-full rounded-[10px] bg-panel">
                {reduz ? (
                  <path {...comum} />
                ) : (
                  <motion.path
                    {...comum}
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.6, ease: EASE_SAIDA, delay: i * 0.25 }}
                  />
                )}
              </svg>
              <p className="mt-2 text-sm font-medium text-ink">{linha.label}</p>
            </li>
          )
        })}
      </ul>
      <p className="mt-4 text-sm text-muted">{BRAIN_DEATH.activityCaption}</p>
    </figure>
  )
}
