import { ArrowDown } from 'lucide-react'
import { motion } from 'motion/react'
import { site } from '../../content/site'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { EASE, ENTRADA } from '../ui/entrada'
import { GlassButton } from '../ui/GlassButton'
import { PanelStrip } from './PanelStrip'
import { PixelThread } from './PixelThread'
import './hero.css'

type Props = { fotoPessoa?: string; fotoFlor?: string }

export function Hero({ fotoPessoa, fotoFlor }: Props) {
  const reduz = usePrefersReducedMotion()
  const h = site.hero

  const sobe = (delay: number, y: number | string = 16) =>
    reduz
      ? { initial: false as const }
      : {
          'data-animating': 'true',
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, ease: EASE, delay },
        }

  return (
    <section className="hero" aria-labelledby="hero-titulo">
      <div className="hero-prancheta">
        <div className="hero-texto">
          <h1 id="hero-titulo" className="hero-titulo">
            {h.titulo.map((linha, i) => (
              <span key={linha} className="hero-linha">
                <motion.span className="hero-linha-texto" {...sobe(ENTRADA.titulo + i * ENTRADA.passoTitulo, '108%')}>
                  {linha}
                </motion.span>
                {i < h.titulo.length - 1 ? ' ' : null}
              </span>
            ))}
          </h1>

          <motion.p className="hero-subtitulo" {...sobe(ENTRADA.subtitulo, 12)}>
            {h.subtitulo[0]} <br />
            {h.subtitulo[1]}
          </motion.p>

          <div className="hero-acoes">
            <PixelThread className="hero-fio" />
            <motion.div
              className="hero-botao-anel"
              {...(reduz
                ? { initial: false as const }
                : {
                    'data-animating': 'true',
                    initial: { opacity: 0, scale: 0.96 },
                    animate: { opacity: 1, scale: 1 },
                    transition: { duration: 0.7, ease: EASE, delay: ENTRADA.botao },
                  })}
            >
              <GlassButton href={h.cta.href} className="hero-botao">
                <motion.span className="inline-block" {...sobe(ENTRADA.botao + 0.12, 10)}>
                  {h.cta.rotulo}
                </motion.span>
              </GlassButton>
            </motion.div>
          </div>

          <motion.a href={h.secundario.href} className="hero-secundario" {...sobe(ENTRADA.botao + 0.2, 8)}>
            {h.secundario.rotulo}
            <ArrowDown aria-hidden="true" className="hero-secundario-icone" />
          </motion.a>
        </div>

        <PanelStrip fotoPessoa={fotoPessoa} fotoFlor={fotoFlor} />
      </div>
    </section>
  )
}
