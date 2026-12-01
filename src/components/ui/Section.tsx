import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

type Props = {
  id: string
  eyebrow: string
  titulo: string
  intro?: string
  tom?: 'claro' | 'cinza'
  children: ReactNode
}

/** Seção padrão: âncora com recuo para o menu fixo, eyebrow, título h2 e introdução. */
export function Section({ id, eyebrow, titulo, intro, tom = 'claro', children }: Props) {
  const tituloId = `${id}-titulo`
  return (
    <section
      id={id}
      aria-labelledby={tituloId}
      tabIndex={-1}
      className={`scroll-mt-16 py-20 outline-none sm:py-28 ${tom === 'cinza' ? 'bg-panel' : 'bg-page'}`}
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          {/* coral-ink sobre o cinza do painel fica em 4,44:1; nas seções cinza o texto é preto */}
          <p
            className={`flex items-center gap-2 text-sm font-semibold tracking-[0.08em] uppercase ${
              tom === 'cinza' ? 'text-ink' : 'text-coral-ink'
            }`}
          >
            <span aria-hidden="true" className="inline-block size-2 bg-coral" />
            {eyebrow}
          </p>
          <h2
            id={tituloId}
            className="mt-3 text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.05] font-medium tracking-[-0.03em] text-balance"
          >
            {titulo}
          </h2>
          {intro && <p className="mt-5 text-lg leading-relaxed text-pretty text-muted">{intro}</p>}
        </Reveal>
        <div className="mt-12 sm:mt-14">{children}</div>
      </div>
    </section>
  )
}
