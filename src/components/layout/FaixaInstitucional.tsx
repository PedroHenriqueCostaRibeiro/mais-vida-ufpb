import { motion } from 'motion/react'
import { useId, useState } from 'react'
import { equipe } from '../../content/equipe'
import { logos } from '../../content/logos'
import { site } from '../../content/site'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { EASE, ENTRADA } from '../ui/entrada'

export function FaixaInstitucional() {
  const reduz = usePrefersReducedMotion()
  const [aberta, setAberta] = useState(false)
  const listaId = useId()
  const f = site.faixa
  const linha = `${equipe.instituicoes.join(' · ')} · ${f.emParceria} ${equipe.parceiro}`
  const nomes = equipe.alunos.map((a) => a.nome).join(' · ')

  return (
    <div className="border-b border-black/[0.07] bg-page">
      <motion.div
        data-animating={reduz ? undefined : 'true'}
        initial={reduz ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, ease: EASE, delay: ENTRADA.barra }}
        className="mx-auto max-w-[1514px] px-4 py-2 text-[0.8rem] leading-snug text-nav-ink sm:px-6"
      >
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          {logos.map((l) => (
            <img key={l.id} src={l.src} alt={l.alt} className="h-8 w-auto sm:h-10" />
          ))}
          <p>{linha}</p>
        </div>
        <button
          type="button"
          aria-expanded={aberta}
          aria-controls={listaId}
          onClick={() => setAberta((v) => !v)}
          className="-my-1 inline-flex min-h-11 items-center font-semibold underline underline-offset-4 sm:hidden"
        >
          {aberta ? f.ocultarEquipe : f.verEquipe}
        </button>
        <p id={listaId} className={`${aberta ? 'block' : 'hidden sm:block'} sm:mt-1`}>
          <span className="font-semibold">{f.equipe}:</span> {nomes}
          {equipe.orientador !== null && (
            <>
              {' '}
              · {f.orientacao}: {equipe.orientador}
            </>
          )}
        </p>
      </motion.div>
    </div>
  )
}
