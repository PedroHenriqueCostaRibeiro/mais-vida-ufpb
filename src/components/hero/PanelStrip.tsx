import { motion } from 'motion/react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { site } from '../../content/site'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { EASE, ENTRADA } from '../ui/entrada'
import { DataPanel } from './DataPanel'
import { FlowerPanel } from './FlowerPanel'
import { PersonPanel } from './PersonPanel'

type Props = { fotoPessoa?: string; fotoFlor?: string }

/**
 * Faixa de 3 painéis. No desktop é uma grade; abaixo de 1024px (ou em retrato)
 * vira um carrossel com scroll-snap e pontos que acompanham o painel visível.
 */
export function PanelStrip({ fotoPessoa, fotoFlor }: Props) {
  const reduz = usePrefersReducedMotion()
  const trilhoRef = useRef<HTMLUListElement>(null)
  const [ativo, setAtivo] = useState(0)

  const paineis: ReactNode[] = [
    <PersonPanel key="pessoa" foto={fotoPessoa} />,
    <DataPanel key="dados" />,
    <FlowerPanel key="flor" foto={fotoFlor} />,
  ]

  useEffect(() => {
    const trilho = trilhoRef.current
    if (!trilho || typeof IntersectionObserver === 'undefined') return
    const itens = [...trilho.children] as HTMLElement[]
    const obs = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (e.isIntersecting && e.intersectionRatio >= 0.6) setAtivo(itens.indexOf(e.target as HTMLElement))
        }
      },
      { root: trilho, threshold: [0.6] },
    )
    itens.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  const irPara = (i: number) => {
    const trilho = trilhoRef.current
    const alvo = trilho?.children[i] as HTMLElement | undefined
    if (!trilho || !alvo) return
    const esquerda = alvo.offsetLeft - (trilho.clientWidth - alvo.clientWidth) / 2
    trilho.scrollTo({ left: esquerda, behavior: reduz ? 'auto' : 'smooth' })
    setAtivo(i)
  }

  return (
    <div className="hero-faixa-area">
      <ul ref={trilhoRef} className="hero-faixa" aria-label={site.hero.rotuloPaineis}>
        {paineis.map((painel, i) => (
          <motion.li
            key={i}
            className="hero-faixa-item"
            {...(reduz
              ? { initial: false as const }
              : {
                  'data-animating': 'true',
                  initial: { opacity: 0, y: 48 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.9, ease: EASE, delay: ENTRADA.paineis + i * ENTRADA.passoPaineis },
                })}
          >
            {painel}
          </motion.li>
        ))}
      </ul>
      <div className="hero-pontos" role="group" aria-label={site.hero.rotuloPontos}>
        {paineis.map((_, i) => (
          <button
            key={i}
            type="button"
            className="hero-ponto"
            aria-label={site.hero.ponto.replace('{n}', String(i + 1)).replace('{total}', String(paineis.length))}
            aria-current={ativo === i ? 'true' : undefined}
            onClick={() => irPara(i)}
          >
            <span aria-hidden="true" />
          </button>
        ))}
      </div>
    </div>
  )
}
