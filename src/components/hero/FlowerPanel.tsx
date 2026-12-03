import { motion } from 'motion/react'
import fotoPadrao from '../../assets/img/flor.webp'
import { heroPaineis } from '../../content/heroPaineis'
import { site } from '../../content/site'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { formatarNumero } from '../../lib/formatar'
import { ENTRADA } from '../ui/entrada'
import { PixelHeart } from '../ui/PixelHeart'

const BARRAS = 25
const CENTRO = (BARRAS - 1) / 2
/** Alturas (0–1) da onda simétrica do medidor. */
const ALTURAS = Array.from({ length: BARRAS }, (_, i) => {
  const d = Math.abs(i - CENTRO)
  return 0.18 + 0.82 * Math.exp(-(d * d) / 46) * (0.78 + 0.22 * Math.cos(d * 1.25))
})

type Props = { foto?: string }

/** Painel 3: flor coral + cartão de vidro "Recusa familiar" + cartão "Até 8 vidas". */
export function FlowerPanel({ foto = fotoPadrao }: Props) {
  const reduz = usePrefersReducedMotion()
  const p = site.hero.painelFlor
  const recusa = heroPaineis.hero.recusaFamiliar
  const preenchidas = Math.round((recusa.valor / 100) * BARRAS)

  return (
    <div className="painel painel-flor">
      {/* foto decorativa: o conteúdo do painel está nos cartões */}
      <img src={foto} alt="" className="painel-flor-foto" decoding="async" />

      <div className="cartao-vidro">
        <p className="cartao-vidro-titulo">{p.recusaTitulo}</p>
        <p className="cartao-vidro-numero">
          {formatarNumero(recusa.valor)}
          {recusa.sufixo}
        </p>
        <div aria-hidden="true" className="medidor">
          {ALTURAS.map((h, i) => (
            <motion.span
              key={i}
              className={i < preenchidas ? 'medidor-barra medidor-barra-cheia' : 'medidor-barra'}
              style={{ height: `${(h * 100).toFixed(1)}%` }}
              {...(reduz
                ? { initial: false as const }
                : {
                    'data-animating': 'true',
                    initial: { scaleY: 0, opacity: 0 },
                    animate: { scaleY: 1, opacity: 1 },
                    transition: {
                      duration: 0.5,
                      ease: [0.22, 1, 0.36, 1] as const,
                      delay: ENTRADA.medidor + Math.abs(i - CENTRO) * 0.035,
                    },
                  })}
            />
          ))}
        </div>
        <p className="cartao-vidro-texto">{p.recusaTexto}</p>
        <p className="cartao-vidro-fonte">{p.recusaFonte}</p>
      </div>

      <div className="cartao-vidas">
        <div aria-hidden="true" className="avatares">
          <span className="avatar avatar-1">
            <PixelHeart className="avatar-coracao" />
          </span>
          <span className="avatar avatar-2">
            <PixelHeart className="avatar-coracao" />
          </span>
          <span className="avatar avatar-3">
            <PixelHeart className="avatar-coracao" />
          </span>
        </div>
        <p className="cartao-vidas-texto">
          <strong>{p.vidasTitulo}</strong>
          <span>{p.vidasTexto}</span>
          <span className="cartao-vidas-fonte">{p.vidasFonte}</span>
        </p>
      </div>
    </div>
  )
}
