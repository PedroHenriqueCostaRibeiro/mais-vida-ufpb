import type { CSSProperties } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { gerarPixels, LADO } from './pixelThreadGeometry'

const PIXELS = gerarPixels()
const MEIA = 757
const INICIO_FADE = 540

/** Fio pixelado decorativo: onda suave com 4 coraçõezinhos e brilho que percorre a linha. */
export function PixelThread({ className = '' }: { className?: string }) {
  const reduz = usePrefersReducedMotion()
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox={`${-MEIA} -70 ${MEIA * 2} 140`}
      preserveAspectRatio="xMidYMid meet"
      className={`fio ${reduz ? '' : 'fio-animado'} ${className}`}
      data-animating={reduz ? undefined : 'true'}
    >
      {PIXELS.map((p) => {
        const fade =
          p.tipo === 'base' ? Math.max(0.15, 1 - (Math.abs(p.x) - INICIO_FADE) / (MEIA - INICIO_FADE)) : undefined
        return (
          <rect
            key={`${p.x.toFixed(2)}:${p.y.toFixed(2)}`}
            x={p.x - LADO / 2}
            y={p.y - LADO / 2}
            width={LADO}
            height={LADO}
            rx={0.8}
            className={`fio-${p.tipo}`}
            fillOpacity={fade}
            style={{ '--t': p.t.toFixed(4) } as CSSProperties}
          />
        )
      })}
    </svg>
  )
}
