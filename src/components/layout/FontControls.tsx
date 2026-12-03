import { useEffect, useState } from 'react'
import { site } from '../../content/site'
import { gravarLocal, lerLocal } from '../../lib/storage'

export const NIVEIS_FONTE = [87.5, 100, 112.5, 125, 137.5, 150] as const
const PADRAO = 112.5
const CHAVE = 'mv:fonte'
const EVENTO = 'mv:fonte'

function nivelValido(v: unknown): number | null {
  return typeof v === 'number' && (NIVEIS_FONTE as readonly number[]).includes(v) ? v : null
}

/**
 * Nível inicial: o salvo no aparelho; sem armazenamento (modo privado, file://),
 * o que já está aplicado no <html> nesta visita — assim, remontar o controle
 * (ex.: reabrir o menu móvel) não volta ao padrão.
 */
function nivelInicial(): number {
  const salvo = nivelValido(lerLocal<unknown>(CHAVE, null))
  if (salvo !== null) return salvo
  const aplicado = nivelValido(Number.parseFloat(document.documentElement.style.fontSize))
  return aplicado ?? PADRAO
}

/** Controles A−/A+ do tamanho do texto (87,5% a 150%), salvos localmente. */
export function FontControls({ className = '' }: { className?: string }) {
  const [nivel, setNivel] = useState(nivelInicial)

  useEffect(() => {
    document.documentElement.style.fontSize = `${nivel}%`
    // acima de 125% os links do topo não cabem: o menu vira ☰ (variante fonte-grande, em index.css)
    document.documentElement.toggleAttribute('data-fonte-grande', nivel > 125)
  }, [nivel])

  // mantém várias instâncias (menu desktop e móvel) em sincronia
  useEffect(() => {
    const aoMudar = (e: Event) => setNivel(nivelValido((e as CustomEvent<number>).detail) ?? PADRAO)
    window.addEventListener(EVENTO, aoMudar)
    return () => window.removeEventListener(EVENTO, aoMudar)
  }, [])

  const indice = NIVEIS_FONTE.indexOf(nivel as (typeof NIVEIS_FONTE)[number])
  const mudar = (passo: number) => {
    const novo = NIVEIS_FONTE[Math.min(NIVEIS_FONTE.length - 1, Math.max(0, indice + passo))]
    if (novo === nivel) return
    setNivel(novo)
    gravarLocal(CHAVE, novo)
    window.dispatchEvent(new CustomEvent(EVENTO, { detail: novo }))
  }

  const botao =
    'inline-flex size-11 items-center justify-center rounded-full text-[15px] font-semibold text-nav-ink transition-colors hover:bg-black/[0.06] disabled:cursor-not-allowed disabled:opacity-35'

  return (
    <div role="group" aria-label={site.acessibilidade.rotulo} className={`flex items-center ${className}`}>
      <button
        type="button"
        className={botao}
        onClick={() => mudar(-1)}
        disabled={indice <= 0}
        aria-label={site.acessibilidade.diminuir}
        title={site.acessibilidade.diminuir}
      >
        A<span aria-hidden="true">−</span>
      </button>
      <button
        type="button"
        className={botao}
        onClick={() => mudar(1)}
        disabled={indice >= NIVEIS_FONTE.length - 1}
        aria-label={site.acessibilidade.aumentar}
        title={site.acessibilidade.aumentar}
      >
        A<span aria-hidden="true">+</span>
      </button>
    </div>
  )
}
