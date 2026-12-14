import { Users } from 'lucide-react'
import { familia } from '../../../content/familia'
import { Reveal } from '../../ui/Reveal'

/** Guia "A conversa com a família": como puxar o assunto e por que não doar também é legítimo. */
export function ConversaFamilia() {
  return (
    <div>
      <Reveal className="max-w-3xl">
        <h4 className="text-2xl leading-tight font-medium tracking-[-0.03em] text-balance sm:text-3xl">
          {familia.titulo}
        </h4>
        <p className="mt-4 text-lg leading-relaxed text-pretty text-muted">{familia.intro}</p>
      </Reveal>
      <h5 className="mt-8 text-xl font-medium tracking-[-0.02em]">{familia.dicasTitulo}</h5>
      <ol className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {familia.dicas.map((d, i) => (
          <Reveal as="li" key={d.id} delay={0.05 * i} className="min-w-0">
            <div className="h-full rounded-[16px] bg-page p-6">
              <span
                aria-hidden="true"
                className="grid size-10 place-items-center rounded-full bg-violet-text text-lg font-medium text-white"
              >
                {i + 1}
              </span>
              <h6 className="mt-4 text-lg leading-snug font-medium tracking-[-0.02em]">{d.titulo}</h6>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{d.texto}</p>
            </div>
          </Reveal>
        ))}
      </ol>
      <Reveal>
        <aside
          aria-labelledby="familia-legitimo"
          className="mt-8 rounded-[16px] bg-linear-to-b from-lavender-1 to-lavender-2 p-7 sm:p-8"
        >
          <span aria-hidden="true" className="grid size-12 place-items-center rounded-[12px] bg-violet-text text-white">
            <Users className="size-6" />
          </span>
          <h5 id="familia-legitimo" className="mt-5 text-2xl font-medium tracking-[-0.03em]">
            {familia.legitimo.titulo}
          </h5>
          <p className="mt-3 max-w-3xl text-[1.05rem] leading-relaxed text-ink">{familia.legitimo.texto}</p>
        </aside>
      </Reveal>
    </div>
  )
}
