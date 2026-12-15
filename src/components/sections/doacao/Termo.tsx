import { Download, ShieldCheck } from 'lucide-react'
import { useId, useState } from 'react'
import { ListenButton } from '../../../a11y/ListenButton'
import { CONSENT, CONSENT_LISTEN_LABEL, CONSENT_SECTION, CONSENT_SPEECH } from '../../../content/consent'
import { DISCLAIMERS } from '../../../content/geral'
import type { OrganId, RelationshipId } from '../../../content/types'
import { buildConsentTerm, type ConsentInput } from '../../../lib/consentTerm'
import { downloadBlob } from '../../../lib/download'
import { Reveal } from '../../ui/Reveal'
import { SegmentedToggle, abaId, painelId } from '../../ui/SegmentedToggle'
import { PreviaTermo } from './PreviaTermo'

type Modo = 'preenchido' | 'branco'
type Rascunho = Omit<ConsentInput, 'date'>

const ABAS: { id: Modo; label: string }[] = [
  { id: 'preenchido', label: 'Preencher' },
  { id: 'branco', label: 'Em branco' },
]
const TODOS = CONSENT.organs.map((o) => o.id)

// Borda com contraste >= 3:1 sobre o fundo (WCAG 1.4.11).
const CAMPO =
  'mt-2 block min-h-12 w-full rounded-[12px] border border-black/55 bg-page px-4 text-base focus:border-violet-text'

/** Montador do termo: estado só em useState (nada vai para storage, URL ou rede). */
export function Termo() {
  const idBase = useId()
  const ids = {
    nome: `${idBase}-nome`,
    doc: `${idBase}-doc`,
    par: `${idBase}-par`,
    doador: `${idBase}-doador`,
    cidade: `${idBase}-cidade`,
  }
  const [modo, setModo] = useState<Modo>('preenchido')
  const [rascunho, setRascunho] = useState<Rascunho>({
    declarantName: '',
    documentId: '',
    relationship: 'titular',
    donorName: '',
    cityUf: 'João Pessoa - PB',
    organs: TODOS,
  })
  const [hoje] = useState(() => new Date())
  const [ocupado, setOcupado] = useState(false)
  const [erro, setErro] = useState('')

  const termo = buildConsentTerm({ ...rascunho, date: hoje }, modo)
  const todos = rascunho.organs.length === TODOS.length

  function campo(nome: Exclude<keyof Rascunho, 'organs'>, valor: string) {
    setRascunho((r) => ({ ...r, [nome]: valor }))
  }
  function orgao(id: OrganId, marcado: boolean) {
    setRascunho((r) => ({ ...r, organs: TODOS.filter((o) => (o === id ? marcado : r.organs.includes(o))) }))
  }

  async function baixar() {
    if (ocupado) return
    setOcupado(true)
    setErro('')
    let exportConsentDocx
    try {
      ;({ exportConsentDocx } = await import('../../../lib/consentDocx'))
    } catch {
      // o chunk do gerador não veio (sem rede ou site publicado de novo depois que a aba abriu)
      setErro('Não foi possível carregar o gerador do arquivo. Recarregue a página e tente de novo.')
      setOcupado(false)
      return
    }
    try {
      downloadBlob(
        await exportConsentDocx(termo),
        modo === 'branco' ? 'termo-doacao-mais-vida-em-branco.docx' : 'termo-doacao-mais-vida.docx',
      )
    } catch {
      setErro('Não foi possível gerar o arquivo agora. Tente novamente.')
    } finally {
      setOcupado(false)
    }
  }

  return (
    <div id="termo" className="scroll-mt-16">
      <Reveal className="max-w-3xl">
        <h4 className="text-2xl leading-tight font-medium tracking-[-0.03em] text-balance">{CONSENT_SECTION.title}</h4>
        <p className="mt-2 text-muted">{CONSENT_SECTION.intro}</p>
        <ListenButton text={CONSENT_SPEECH} label={CONSENT_LISTEN_LABEL} className="mt-4" />
      </Reveal>

      <div className="mt-6">
        <SegmentedToggle idBase={idBase} label="Tipo de documento" options={ABAS} value={modo} onChange={setModo} />
      </div>

      <div className="mt-6 grid items-start gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-10">
        <div
          role="tabpanel"
          id={painelId(idBase)}
          aria-labelledby={abaId(idBase, modo)}
          className="min-w-0 rounded-[16px] border border-black/10 bg-page p-6 shadow-[0_24px_50px_-36px_rgba(0,0,0,0.4)] sm:p-8"
        >
          {modo === 'preenchido' ? (
            <div className="space-y-5">
              <div>
                <label htmlFor={ids.nome} className="font-medium">
                  Nome completo do(a) autorizante / declarante
                </label>
                <input
                  id={ids.nome}
                  type="text"
                  autoComplete="off"
                  value={rascunho.declarantName}
                  onChange={(e) => campo('declarantName', e.target.value)}
                  className={CAMPO}
                />
              </div>
              <div>
                <label htmlFor={ids.doc} className="font-medium">
                  CPF ou RG
                </label>
                <input
                  id={ids.doc}
                  type="text"
                  autoComplete="off"
                  value={rascunho.documentId}
                  onChange={(e) => campo('documentId', e.target.value)}
                  className={CAMPO}
                />
              </div>
              <div>
                <label htmlFor={ids.par} className="font-medium">
                  Grau de parentesco
                </label>
                <select
                  id={ids.par}
                  value={rascunho.relationship}
                  onChange={(e) => campo('relationship', e.target.value as RelationshipId)}
                  className={CAMPO}
                >
                  {CONSENT.relationships.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor={ids.doador} className="font-medium">
                  Nome do(a) doador(a) (opcional)
                </label>
                <input
                  id={ids.doador}
                  type="text"
                  autoComplete="off"
                  value={rascunho.donorName}
                  onChange={(e) => campo('donorName', e.target.value)}
                  className={CAMPO}
                />
              </div>
              <div>
                <label htmlFor={ids.cidade} className="font-medium">
                  Cidade / UF
                </label>
                <input
                  id={ids.cidade}
                  type="text"
                  autoComplete="off"
                  value={rascunho.cityUf}
                  onChange={(e) => campo('cityUf', e.target.value)}
                  className={CAMPO}
                />
              </div>
              <fieldset>
                <legend className="font-medium">Órgãos e tecidos</legend>
                <ul className="mt-2 grid grid-cols-1 gap-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  {CONSENT.organs.map((o) => (
                    <li key={o.id}>
                      <label className="flex min-h-11 cursor-pointer items-center gap-3 py-1">
                        <input
                          type="checkbox"
                          checked={rascunho.organs.includes(o.id)}
                          onChange={(e) => orgao(o.id, e.target.checked)}
                          className="size-5 shrink-0 accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-text"
                        />
                        <span>{o.label}</span>
                      </label>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => setRascunho((r) => ({ ...r, organs: todos ? [] : TODOS }))}
                  className="mt-2 inline-flex min-h-11 items-center rounded-full border border-black/20 bg-page px-5 font-medium text-ink transition-colors hover:bg-black/[0.04] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-text"
                >
                  {todos ? 'Desmarcar todos' : 'Marcar todos'}
                </button>
              </fieldset>
            </div>
          ) : (
            <p className="text-lg leading-relaxed text-muted">
              O modelo em branco traz todos os campos vazios para você imprimir e preencher à mão, junto com sua
              família.
            </p>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {/* aria-disabled (e não disabled) enquanto gera: quem usa o teclado não perde o foco. */}
            <button
              type="button"
              aria-disabled={ocupado || undefined}
              onClick={baixar}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 font-medium text-white transition-colors hover:bg-black/80 aria-disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-text"
            >
              <Download aria-hidden="true" className="size-5" />
              Baixar .docx
            </button>
          </div>
          {erro && (
            <p role="alert" className="mt-3 text-[0.95rem] font-medium text-coral-ink">
              {erro}
            </p>
          )}
          <p className="mt-4 flex items-start gap-2 text-sm text-muted">
            <ShieldCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-violet-text" />
            {DISCLAIMERS.privacy}
          </p>
        </div>

        <PreviaTermo termo={termo} />
      </div>
    </div>
  )
}
