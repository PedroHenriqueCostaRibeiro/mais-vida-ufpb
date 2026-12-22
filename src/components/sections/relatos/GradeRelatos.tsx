import { AnimatePresence, motion, useIsPresent } from 'motion/react'
import { useState } from 'react'
import { ListenButton } from '../../../a11y/ListenButton'
import { STORIES, STORIES_COPY, STORIES_SECTION } from '../../../content/stories'
import type { Story, StoryOrgan } from '../../../content/types'
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion'
import { EASE } from '../../ui/entrada'
import { Subsecao } from '../../ui/Subsecao'
import { LinkFonte } from '../../ui/LinkFonte'
import { RotuloFontes } from './RotuloFontes'

type Filtro = 'todos' | StoryOrgan

const FILTROS: Filtro[] = ['todos', 'rim', 'coracao', 'figado', 'cornea']
const textoFiltro = (f: Filtro) => (f === 'todos' ? STORIES_COPY.allLabel : STORIES_COPY.organLabels[f])

const TONS: Record<StoryOrgan, string> = {
  rim: 'from-mint to-[#b5e6cf]',
  coracao: 'from-[#ffd9d3] to-[#ffb3a7]',
  figado: 'from-[#fdecc8] to-[#f8d58f]',
  cornea: 'from-sky to-[#b7d3f5]',
}

function CartaoRelato({ story }: { story: Story }) {
  const presente = useIsPresent()
  const orgao = STORIES_COPY.organLabels[story.organ]
  return (
    <article
      aria-hidden={presente ? undefined : true}
      inert={!presente}
      className="flex h-full min-w-0 flex-col overflow-hidden rounded-[16px] border border-black/10 bg-page"
    >
      <div className={`relative h-28 bg-linear-to-br ${TONS[story.organ]}`}>
        <span
          aria-hidden="true"
          className="absolute bottom-3 left-5 text-6xl font-semibold tracking-[-0.05em] text-ink/15"
        >
          {story.name.replace(/^(Dona|Seu)\s+/, '').charAt(0)}
        </span>
        <span className="absolute top-4 left-4 rounded-full bg-page/90 px-3 py-1 text-sm font-medium text-ink">
          {story.livingDonor ? `${orgao} · ${STORIES_COPY.livingDonorSuffix}` : orgao}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h4 className="text-xl leading-snug font-medium tracking-[-0.02em] text-balance">{story.name}</h4>
        <p className="mt-1 text-[0.95rem] text-muted">
          {story.ageLabel ? `${story.ageLabel} · ${story.city}` : story.city}
        </p>
        <p className="mt-5 text-sm font-semibold tracking-[0.06em] text-coral-ink uppercase">
          {STORIES_COPY.beforeTitle}
        </p>
        <p className="mt-1 leading-relaxed text-ink">{story.before}</p>
        <p className="mt-4 text-sm font-semibold tracking-[0.06em] text-coral-ink uppercase">
          {STORIES_COPY.afterTitle}
        </p>
        <p className="mt-1 leading-relaxed text-ink">{story.after}</p>
        <p className="mt-4 text-[0.95rem] text-muted">
          Fonte: <LinkFonte fonte={story.fonte} />
        </p>
        <ListenButton text={`${story.before} ${story.after}`} className="mt-2 self-start" />
      </div>
    </article>
  )
}

export function GradeRelatos() {
  const reduz = usePrefersReducedMotion()
  const [filtro, setFiltro] = useState<Filtro>('todos')
  const itens = filtro === 'todos' ? STORIES : STORIES.filter((s) => s.organ === filtro)

  return (
    <Subsecao
      id="historias"
      eyebrow={STORIES_SECTION.eyebrow}
      titulo={STORIES_SECTION.title}
      intro={STORIES_SECTION.intro}
    >
      <RotuloFontes />
      <div role="group" aria-label={STORIES_COPY.filterLabel} className="mt-6 flex flex-wrap gap-2">
        {FILTROS.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filtro === f}
            onClick={() => setFiltro(f)}
            className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border px-5 font-medium transition-colors ${
              filtro === f ? 'border-ink bg-ink text-white' : 'border-black/15 bg-page text-ink hover:border-black/40'
            }`}
          >
            {textoFiltro(f)}
          </button>
        ))}
      </div>
      <p role="status" aria-live="polite" className="mt-4 text-[0.95rem] text-muted">
        {STORIES_COPY.shownCount(itens.length)}
      </p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {reduz ? (
          itens.map((s) => (
            <li key={s.id}>
              <CartaoRelato story={s} />
            </li>
          ))
        ) : (
          <AnimatePresence mode="popLayout" initial={false}>
            {itens.map((s) => (
              <motion.li
                key={s.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                <CartaoRelato story={s} />
              </motion.li>
            ))}
          </AnimatePresence>
        )}
      </ul>
    </Subsecao>
  )
}
