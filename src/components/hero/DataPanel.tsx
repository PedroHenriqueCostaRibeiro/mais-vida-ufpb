import { ChevronRight } from 'lucide-react'
import { motion } from 'motion/react'
import { STATS } from '../../content/stats'
import { site } from '../../content/site'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { formatarNumero } from '../../lib/formatar'
import { Chip } from '../ui/Chip'
import { EASE, ENTRADA } from '../ui/entrada'

type Ponto = [number, number]

/** Caminho suave (Catmull-Rom → Bézier) por uma lista de pontos. */
function caminhoSuave(pts: Ponto[]): string {
  let d = `M${pts[0][0]},${pts[0][1]}`
  for (let i = 0; i < pts.length - 1; i++) {
    const [p0, p1, p2, p3] = [pts[i - 1] ?? pts[i], pts[i], pts[i + 1], pts[i + 2] ?? pts[i + 1]]
    const c1: Ponto = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2: Ponto = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0]},${p2[1]}`
  }
  return d
}

const VIOLETA: Ponto[] = [
  [8, 96],
  [48, 90],
  [88, 84],
  [128, 87],
  [168, 70],
  [208, 66],
  [248, 52],
  [288, 44],
]
const CORAL: Ponto[] = [
  [8, 112],
  [48, 104],
  [88, 99],
  [128, 88],
  [168, 82],
  [208, 64],
  [248, 50],
  [288, 24],
]

/** Painel 2: cartão de dados com os transplantes de rim em 2025. */
export function DataPanel() {
  const reduz = usePrefersReducedMotion()
  const p = site.hero.painelDados
  const [fimCoral, fimVioleta] = [CORAL.at(-1)!, VIOLETA.at(-1)!]

  const desenha = (atraso: number) =>
    reduz
      ? { initial: false as const }
      : {
          'data-animating': 'true',
          initial: { pathLength: 0 },
          animate: { pathLength: 1 },
          transition: { duration: 1.1, ease: EASE, delay: atraso },
        }
  const surge = (atraso: number) =>
    reduz
      ? { initial: false as const }
      : {
          'data-animating': 'true',
          initial: { scale: 0, opacity: 0 },
          animate: { scale: 1, opacity: 1 },
          transition: { type: 'spring' as const, stiffness: 420, damping: 18, delay: atraso },
        }

  return (
    <div className="painel painel-dados">
      <div className="cartao-dados">
        <div className="cartao-dados-topo">
          <p className="cartao-dados-titulo">{p.titulo}</p>
          <a href="#numeros" className="cartao-dados-mais" aria-label={p.verMais}>
            <ChevronRight aria-hidden="true" />
          </a>
        </div>
        <p className="cartao-dados-numero">{formatarNumero(STATS.kidneyTransplants2025.value)}</p>
        <p className="cartao-dados-linha">
          <Chip>{p.variacao}</Chip>
          <span>{p.texto}</span>
        </p>

        <svg aria-hidden="true" viewBox="0 0 300 136" className="cartao-dados-grafico" overflow="visible">
          {Array.from({ length: 25 }, (_, i) => (
            <motion.line
              key={i}
              x1={8 + i * 11.666}
              x2={8 + i * 11.666}
              y1={128}
              y2={i % 4 === 0 ? 120 : 123}
              stroke="#CFCFD2"
              strokeWidth={1.4}
              {...(reduz
                ? { initial: false as const }
                : {
                    'data-animating': 'true',
                    initial: { opacity: 0 },
                    animate: { opacity: 1 },
                    transition: { duration: 0.4, delay: ENTRADA.grafico - 0.25 + i * 0.012 },
                  })}
            />
          ))}
          <line
            x1={fimCoral[0]}
            x2={fimCoral[0]}
            y1={fimCoral[1] + 8}
            y2={128}
            stroke="#C9C9CC"
            strokeDasharray="3 3"
          />
          <motion.path
            d={caminhoSuave(VIOLETA)}
            fill="none"
            stroke="var(--color-violet)"
            strokeWidth={3}
            strokeLinecap="round"
            {...desenha(ENTRADA.grafico)}
          />
          <motion.path
            d={caminhoSuave(CORAL)}
            fill="none"
            stroke="var(--color-coral)"
            strokeWidth={3}
            strokeLinecap="round"
            {...desenha(ENTRADA.grafico + 0.12)}
          />
          <motion.g style={{ transformBox: 'fill-box', transformOrigin: 'center' }} {...surge(ENTRADA.pontos)}>
            <circle cx={fimCoral[0]} cy={fimCoral[1]} r={11} fill="var(--color-coral)" opacity={0.16} />
            <circle cx={fimCoral[0]} cy={fimCoral[1]} r={5.2} fill="var(--color-coral)" />
          </motion.g>
          <motion.g style={{ transformBox: 'fill-box', transformOrigin: 'center' }} {...surge(ENTRADA.pontos + 0.1)}>
            <circle
              cx={fimVioleta[0]}
              cy={fimVioleta[1]}
              r={5}
              fill="#fff"
              stroke="var(--color-violet)"
              strokeWidth={2.6}
            />
          </motion.g>
        </svg>
        <p className="cartao-dados-fonte">{p.fonte}</p>
      </div>
    </div>
  )
}
