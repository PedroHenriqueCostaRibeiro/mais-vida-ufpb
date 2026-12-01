import { Check, Copy, MessageCircle } from 'lucide-react'
import { useId, useRef, useState } from 'react'
import { familia } from '../../content/familia'
import { linkWhatsApp, montarMensagem, type Escolha } from '../../lib/mensagem'

type EstadoCopia = 'ocioso' | 'copiado' | 'falhou'

const chip =
  'relative inline-flex min-h-11 cursor-pointer items-center rounded-full border px-4 text-[0.95rem] transition-colors has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-violet-text'

export function GeradorMensagem() {
  const g = familia.gerador
  const id = useId()
  const [nome, setNome] = useState('')
  const [destinatario, setDestinatario] = useState(g.destinatarios[2])
  const [escolha, setEscolha] = useState<Escolha | null>(null)
  const [copia, setCopia] = useState<EstadoCopia>('ocioso')
  const previaRef = useRef<HTMLTextAreaElement>(null)

  const texto = escolha ? montarMensagem({ nome, destinatario, escolha }) : ''

  const mudar = <T,>(fn: (v: T) => void) => (v: T) => {
    fn(v)
    setCopia('ocioso')
  }

  const selecionarPrevia = () => {
    const el = previaRef.current
    if (!el) return false
    el.focus()
    el.setSelectionRange(0, el.value.length)
    return true
  }

  const copiar = async () => {
    if (!texto) return
    try {
      if (!navigator.clipboard?.writeText) throw new Error('sem clipboard')
      await navigator.clipboard.writeText(texto)
      setCopia('copiado')
    } catch {
      let ok = false
      try {
        ok = selecionarPrevia() && typeof document.execCommand === 'function' && document.execCommand('copy')
      } catch {
        ok = false
      }
      if (!ok) selecionarPrevia()
      setCopia(ok ? 'copiado' : 'falhou')
    }
  }

  return (
    <div className="grid gap-8 rounded-[16px] border border-black/10 bg-page p-6 shadow-[0_24px_50px_-36px_rgba(0,0,0,0.4)] sm:p-8 lg:grid-cols-[1.1fr_1fr] lg:gap-10">
      <div>
        <h3 className="text-2xl font-medium tracking-[-0.03em]">{g.titulo}</h3>
        <p className="mt-2 text-muted">{g.intro}</p>

        <div className="mt-6">
          <label htmlFor={`${id}-nome`} className="font-medium">
            {g.rotuloNome}
          </label>
          <input
            id={`${id}-nome`}
            type="text"
            value={nome}
            maxLength={40}
            autoComplete="given-name"
            placeholder={g.placeholderNome}
            onChange={(e) => mudar(setNome)(e.target.value)}
            className="mt-2 block min-h-12 w-full rounded-[12px] border border-black/20 bg-page px-4 text-base placeholder:text-[#6b6d71] focus:border-violet-text"
          />
        </div>

        <fieldset className="mt-6">
          <legend className="font-medium">{g.rotuloDestinatario}</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {g.destinatarios.map((d) => (
              <label
                key={d}
                className={`${chip} ${destinatario === d ? 'border-ink bg-ink text-white' : 'border-black/15 bg-page text-ink hover:border-black/40'}`}
              >
                <input
                  type="radio"
                  name={`${id}-destinatario`}
                  value={d}
                  checked={destinatario === d}
                  onChange={() => mudar(setDestinatario)(d)}
                  className="sr-only"
                />
                {d}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-6">
          <legend className="font-medium">{g.rotuloEscolha}</legend>
          <div className="mt-2 grid gap-2 sm:grid-cols-3">
            {g.escolhas.map((e) => (
              <label
                key={e.id}
                className={`${chip} justify-center rounded-[12px] py-2 text-center font-medium ${
                  escolha === e.id
                    ? 'border-violet-text bg-lavender-1 text-violet-text'
                    : 'border-black/15 bg-page text-ink hover:border-black/40'
                }`}
              >
                <input
                  type="radio"
                  name={`${id}-escolha`}
                  value={e.id}
                  checked={escolha === e.id}
                  onChange={() => mudar(setEscolha)(e.id)}
                  className="sr-only"
                />
                {e.rotulo}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="flex flex-col">
        <label htmlFor={`${id}-previa`} className="font-medium">
          {g.rotuloPrevia}
        </label>
        <div className="relative mt-2 flex-1">
          <textarea
            id={`${id}-previa`}
            ref={previaRef}
            readOnly
            value={texto}
            rows={8}
            className="block h-full min-h-56 w-full resize-none rounded-[16px] border-0 bg-[#DCF8C6] p-5 text-[1.02rem] leading-relaxed text-ink shadow-inner focus:outline-3 focus:outline-violet-text"
          />
          {!texto && (
            <p aria-hidden="true" className="pointer-events-none absolute inset-0 grid place-items-center p-6 text-center text-[#3d5a2f]">
              {g.semEscolha}
            </p>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={copiar}
            disabled={!texto}
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-black/20 bg-page px-5 font-medium text-ink transition-colors hover:bg-black/[0.04] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {copia === 'copiado' ? <Check aria-hidden="true" className="size-5" /> : <Copy aria-hidden="true" className="size-5" />}
            {g.copiar}
          </button>
          {texto && (
            <a
              href={linkWhatsApp(texto)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#0B6E4F] px-5 font-medium text-white transition-colors hover:bg-[#095c42]"
            >
              <MessageCircle aria-hidden="true" className="size-5" />
              {g.whatsapp}
              <span className="sr-only"> {g.whatsappAviso}</span>
            </a>
          )}
          <p role="status" aria-live="polite" className="min-h-6 text-[0.95rem] font-medium text-ink">
            {copia === 'copiado' ? g.copiado : copia === 'falhou' ? g.falhaCopiar : ''}
          </p>
        </div>
      </div>
    </div>
  )
}
