import { ChevronDown, Search, X } from 'lucide-react'
import { useEffect, useId, useMemo, useState } from 'react'
import { ListenButton } from '../../../a11y/ListenButton'
import { FAQ, FAQ_COPY, FAQ_SEARCH_PLACEHOLDER, FAQ_SECTION } from '../../../content/faq'
import type { FaqCategory } from '../../../content/types'
import { searchFaq } from '../../../lib/faqSearch'
import { highlightSegments } from '../../../lib/highlight'
import { SegmentedToggle, abaId, painelId } from '../../ui/SegmentedToggle'
import { Subsecao } from '../../ui/Subsecao'

type Categoria = FaqCategory | 'todas'
const CATEGORIAS: Categoria[] = ['todas', 'doacao', 'transplante-renal']

/** Espera da contagem anunciada: o leitor de tela fala o total quando a digitação para, não a cada tecla. */
const ESPERA_ANUNCIO_MS = 500

function Destacado({ text, query }: { text: string; query: string }) {
  return (
    <>
      {highlightSegments(text, query).map((s, i) =>
        s.match ? (
          <mark key={i} className="rounded bg-[#ffe27a] px-0.5 text-ink">
            {s.text}
          </mark>
        ) : (
          s.text
        ),
      )}
    </>
  )
}

export function BuscaFaq() {
  const idBase = useId()
  const [consulta, setConsulta] = useState('')
  const [categoria, setCategoria] = useState<Categoria>('todas')
  const [escolha, setEscolha] = useState<{ chave: string; valor: string[] } | null>(null)
  const q = consulta.trim()
  const resultados = useMemo(() => searchFaq(FAQ, consulta, categoria), [consulta, categoria])
  const contagem = FAQ_COPY.count(resultados.length)
  const [anunciado, setAnunciado] = useState(contagem)
  useEffect(() => {
    if (anunciado === contagem) return
    const t = setTimeout(() => setAnunciado(contagem), ESPERA_ANUNCIO_MS)
    return () => clearTimeout(t)
  }, [anunciado, contagem])

  // Com busca, abre as respostas que contêm o termo (o <mark> ficaria invisível em item fechado); sem busca, nada é forçado.
  const abertasAuto = q
    ? resultados.filter((i) => highlightSegments(i.answer, consulta).some((x) => x.match)).map((i) => i.id)
    : []
  // Busca ou categoria novas voltam ao conjunto automático; a escolha do usuário vale só para a combinação atual.
  const chave = JSON.stringify([consulta, categoria])
  const abertas = escolha?.chave === chave ? escolha.valor : abertasAuto
  const alternar = (id: string) =>
    setEscolha({ chave, valor: abertas.includes(id) ? abertas.filter((x) => x !== id) : [...abertas, id] })

  const campo = `${idBase}-busca`
  return (
    <Subsecao id="faq" eyebrow={FAQ_SECTION.eyebrow} titulo={FAQ_SECTION.title} intro={FAQ_SECTION.intro}>
      <label htmlFor={campo} className="font-medium">
        {FAQ_COPY.searchLabel}
      </label>
      <div className="relative mt-2 max-w-2xl">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted"
        />
        <input
          id={campo}
          type="search"
          value={consulta}
          onChange={(e) => setConsulta(e.target.value)}
          placeholder={FAQ_SEARCH_PLACEHOLDER}
          autoComplete="off"
          className="block min-h-12 w-full rounded-full border border-black/55 bg-page pr-12 pl-12 text-base placeholder:text-[#6b6d71] focus:border-violet-text [&::-webkit-search-cancel-button]:hidden"
        />
        {consulta && (
          <button
            type="button"
            onClick={() => setConsulta('')}
            aria-label="Limpar busca"
            className="absolute top-1/2 right-1 grid size-11 -translate-y-1/2 place-items-center rounded-full text-muted hover:bg-black/[0.06]"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        )}
      </div>
      <div className="mt-4">
        <SegmentedToggle
          idBase={idBase}
          label={FAQ_COPY.categoryGroup}
          options={CATEGORIAS.map((c) => ({ id: c, label: FAQ_COPY.categories[c] }))}
          value={categoria}
          onChange={setCategoria}
        />
      </div>
      {/* A contagem visível acompanha a lista na hora; a anunciada (só para leitor de tela) espera a digitação parar. */}
      <p aria-hidden="true" className="mt-4 text-[0.95rem] text-muted">
        {contagem}
      </p>
      <p role="status" aria-live="polite" className="sr-only">
        {anunciado}
      </p>
      <div
        role="tabpanel"
        id={painelId(idBase)}
        aria-labelledby={abaId(idBase, categoria)}
        tabIndex={0}
        className="mt-4 min-w-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        {resultados.length === 0 ? (
          <p className="rounded-[16px] border border-dashed border-black/20 bg-page p-8 text-center text-lg font-medium">
            {FAQ_COPY.empty(q)}
          </p>
        ) : (
          <ul className="divide-y divide-black/10 overflow-hidden rounded-[16px] border border-black/10 bg-page">
            {resultados.map((item) => {
              const aberto = abertas.includes(item.id)
              const corpo = `${idBase}-r-${item.id}`
              return (
                <li key={item.id} data-testid="faq-item">
                  <h4>
                    <button
                      type="button"
                      aria-expanded={aberto}
                      aria-controls={corpo}
                      onClick={() => alternar(item.id)}
                      className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left text-[1.05rem] font-medium transition-colors hover:bg-black/[0.03] sm:px-6"
                    >
                      <span className="min-w-0 break-words">
                        <Destacado text={item.question} query={q} />
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`size-5 shrink-0 text-muted transition-transform duration-300 ${aberto ? 'rotate-180' : ''}`}
                      />
                    </button>
                  </h4>
                  <div id={corpo} hidden={!aberto} className="px-5 pb-5 sm:px-6">
                    <p className="leading-relaxed text-muted">
                      <Destacado text={item.answer} query={q} />
                    </p>
                    <ListenButton text={item.answer} className="mt-3" />
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </Subsecao>
  )
}
