import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

type Props = { delay?: number; className?: string; children: ReactNode }

export const EASE_SAIDA = [0.22, 1, 0.36, 1] as const

/** Aparece ao entrar na tela. Com movimento reduzido, é estático. */
export function Reveal({ delay = 0, className, children }: Props) {
  const reduz = usePrefersReducedMotion()
  if (reduz) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.7, ease: EASE_SAIDA, delay }}
    >
      {children}
    </motion.div>
  )
}
