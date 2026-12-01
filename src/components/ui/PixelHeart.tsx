/** Matriz do coraçãozinho de pixels (7 × 6), usada na marca e nos nós do fio. */
export const MATRIZ_CORACAO = ['.XX.XX.', 'XXXXXXX', 'XXXXXXX', '.XXXXX.', '..XXX..', '...X...'] as const

/** Células preenchidas do coração, com origem no canto superior esquerdo. */
export const CELULAS_CORACAO: { col: number; lin: number }[] = MATRIZ_CORACAO.flatMap((linha, lin) =>
  [...linha].flatMap((c, col) => (c === 'X' ? [{ col, lin }] : [])),
)

export function PixelHeart({ className = '', titulo }: { className?: string; titulo?: string }) {
  return (
    <svg
      viewBox="0 0 7 6"
      shapeRendering="crispEdges"
      className={className}
      role={titulo ? 'img' : undefined}
      aria-hidden={titulo ? undefined : true}
      aria-label={titulo}
    >
      {CELULAS_CORACAO.map(({ col, lin }) => (
        <rect key={`${col}-${lin}`} x={col} y={lin} width={1} height={1} fill="currentColor" />
      ))}
    </svg>
  )
}
