import { logos, type Logo } from '../../../content/logos'
import { site } from '../../../content/site'
import { Reveal } from '../../ui/Reveal'
import { Subsecao } from '../../ui/Subsecao'

/** Logos das instituições, no fim do bloco "Sobre". Um cartão por logo; sem arquivo, mostra a sigla. */
export function Instituicoes() {
  const t = site.instituicoes
  return (
    <Subsecao eyebrow={t.eyebrow} titulo={t.titulo}>
      <ul aria-label={t.rotuloLogos} className="grid max-w-3xl grid-cols-3 gap-2.5 sm:gap-3">
        {logos.map((l, i) => (
          <Reveal
            key={l.id}
            as="li"
            delay={i * 0.06}
            className="flex h-24 min-w-0 items-center justify-center rounded-[16px] bg-page p-3 sm:h-32 sm:p-5"
          >
            {l.src ? (
              <ImagemLogo logo={l} src={l.src} />
            ) : (
              <span className="text-center text-[0.75rem] leading-tight font-semibold text-balance text-muted sm:text-[0.85rem]">
                {l.sigla}
              </span>
            )}
          </Reveal>
        ))}
      </ul>
    </Subsecao>
  )
}

/** Logo dentro do cartão. A legenda repete o alt, então fica escondida do leitor de tela. */
function ImagemLogo({ logo, src }: { logo: Logo; src: string }) {
  const { legenda } = logo
  if (!legenda) return <img src={src} alt={logo.alt} className="max-h-full w-auto max-w-full object-contain" />
  if (legenda.posicao === 'lado')
    return (
      <span className="flex h-full items-center justify-center gap-2">
        <img src={src} alt={logo.alt} className="max-h-full w-auto object-contain sm:max-h-20" />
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
