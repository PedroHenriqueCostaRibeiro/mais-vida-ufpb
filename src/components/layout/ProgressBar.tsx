import { motion, useScroll, useSpring } from 'motion/react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

/** Barra fina de progresso de leitura no topo da tela (decorativa). */
export function ProgressBar() {
  const reduz = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll()
  const suave = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 })
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-coral"
      style={{ scaleX: reduz ? scrollYProgress : suave }}
    />
  )
}
