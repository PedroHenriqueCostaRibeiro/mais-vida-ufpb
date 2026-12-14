import { motion, useInView } from 'motion/react'
import { useId, useRef } from 'react'
import { KIDNEY } from '../../../content/kidney'
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion'

/** Duração de uma volta do ciclo (s). */
const VOLTA = 4

/** Rim "deitado", com o hilo (de onde sai o ureter) embaixo, no centro. */
const RIM =
  'M120 102C120 66 152 48 200 48S280 66 280 102C280 138 260 162 234 160C218 159 210 144 200 144S182 159 166 160C140 162 120 138 120 102Z'
const MEMBRANA = 'M142 118H258'
const GLOMERULOS = [
  [168, 90],
  [200, 86],
  [232, 90],
] as const
const GOTA = 'M200 226C206 236 222 248 222 262A22 22 0 0 1 178 262C178 248 194 236 200 226Z'
const NIVEL_URINA = 'M181.4 266Q191 261 200 266T218.6 266A19 19 0 0 1 181.4 266Z'

type Tipo = 'cell' | 'toxin' | 'water'

/** Trajetos (pontos e instantes da volta, de 0 a 1). */
const ROTAS: Record<Tipo, { x: number[]; y: number[]; times: number[] }> = {
  cell: { x: [-12, 140, 200, 260, 412], y: [92, 92, 86, 92, 92], times: [0, 0.358, 0.5, 0.642, 1] },
  toxin: {
    x: [-12, 140, 182, 196, 200, 200, 200],
    y: [92, 92, 104, 128, 152, 226, 262],
    times: [0, 0.425, 0.547, 0.625, 0.693, 0.899, 1],
  },
  water: {
    x: [-12, 140, 190, 206, 200, 200, 200],
    y: [92, 92, 100, 128, 152, 226, 262],
    times: [0, 0.425, 0.547, 0.625, 0.693, 0.899, 1],
  },
}

const PARTICULAS: { tipo: Tipo; atraso: number }[] = [
  { tipo: 'cell', atraso: 0 },
  { tipo: 'toxin', atraso: 0.3 },
  { tipo: 'cell', atraso: 0.67 },
  { tipo: 'water', atraso: 1.3 },
  { tipo: 'cell', atraso: 1.33 },
  { tipo: 'cell', atraso: 2 },
  { tipo: 'toxin', atraso: 2.3 },
  { tipo: 'cell', atraso: 2.67 },
  { tipo: 'water', atraso: 3.3 },
  { tipo: 'cell', atraso: 3.33 },
]

/** Quadro estático: sangue misturado entra, sangue limpo sai, toxinas e líquido descem para a urina. */
const QUADRO: { tipo: Tipo; x: number; y: number }[] = [
  { tipo: 'cell', x: 22, y: 92 },
  { tipo: 'toxin', x: 50, y: 92 },
  { tipo: 'cell', x: 78, y: 92 },
  { tipo: 'water', x: 106, y: 92 },
  { tipo: 'cell', x: 200, y: 86 },
  { tipo: 'toxin', x: 192, y: 124 },
  { tipo: 'cell', x: 296, y: 92 },
  { tipo: 'cell', x: 336, y: 92 },
  { tipo: 'cell', x: 376, y: 92 },
  { tipo: 'water', x: 200, y: 192 },
  { tipo: 'toxin', x: 200, y: 264 },
]

/** Formas diferentes (não só cores): célula coral, toxina em losango lavanda, líquido em gota azul. */
function Forma({ tipo }: { tipo: Tipo }) {
  if (tipo === 'cell') return <circle r={6.5} strokeWidth={1.5} className="fill-coral stroke-coral-light" />
  if (tipo === 'toxin') return <path d="M0-7 7 0 0 7-7 0Z" className="fill-lavender-2" />
  return <path d="M0-8C3-4 5.5-1 5.5 2.5A5.5 5.5 0 0 1-5.5 2.5C-5.5-1-3-4 0-8Z" className="fill-sky" />
}

/** Rótulos em HTML (rem): crescem com o A+, o que texto dentro do SVG não faria. */
const ROTULO = 'text-sm leading-tight font-semibold sm:text-base'
const em = (x: number, y: number) => ({ left: `${(x / 400) * 100}%`, top: `${(y / 300) * 100}%` })

/**
 * Rim-filtro (SVG decorativo, aria-hidden): sangue em coral entra, toxinas e líquido
 * descem para a urina e o sangue filtrado (azul) sai. Com movimento reduzido, quadro estático.
 */
export function RimFiltro() {
  const reduz = usePrefersReducedMotion()
  const ref = useRef<SVGSVGElement>(null)
  const naTela = useInView(ref, { amount: 0.25 })
  const rodando = !reduz && naTela
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const { labels, legend, caption } = KIDNEY.filter

  return (
    <figure className="min-w-0 rounded-[16px] bg-ink p-4 text-white sm:p-6">
      <div aria-hidden="true" className="relative z-10 flex items-end justify-between gap-4 px-[3.5%]">
        <p className={`${ROTULO} max-w-[28%] text-coral-light`}>{labels.dirtyBlood}</p>
        <p className={`${ROTULO} max-w-[28%] text-right text-sky`}>{labels.cleanBlood}</p>
      </div>
      <div className="relative -mt-[18%]">
        <svg ref={ref} aria-hidden="true" viewBox="0 0 400 300" className="block h-auto w-full select-none">
          <defs>
            <linearGradient id={`corpo-${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--color-sky)" stopOpacity={0.35} />
              <stop offset="100%" stopColor="var(--color-sky)" stopOpacity={0.1} />
            </linearGradient>
          </defs>
          <path d="M-10 92H152" strokeWidth={24} strokeLinecap="round" className="stroke-coral/30" />
          <path d="M248 92H410" strokeWidth={24} strokeLinecap="round" className="stroke-sky/30" />
          <path d="M200 144V228" strokeWidth={13} strokeLinecap="round" className="stroke-lavender-2/30" />

          <path d={RIM} fill={`url(#corpo-${uid})`} strokeWidth={2.5} className="stroke-sky" />
          <path
            d={RIM}
            fill="none"
            strokeWidth={1.5}
            strokeDasharray="2 6"
            strokeLinecap="round"
            transform="translate(200 104) scale(0.8) translate(-200 -104)"
            className="stroke-sky/40"
          />
          {GLOMERULOS.map(([cx, cy]) => (
            <circle
              key={cx}
              cx={cx}
              cy={cy}
              r={12}
              strokeWidth={1.5}
              strokeDasharray="3 3"
              className="fill-sky/10 stroke-sky/60"
            />
          ))}

          {reduz ? (
            <path
              d={MEMBRANA}
              fill="none"
              strokeWidth={2}
              strokeDasharray="4 6"
              strokeLinecap="round"
              className="stroke-sky"
            />
          ) : (
            <motion.path
              d={MEMBRANA}
              fill="none"
              strokeWidth={2}
              strokeDasharray="4 6"
              strokeLinecap="round"
              className="stroke-sky"
              initial={{ strokeDashoffset: 0 }}
              animate={rodando ? { strokeDashoffset: [0, -20] } : { strokeDashoffset: 0 }}
              transition={rodando ? { duration: 1, ease: 'linear', repeat: Infinity } : { duration: 0 }}
            />
          )}

          <path d={GOTA} strokeWidth={2} className="fill-lavender-2/10 stroke-lavender-2" />
          <path d={NIVEL_URINA} className="fill-lavender-2/35" />

          {reduz
            ? QUADRO.map((p, i) => (
                <g key={i} data-particle={p.tipo} transform={`translate(${p.x} ${p.y})`}>
                  <Forma tipo={p.tipo} />
                </g>
              ))
            : PARTICULAS.map((p, i) => {
                const rota = ROTAS[p.tipo]
                // Toxinas e líquido somem dentro da gota; as células saem pela borda do desenho.
                const opacity = rota.x.map((_, k) => (p.tipo !== 'cell' && k === rota.x.length - 1 ? 0 : 1))
                return (
                  <motion.g
                    key={i}
                    data-particle={p.tipo}
                    initial={{ x: rota.x[0], y: rota.y[0], opacity: 0 }}
                    animate={rodando ? { x: rota.x, y: rota.y, opacity } : { x: rota.x[0], y: rota.y[0], opacity: 0 }}
                    transition={
                      rodando
                        ? { duration: VOLTA, ease: 'linear', times: rota.times, repeat: Infinity, delay: p.atraso }
                        : { duration: 0 }
                    }
                  >
                    <Forma tipo={p.tipo} />
                  </motion.g>
                )
              })}
        </svg>
        <span aria-hidden="true" className={`${ROTULO} absolute text-white`} style={em(278, 164)}>
          {labels.kidney}
        </span>
        <span aria-hidden="true" className={`${ROTULO} absolute text-lavender-2`} style={em(232, 254)}>
          {labels.urine}
        </span>
      </div>

      <ul aria-hidden="true" className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-white/85">
        {(['cell', 'toxin', 'water'] as const).map((tipo) => (
          <li key={tipo} className="inline-flex items-center gap-2">
            <svg viewBox="-9 -9 18 18" className="size-4">
              <Forma tipo={tipo} />
            </svg>
            {legend[tipo]}
          </li>
        ))}
      </ul>
      <figcaption className="mt-4 text-center text-base leading-relaxed font-medium text-pretty">{caption}</figcaption>
    </figure>
  )
}
