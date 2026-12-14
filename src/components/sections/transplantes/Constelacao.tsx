import { motion, type TargetAndTransition } from 'motion/react'
import { LIVES_CONSTELLATION } from '../../../content/home'
import { LIVES_PER_DONOR } from '../../../content/organs'
import type { DonatableId } from '../../../content/types'
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion'
import { OrganIcon } from '../../ui/OrganIcon'
import { PixelHeart } from '../../ui/PixelHeart'
import { Reveal } from '../../ui/Reveal'

/** Geometria em % do quadrado (centro 50,50). */
const RAIO_PESSOA = 38
const RAIO_INICIO = 13
const RAIO_FIM = 28
const PONTOS = 6
const PASSO = 0.28

/** Ícone de cada órgão da constelação (os mesmos de "O que pode ser doado"). */
const ICONE: Record<(typeof LIVES_PER_DONOR)[number], DonatableId> = {
  Rim: 'rins',
  Fígado: 'figado',
  Coração: 'coracao',
  Pulmão: 'pulmoes',
  Pâncreas: 'pancreas',
  Intestino: 'intestino',
}

const arred = (n: number) => Math.round(n * 100) / 100

const PESSOAS = LIVES_PER_DONOR.map((orgao, i) => {
  const ang = -Math.PI / 2 + (i * 2 * Math.PI) / LIVES_PER_DONOR.length
  const cos = Math.cos(ang)
  const sin = Math.sin(ang)
  const em = (r: number) => ({ x: arred(50 + r * cos), y: arred(50 + r * sin) })
  const pontos = Array.from({ length: PONTOS }, (_, k) =>
    em(RAIO_INICIO + ((RAIO_FIM - RAIO_INICIO) * k) / (PONTOS - 1)),
  )
  return { orgao, i, ...em(RAIO_PESSOA), pontos }
})

/** Constelação das 8 vidas: um doador falecido no centro, 8 pessoas em volta ligadas por fios de pixels. */
export function Constelacao() {
  const parado = usePrefersReducedMotion()
  const anima = (delay: number, de: TargetAndTransition, para: TargetAndTransition) =>
    parado
      ? {}
      : { initial: de, whileInView: para, viewport: { once: true, amount: 0.4 }, transition: { delay, duration: 0.35 } }

  return (
    <Reveal>
      {/* role="img" fica no desenho, não na <figure>: assim a legenda continua acessível */}
      <figure className="mx-auto max-w-xl min-w-0">
        <div
          role="img"
          aria-label={LIVES_CONSTELLATION.label}
          className="relative mx-auto aspect-square w-full max-w-md"
        >
          <motion.div
            {...anima(0, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1 })}
            className="absolute top-1/2 left-1/2 w-[18%] -translate-x-1/2 -translate-y-1/2 text-coral"
          >
            <PixelHeart className="h-auto w-full" />
          </motion.div>
          {PESSOAS.flatMap((p) =>
            p.pontos.map((pt, k) => (
              <motion.span
                key={`${p.i}-${k}`}
                {...anima(0.4 + p.i * PASSO + k * 0.04, { opacity: 0 }, { opacity: 1 })}
                className="absolute size-1.5 -translate-x-1/2 -translate-y-1/2 bg-coral-light sm:size-2"
                style={{ left: `${pt.x}%`, top: `${pt.y}%` }}
              />
            )),
          )}
          {PESSOAS.map((p) => (
            <motion.div
              key={p.i}
              data-vida=""
              {...anima(0.4 + p.i * PASSO + 0.3, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1 })}
              className="absolute flex w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1"
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
            >
              <span className="flex size-11 items-center justify-center rounded-full border border-violet/30 bg-lavender-2 text-violet-text">
                <OrganIcon id={ICONE[p.orgao]} className="size-5" />
              </span>
              <span className="text-sm font-medium text-ink">{p.orgao}</span>
            </motion.div>
          ))}
        </div>
        <figcaption className="mt-4 text-center text-lg text-pretty text-muted">
          {LIVES_CONSTELLATION.caption}
        </figcaption>
      </figure>
    </Reveal>
  )
}
