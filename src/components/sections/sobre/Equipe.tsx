import { equipe } from '../../../content/equipe'
import { TEAM_AFFILIATION, TEAM_SECTION } from '../../../content/mv/team'
import { Reveal } from '../../ui/Reveal'
import { Subsecao } from '../../ui/Subsecao'

export function Equipe() {
  return (
    <Subsecao eyebrow={TEAM_SECTION.eyebrow} titulo={TEAM_SECTION.title}>
      {equipe.orientador && (
        <Reveal className="mb-3 rounded-[16px] bg-page p-6">
          <p className="text-[0.95rem] text-muted">Professor(a) orientador(a)</p>
          <p className="text-lg font-medium">{equipe.orientador}</p>
        </Reveal>
      )}
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {equipe.alunos.map((a, i) => (
          <Reveal key={a.nome} as="li" delay={(i % 3) * 0.06} className="min-w-0 rounded-[16px] bg-page p-6">
            <span
              aria-hidden="true"
              className="grid size-12 place-items-center rounded-[12px] bg-lavender-1 text-lg font-semibold text-violet-text"
            >
              {a.nome.charAt(0)}
            </span>
            <h4 className="mt-4 text-xl font-medium tracking-[-0.02em]">{a.nome}</h4>
            <p className="mt-2 leading-relaxed text-pretty">{a.papel}</p>
            <p className="mt-3 text-sm text-muted">{TEAM_AFFILIATION}</p>
          </Reveal>
        ))}
      </ul>
    </Subsecao>
  )
}
