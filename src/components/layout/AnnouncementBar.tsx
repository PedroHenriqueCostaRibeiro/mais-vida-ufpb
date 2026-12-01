import { motion } from 'motion/react'
import { site } from '../../content/site'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { EASE, ENTRADA } from '../ui/entrada'

export function AnnouncementBar() {
  const reduz = usePrefersReducedMotion()
  const { texto, link } = site.anuncio
  return (
    <div className="bg-coral-ink text-white">
      <motion.p
        data-animating={reduz ? undefined : 'true'}
        initial={reduz ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE, delay: ENTRADA.barra }}
        className="mx-auto flex max-w-[1514px] flex-wrap items-center justify-center gap-x-3 gap-y-0.5 px-4 py-2 text-center text-[0.8rem] leading-snug sm:text-[0.85rem]"
      >
        <span>{texto}</span>
        <a
          href={link.href}
          className="-my-3 inline-flex items-center py-3 font-semibold tracking-[0.07em] uppercase underline decoration-white/70 underline-offset-4 hover:decoration-white focus-visible:outline-white"
        >
          {link.rotulo}
        </a>
      </motion.p>
    </div>
  )
}
