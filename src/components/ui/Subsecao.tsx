import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

type Props = { id?: string; eyebrow?: string; titulo: string; intro?: string; children: ReactNode }

/** Subseção dentro de um bloco: eyebrow, título h3 e introdução opcionais, com recuo para o menu fixo. */
export function Subsecao({ id, eyebrow, titulo, intro, children }: Props) {
  return (
    <div id={id} className="scroll-mt-16">
      <Reveal className="max-w-3xl">
        {eyebrow && (
          <p className="flex items-center gap-2 text-sm font-semibold tracking-[0.08em] text-coral-ink uppercase">
            <span aria-hidden="true" className="inline-block size-2 bg-coral" />
            {eyebrow}
          </p>
        )}
        <h3 className="mt-3 text-[clamp(1.5rem,3vw,2.25rem)] leading-[1.1] font-medium tracking-[-0.02em] text-balance">
          {titulo}
        </h3>
        {intro && <p className="mt-4 text-lg leading-relaxed text-pretty text-muted">{intro}</p>}
      </Reveal>
      <div className="mt-8">{children}</div>
    </div>
  )
}
