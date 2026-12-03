import { Printer } from 'lucide-react'
import { useId, useState } from 'react'
import { createPortal, flushSync } from 'react-dom'
import { termo, type FamiliarTermo, type OrgaoTermo } from '../../content/termo'
import { montarTermo, type DadosTermo, type DocumentoTermo } from '../../lib/termo'

type Modo = 'preenchido' | 'branco'

const opcao =
  'flex min-h-11 cursor-pointer items-center gap-3 rounded-[12px] border border-black/15 bg-page px-3 py-2 text-[0.95rem] hover:border-black/40'
const caixa = 'size-5 shrink-0 accent-violet-text'
const botao =
  'inline-flex min-h-12 items-center gap-2 rounded-full border px-5 font-medium transition-colors'

export function FolhaTermo({ doc }: { doc: DocumentoTermo }) {
  return (
    <article className="[overflow-wrap:anywhere] bg-white p-6 text-[0.95rem] leading-relaxed text-black print:p-0 print:text-[11pt]">
      <p className="text-center text-xs uppercase tracking-wide">{doc.cabecalho}</p>
      <h4 className="mt-4 text-center text-lg font-bold">{doc.titulo}</h4>
      <p className="mt-4">{doc.baseLegal}</p>
      <p className="mt-4 font-medium">{doc.declaracao}</p>
      <p className="mt-3">{doc.pedido}</p>
      {doc.clausulas.map((c) => (
        <p key={c.titulo} className="mt-3">
          <strong>{c.titulo}.</strong> {c.texto}
        </p>
      ))}
      {doc.campos.map((c) => (
        <div key={c} className="mt-8">
          <div className="border-t border-black pt-1 text-sm">{c}</div>
        </div>
      ))}
      <div className="mt-10 grid gap-8 sm:grid-cols-2">
        {doc.assinaturas.map((a) => (
          <div key={a} className="border-t border-black pt-1 text-sm">
            {a}
          </div>
        ))}
      </div>
      <p className="mt-8 border-t border-black/30 pt-3 text-xs">{doc.rodape}</p>
    </article>
  )
}

export function TermoConsentimento() {
  const id = useId()
  const [nome, setNome] = useState('')
  const [todos, setTodos] = useState(true)
  const [orgaos, setOrgaos] = useState<OrgaoTermo[]>([])
  const [familiares, setFamiliares] = useState<FamiliarTermo[]>([])
  const [modo, setModo] = useState<Modo>('preenchido')

  const dados: DadosTermo = { nome, todos, orgaos, familiares }

  // Mexer no formulário volta ao modo preenchido (não usamos o afterprint: no celular ele pode disparar cedo demais).
  const editar = <T,>(definir: (v: T) => void) => (v: T) => {
    setModo('preenchido')
    definir(v)
  }

  const alternar = <T,>(lista: T[], item: T) => (lista.includes(item) ? lista.filter((x) => x !== item) : [...lista, item])

  const imprimir = (m: Modo) => {
    flushSync(() => setModo(m))
    window.print()
  }

  return (
    <div className="rounded-[16px] border border-black/10 bg-page p-6 shadow-[0_24px_50px_-36px_rgba(0,0,0,0.4)] sm:p-8">
      <h3 className="text-2xl font-medium tracking-[-0.03em]">{termo.titulo}</h3>
      <p role="note" className="mt-3 rounded-[12px] border border-violet-text/30 bg-lavender-1 p-4 font-medium text-ink">
        {termo.aviso}
      </p>
      <p className="mt-3 text-muted">{termo.intro}</p>

      <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-10">
        <form onSubmit={(e) => e.preventDefault()}>
          <label htmlFor={`${id}-nome`} className="font-medium">
            {termo.rotuloNome}
          </label>
          <input
            id={`${id}-nome`}
            type="text"
            value={nome}
            maxLength={80}
            autoComplete="name"
            onChange={(e) => editar(setNome)(e.target.value)}
            className="mt-2 block min-h-12 w-full rounded-[12px] border border-black/20 bg-page px-4 text-base focus:border-violet-text"
          />

          <fieldset className="mt-6">
            <legend className="font-medium">{termo.rotuloOrgaos}</legend>
            <div className="mt-2 grid gap-2">
              <label className={opcao}>
                <input type="radio" name={`${id}-todos`} checked={todos} onChange={() => editar(setTodos)(true)} className={caixa} />
                {termo.opcaoTodos}
              </label>
              <label className={opcao}>
                <input type="radio" name={`${id}-todos`} checked={!todos} onChange={() => editar(setTodos)(false)} className={caixa} />
                {termo.opcaoAlguns}
              </label>
            </div>
            {!todos && (
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {termo.orgaos.map((o) => (
                  <label key={o.id} className={opcao}>
                    <input
                      type="checkbox"
                      checked={orgaos.includes(o.id)}
                      onChange={() => editar(setOrgaos)(alternar(orgaos, o.id))}
                      className={caixa}
                    />
                    {o.rotulo}
                  </label>
                ))}
              </div>
            )}
          </fieldset>

          <fieldset className="mt-6">
            <legend className="font-medium">{termo.rotuloFamiliares}</legend>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {termo.familiares.map((f) => (
                <label key={f.id} className={opcao}>
                  <input
                    type="checkbox"
                    checked={familiares.includes(f.id)}
                    onChange={() => editar(setFamiliares)(alternar(familiares, f.id))}
                    className={caixa}
                  />
                  {f.rotulo}
                </label>
              ))}
            </div>
          </fieldset>
        </form>

        <div>
          <div
            role="region"
            aria-label={termo.rotuloPrevia}
            tabIndex={0}
            className="max-h-[32rem] overflow-y-auto rounded-[12px] border border-black/15 bg-white"
          >
            <FolhaTermo doc={montarTermo(dados)} />
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => imprimir('preenchido')}
              className={`${botao} border-transparent bg-ink text-white hover:bg-black`}
            >
              <Printer aria-hidden="true" className="size-5" />
              {termo.imprimir}
            </button>
            <button
              type="button"
              onClick={() => imprimir('branco')}
              className={`${botao} border-black/20 bg-page text-ink hover:bg-black/[0.04]`}
            >
              {termo.imprimirBranco}
            </button>
          </div>
          <p className="mt-4 text-[0.95rem] text-muted">{termo.privacidade}</p>
          <p className="mt-2 text-[0.95rem] text-muted">{termo.celular}</p>
        </div>
      </div>

      {createPortal(
        <div id="termo-impressao">
          <FolhaTermo doc={montarTermo(modo === 'branco' ? null : dados)} />
        </div>,
        document.body,
      )}
    </div>
  )
}
