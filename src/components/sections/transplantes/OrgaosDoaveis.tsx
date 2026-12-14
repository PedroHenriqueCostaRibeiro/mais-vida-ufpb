import { useId, useState } from 'react'
import { DONATABLE_COPY, ORGANS, ORGAN_GROUP_LABELS } from '../../../content/organs'
import type { DonatableId } from '../../../content/types'
import { OrganIcon } from '../../ui/OrganIcon'
import { Reveal } from '../../ui/Reveal'
import { SegmentedToggle, abaId, painelId } from '../../ui/SegmentedToggle'
import { Subsecao } from '../../ui/Subsecao'

type Kind = (typeof ORGANS)[number]['kind']

const KINDS: Kind[] = ['orgao', 'tecido']
const ITENS = (kind: Kind) => ORGANS.filter((o) => o.kind === kind)

/** "O que pode ser doado?": grupos Órgãos/Tecidos, chips com aria-pressed e detalhe do escolhido. */
export function OrgaosDoaveis() {
  const idBase = useId()
  const [grupo, setGrupo] = useState<Kind>('orgao')
  const [escolhidos, setEscolhidos] = useState<Record<Kind, DonatableId>>({
    orgao: ITENS('orgao')[0].id,
    tecido: ITENS('tecido')[0].id,
  })
  const itens = ITENS(grupo)
  const atual = itens.find((o) => o.id === escolhidos[grupo]) ?? itens[0]

  return (
    <Subsecao id="orgaos-doaveis" titulo={DONATABLE_COPY.title}>
      <p className="mb-5 inline-flex rounded-full bg-lavender-1 px-4 py-2 text-base font-medium text-violet-text">
        {DONATABLE_COPY.livesBadge}
      </p>
      <div>
        <SegmentedToggle
          idBase={idBase}
          label={DONATABLE_COPY.tabsLabel}
          options={KINDS.map((k) => ({ id: k, label: DONATABLE_COPY.tabs[k] }))}
          value={grupo}
          onChange={setGrupo}
        />
      </div>
      <div
        role="tabpanel"
        id={painelId(idBase)}
        aria-labelledby={abaId(idBase, grupo)}
        className="mt-6 grid gap-8 lg:grid-cols-[1.2fr_1fr]"
      >
        <div>
          <p className="text-sm font-semibold tracking-[0.08em] text-muted uppercase">{ORGAN_GROUP_LABELS[grupo]}</p>
          <div role="group" aria-label={ORGAN_GROUP_LABELS[grupo]} className="mt-3 flex flex-wrap gap-2.5">
            {itens.map((o) => {
              const marcado = o.id === atual.id
              return (
                <button
                  key={o.id}
                  type="button"
                  aria-pressed={marcado}
                  onClick={() => setEscolhidos((e) => ({ ...e, [grupo]: o.id }))}
                  className={`inline-flex min-h-11 min-w-11 items-center gap-2.5 rounded-full py-2 pr-4 pl-3 text-base font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                    marcado ? 'bg-ink text-white' : 'border border-black/10 bg-page text-ink hover:bg-lavender-1'
                  }`}
                >
                  <OrganIcon id={o.id} className="size-5 shrink-0" />
                  {o.name}
                </button>
              )
            })}
          </div>
        </div>
        <Reveal>
          <div aria-live="polite" className="min-w-0 rounded-[16px] bg-panel p-6 sm:p-7">
            <div className="flex items-center gap-4">
              <span
                aria-hidden="true"
                className={`grid size-14 shrink-0 place-items-center rounded-[14px] ${
                  atual.kind === 'orgao' ? 'bg-coral/15 text-coral-ink' : 'bg-lavender-2 text-violet-text'
                }`}
              >
                <OrganIcon id={atual.id} className="size-7" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold tracking-[0.08em] text-muted uppercase">
                  {DONATABLE_COPY.kind[atual.kind]}
                </p>
                <h4 className="text-2xl font-medium tracking-[-0.02em] break-words">{atual.name}</h4>
              </div>
            </div>
            <p className="mt-5 text-sm font-semibold tracking-[0.08em] text-muted uppercase">
              {DONATABLE_COPY.benefitLabel}
            </p>
            {/* O texto vem em minúsculas do conteúdo; a primeira letra sobe só na tela. */}
            <p className="mt-1 text-xl leading-snug first-letter:uppercase">{atual.benefit}</p>
          </div>
        </Reveal>
      </div>
    </Subsecao>
  )
}
