import { useRef, type KeyboardEvent } from 'react'

/** Ids derivados do idBase: o consumidor põe id={painelId(idBase)} e aria-labelledby={abaId(idBase, valor)} no painel ativo. */
export const abaId = (idBase: string, id: string) => `${idBase}-aba-${id}`
export const painelId = (idBase: string) => `${idBase}-painel`

type Props<T extends string> = {
  /** Base dos ids (ex.: useId() do consumidor). */
  idBase: string
  label: string
  options: { id: T; label: string }[]
  value: T
  onChange: (v: T) => void
}

/** Pílulas exclusivas como abas (role tablist), com setas ←/→ e tabindex móvel. */
export function SegmentedToggle<T extends string>({ idBase, label, options, value, onChange }: Props<T>) {
  const refs = useRef<(HTMLButtonElement | null)[]>([])

  function aoTeclar(e: KeyboardEvent, i: number) {
    let alvo = -1
    if (e.key === 'ArrowRight') alvo = (i + 1) % options.length
    else if (e.key === 'ArrowLeft') alvo = (i - 1 + options.length) % options.length
    else if (e.key === 'Home') alvo = 0
    else if (e.key === 'End') alvo = options.length - 1
    if (alvo < 0) return
    e.preventDefault()
    onChange(options[alvo].id)
    refs.current[alvo]?.focus()
  }

  return (
    <div
      role="tablist"
      aria-label={label}
      className="inline-flex max-w-full flex-wrap gap-1 rounded-full bg-panel p-1"
    >
      {options.map((o, i) => {
        const ativo = o.id === value
        return (
          <button
            key={o.id}
            ref={(el) => {
              refs.current[i] = el
            }}
            id={abaId(idBase, o.id)}
            aria-controls={ativo ? painelId(idBase) : undefined}
            type="button"
            role="tab"
            aria-selected={ativo}
            tabIndex={ativo ? 0 : -1}
            onClick={() => onChange(o.id)}
            onKeyDown={(e) => aoTeclar(e, i)}
            className={`min-h-11 min-w-11 rounded-full px-5 text-base font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
              ativo ? 'bg-ink text-white' : 'text-ink hover:bg-white'
            }`}
          >
            {o.label}
          </button>
        )
      })}
    </div>
  )
}
