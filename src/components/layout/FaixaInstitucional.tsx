import { motion } from 'motion/react'
import { Users } from 'lucide-react'
import { useId, type ReactNode } from 'react'
import { equipe } from '../../content/equipe'
import { logos, type Logo } from '../../content/logos'
import { site } from '../../content/site'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { EASE, ENTRADA } from '../ui/entrada'

/**
 * Primeira seção da página, no modelo do site dos alunos: selo, instituição e parceiro,
 * um espaço por logo e a caixa "Criadores do projeto". Fica acima do menu e rola com a página.
 */
export function FaixaInstitucional() {
  const reduz = usePrefersReducedMotion()
  const tituloId = useId()
  const criadoresId = useId()
  const f = site.faixa

  return (
    <section aria-labelledby={tituloId} className="border-b border-black/[0.07] bg-page">
      <motion.div
        data-animating={reduz ? undefined : 'true'}
        initial={reduz ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE, delay: ENTRADA.barra }}
        className="mx-auto max-w-[1200px] px-4 py-7 sm:px-6 sm:py-9 lg:px-8"
      >
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,29rem)] lg:items-center lg:gap-10">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-coral/25 bg-coral/[0.06] px-3 py-1 text-[0.7rem] font-semibold tracking-[0.08em] text-coral-ink uppercase">
              <span aria-hidden="true" className="inline-block size-1.5 bg-coral" />
              {f.selo}
            </p>
            {/* não é h2: o primeiro título da página continua sendo o h1 do hero */}
            <p
              id={tituloId}
              className="mt-3 text-[clamp(1.3rem,2.1vw,1.55rem)] leading-[1.2] font-semibold tracking-[-0.02em] text-balance"
            >
              {f.instituicao} <span className="text-coral-ink">{f.emParceria}</span> {semQuebraNoTraco(equipe.parceiro)}
            </p>
            <p className="mt-2 text-[0.85rem] leading-snug text-pretty text-muted">{f.local}</p>
          </div>

          <ul aria-label={f.rotuloLogos} className="grid grid-cols-3 gap-2.5 sm:gap-3">
            {logos.map((l) => (
              <li
                key={l.id}
                className="flex h-20 items-center justify-center rounded-[16px] border border-black/[0.08] bg-page p-3 shadow-[0_1px_3px_rgba(0,0,0,0.05)] sm:h-28 sm:p-4"
              >
                {l.src ? (
                  <ImagemLogo logo={l} src={l.src} />
                ) : (
                  <span className="text-center text-[0.75rem] leading-tight font-semibold text-balance text-muted sm:text-[0.85rem]">
                    {l.sigla}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 rounded-[16px] border border-black/[0.06] bg-panel/45 p-4 sm:mt-7 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
            <p
              id={criadoresId}
              className="flex items-center gap-2 text-[0.75rem] font-semibold tracking-[0.08em] text-coral-ink uppercase"
            >
              <Users aria-hidden="true" className="size-4" />
              {f.criadores}
            </p>
            <p className="text-[0.75rem] text-muted">{f.vinculo}</p>
          </div>
          <ul aria-labelledby={criadoresId} className="mt-3.5 flex flex-wrap gap-2">
            {equipe.alunos.map((a) => (
              <li
                key={a.nome}
                className="rounded-[10px] border border-black/[0.08] bg-page px-3 py-1.5 text-[0.85rem] font-semibold text-nav-ink"
              >
                {a.nome}
              </li>
            ))}
          </ul>
          {equipe.orientador !== null && (
            <p className="mt-3 text-[0.85rem] text-nav-ink">
              <span className="font-semibold">{f.orientacao}:</span> {equipe.orientador}
            </p>
          )}
        </div>
      </motion.div>
    </section>
  )
}

/** Logo dentro do cartão. A legenda repete o alt, então fica escondida do leitor de tela. */
function ImagemLogo({ logo, src }: { logo: Logo; src: string }) {
  const { legenda } = logo
  if (!legenda) return <img src={src} alt={logo.alt} className="max-h-full w-auto max-w-full object-contain" />
  if (legenda.posicao === 'lado')
    return (
      <span className="flex h-full items-center justify-center gap-2">
        <img src={src} alt={logo.alt} className="max-h-full w-auto object-contain sm:max-h-16" />
        <span aria-hidden="true" className="hidden text-[1.25rem] font-bold tracking-[-0.02em] text-[#1f4fb4] sm:block">
          {legenda.texto}
        </span>
      </span>
    )
  return (
    <span className="flex h-full w-full flex-col items-center justify-center gap-1.5">
      <img src={src} alt={logo.alt} className="min-h-0 w-auto max-w-full flex-1 object-contain" />
      <span
        aria-hidden="true"
        className="hidden text-center text-[0.6rem] leading-tight font-semibold text-balance text-nav-ink sm:block"
      >
        {legenda.texto}
      </span>
    </span>
  )
}

/** "SBN – Regional" não quebra entre a sigla e o travessão (o texto lido continua o mesmo). */
function semQuebraNoTraco(texto: string): ReactNode {
  const i = texto.indexOf(' – ')
  if (i < 0) return texto
  return (
    <>
      <span className="whitespace-nowrap">{texto.slice(0, i + 2)}</span>
      {texto.slice(i + 2)}
    </>
  )
}
