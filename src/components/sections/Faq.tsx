import { ChevronDown, Search, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useId, useState } from 'react'
import { faq } from '../../content/faq'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { filtrarFaq } from '../../lib/busca'
import { site } from '../../content/site'
import { EASE } from '../ui/entrada'

export function Faq() {
  const reduz = usePrefersReducedMotion()
  const id = useId()
  const [consulta, setConsulta] = useState('')
  const [abertos, setAbertos] = useState<Set<string>>(() => new Set())
  const itens = filtrarFaq(faq.itens, consulta)

  const alternar = (chave: string) =>
    setAbertos((atual) => {
      const novo = new Set(atual)
      if (novo.has(chave)) novo.delete(chave)
      else novo.add(chave)
      return novo
    })

  const contato = site.rodape.contatos[0]

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-10">
      <div className="lg:sticky lg:top-24 lg:self-start">
        <label htmlFor={`${id}-busca`} className="font-medium">
          {faq.rotuloBusca}
        </label>
        <div className="relative mt-2">
          <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted" />
          <input
            id={`${id}-busca`}
            type="search"
            value={consulta}
            onChange={(e) => setConsulta(e.target.value)}
            placeholder={faq.placeholderBusca}
            autoComplete="off"
            className="block min-h-12 w-full rounded-full border border-black/20 bg-page pr-12 pl-12 text-base placeholder:text-[#6b6d71] focus:border-violet-text [&::-webkit-search-cancel-button]:hidden"
          />
          {consulta && (
            <button
              type="button"
              onClick={() => setConsulta('')}
              aria-label={faq.limpar}
              className="absolute top-1/2 right-1 grid size-11 -translate-y-1/2 place-items-center rounded-full text-muted hover:bg-black/[0.06]"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          )}
        </div>
        <p role="status" aria-live="polite" className="mt-3 text-[0.95rem] text-muted">
          {faq.resultados.replace('{n}', String(itens.length)).replace('{total}', String(faq.itens.length))}
        </p>
      </div>

      <div>
        {itens.length === 0 ? (
          <div className="rounded-[16px] border border-dashed border-black/20 bg-page p-8 text-center">
            <p className="text-lg font-medium">{faq.nenhum}</p>
            <p className="mt-2 text-muted">{faq.nenhumDica}</p>
            <p className="mt-1 text-muted">
              {contato.nome}: {contato.detalhes.join(' · ')}
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-black/10 overflow-hidden rounded-[16px] border border-black/10 bg-page">
            {itens.map((item) => {
              const aberto = abertos.has(item.id)
              const painelId = `${id}-${item.id}`
              return (
                <li key={item.id}>
                  <h4>
                    <button
                      type="button"
                      aria-expanded={aberto}
                      aria-controls={painelId}
                      onClick={() => alternar(item.id)}
                      className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left text-[1.05rem] font-medium transition-colors hover:bg-black/[0.03] sm:px-6"
                    >
                      <span>{item.pergunta}</span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`size-5 shrink-0 text-muted transition-transform duration-300 ${aberto ? 'rotate-180' : ''}`}
                      />
                    </button>
                  </h4>
                  <AnimatePresence initial={false}>
                    {aberto && (
                      <motion.div
                        id={painelId}
                        key="painel"
                        initial={reduz ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reduz ? { opacity: 0, transition: { duration: 0 } } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 leading-relaxed text-muted sm:px-6">{item.resposta}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </div>
  )
}
