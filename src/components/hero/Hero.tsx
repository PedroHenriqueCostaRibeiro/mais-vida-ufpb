import { motion } from 'motion/react'
import { ListenButton } from '../../a11y/ListenButton'
import { SITE_SUMMARY } from '../../content/mv/site'
import { STATS } from '../../content/mv/stats'
import { site } from '../../content/site'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { EASE, ENTRADA } from '../ui/entrada'
import { Chip } from '../ui/Chip'
import { ContadorValor } from '../ui/ContadorValor'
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
          <motion.p className="hero-selo" {...sobe(ENTRADA.titulo - 0.1, 8)}>
            <Chip>{h.selo}</Chip>
          </motion.p>

          <h1 id="hero-titulo" className="hero-titulo">
            {h.titulo.map((linha, i) => (
              <span key={linha} className="hero-linha">
                <motion.span className="hero-linha-texto" {...sobe(ENTRADA.titulo + i * ENTRADA.passoTitulo, '108%')}>
                  {i === h.titulo.length - 1 ? <span className="text-coral-ink">{linha}</span> : linha}
                </motion.span>
                {i < h.titulo.length - 1 ? ' ' : null}
              </span>
            ))}
          </h1>

          <motion.p className="hero-subtitulo" {...sobe(ENTRADA.subtitulo, 12)}>
            {h.subtitulo}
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
                    transition: {
                      duration: 0.7,
                      ease: EASE,
                      delay: ENTRADA.botao,
                    },
                  })}
            >
              <GlassButton href={h.cta.href} className="hero-botao">
                <motion.span className="inline-block" {...sobe(ENTRADA.botao + 0.12, 10)}>
                  {h.cta.rotulo}
                </motion.span>
              </GlassButton>
            </motion.div>
          </div>

          <motion.div className="hero-ouvir" {...sobe(ENTRADA.botao + 0.2, 8)}>
            <ListenButton text={SITE_SUMMARY} label={h.ouvir} />
          </motion.div>
        </div>

        <PanelStrip fotoPessoa={fotoPessoa} fotoFlor={fotoFlor} />
      </div>

      <motion.ul className="hero-numeros" aria-label={h.rotuloNumeros} {...sobe(ENTRADA.botao + 0.3, 8)}>
        {h.numeros.map((n) => (
          <li key={n.label} className="hero-numero">
            <strong className="hero-numero-valor">
              {'statId' in n ? (
                <ContadorValor valor={STATS[n.statId].value} casas={STATS[n.statId].decimals} />
              ) : (
                n.value
              )}
            </strong>
            <span className="hero-numero-rotulo">{n.label}</span>
          </li>
        ))}
      </motion.ul>
    </section>
  )
}
