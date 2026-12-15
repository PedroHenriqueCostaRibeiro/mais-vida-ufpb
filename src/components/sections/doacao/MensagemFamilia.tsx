import { Check, Copy, MessageCircle, ShieldCheck } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import { FAMILY_MESSAGE_SECTION, RECIPIENTS } from '../../../content/familyMessage'
import { DISCLAIMERS } from '../../../content/geral'
import type { RecipientId } from '../../../content/types'
import { buildFamilyMessage, buildWhatsAppUrl } from '../../../lib/whatsapp'
import { Reveal } from '../../ui/Reveal'
import { CartaoMensagem } from './CartaoMensagem'

const IDS = Object.keys(RECIPIENTS) as RecipientId[]
const COPIADO = 'Texto copiado!'

const chip =
  'relative inline-flex min-h-11 cursor-pointer items-center rounded-full border px-4 text-[0.95rem] transition-colors has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-violet-text'

/** Gera a mensagem para a família; copiar ou enviar no WhatsApp. Nada é guardado; o texto só sai pelo botão do WhatsApp. */
export function MensagemFamilia() {
  const id = useId()
  const [nome, setNome] = useState('')
  const [destinatario, setDestinatario] = useState<RecipientId>('familia')
  const [aviso, setAviso] = useState('')
  const [falhou, setFalhou] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])

  const texto = buildFamilyMessage({ name: nome, recipient: destinatario })

  async function copiar() {
    setFalhou(false)
    clearTimeout(timer.current)
    try {
      if (!navigator.clipboard?.writeText) throw new Error('sem clipboard')
      await navigator.clipboard.writeText(texto)
      setAviso(COPIADO)
      timer.current = setTimeout(() => setAviso(''), 2000)
    } catch {
      setAviso('')
      setFalhou(true)
    }
  }

  return (
    <div className="grid gap-8 rounded-[16px] border border-black/10 bg-page p-6 shadow-[0_24px_50px_-36px_rgba(0,0,0,0.4)] sm:p-8 lg:grid-cols-[1.1fr_1fr] lg:gap-10">
      <div className="min-w-0">
        <Reveal>
          <h4 className="text-2xl leading-tight font-medium tracking-[-0.03em] text-balance">
            {FAMILY_MESSAGE_SECTION.title}
          </h4>
          <p className="mt-2 text-muted">{FAMILY_MESSAGE_SECTION.intro}</p>
        </Reveal>

        <div className="mt-6">
          <label htmlFor={`${id}-nome`} className="font-medium">
            Seu nome
          </label>
          <input
            id={`${id}-nome`}
            type="text"
            value={nome}
            maxLength={40}
            autoComplete="off"
            onChange={(e) => {
              setNome(e.target.value)
              setAviso('')
              setFalhou(false)
            }}
            className="mt-2 block min-h-12 w-full rounded-[12px] border border-black/55 bg-page px-4 text-base focus:border-violet-text"
          />
        </div>

        <fieldset className="mt-6">
          <legend className="font-medium">Para quem?</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {IDS.map((r) => (
              <label
                key={r}
                className={`${chip} ${destinatario === r ? 'border-ink bg-ink text-white' : 'border-black/15 bg-page text-ink hover:border-black/40'}`}
              >
                <input
                  type="radio"
                  name={`${id}-destinatario`}
                  value={r}
                  checked={destinatario === r}
                  onChange={() => {
                    setDestinatario(r)
                    setAviso('')
                    setFalhou(false)
                  }}
                  className="sr-only"
                />
                {RECIPIENTS[r].label}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="flex min-w-0 flex-col">
        <p className="font-medium">Prévia da mensagem</p>
        <div className="mt-2">
          <CartaoMensagem mensagem={texto} />
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={copiar}
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-black/20 bg-page px-5 font-medium text-ink transition-colors hover:bg-black/[0.04]"
          >
            {aviso === COPIADO ? (
              <Check aria-hidden="true" className="size-5" />
            ) : (
              <Copy aria-hidden="true" className="size-5" />
            )}
            Copiar texto
          </button>
          <a
            href={buildWhatsAppUrl(texto)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-success px-5 font-medium text-white transition-colors hover:bg-success/90"
          >
            <MessageCircle aria-hidden="true" className="size-5" />
            Enviar no WhatsApp
            <span className="sr-only"> (abre em nova janela)</span>
          </a>
        </div>
        <p role="status" aria-live="polite" className="mt-2 min-h-6 text-[0.95rem] font-medium text-ink">
          {aviso}
        </p>
        {falhou && (
          <p role="alert" className="text-[0.95rem] font-medium text-coral-ink">
            Não foi possível copiar. Selecione o texto e copie manualmente.
          </p>
        )}
        <p className="mt-3 flex items-start gap-2 text-sm text-muted">
          <ShieldCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-violet-text" />
          {DISCLAIMERS.privacyMensagem}
        </p>
      </div>
    </div>
  )
}
