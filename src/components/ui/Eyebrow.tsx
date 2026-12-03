import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
  as?: 'p' | 'h2'
  id?: string
}

/**
 * Eyebrow com o quadrado coral. coral-ink sobre o cinza do painel fica em 4,44:1, então dentro de
 * uma Section `tom="cinza"` (que marca `data-tom`) o texto passa a ser preto.
 */
export function Eyebrow({ children, as: Tag = 'p', id }: Props) {
  return (
    <Tag
      id={id}
      className="flex items-center gap-2 text-sm font-semibold tracking-[0.08em] text-coral-ink uppercase in-data-[tom=cinza]:text-ink"
    >
      <span aria-hidden="true" className="inline-block size-2 bg-coral" />
      {children}
    </Tag>
  )
}
