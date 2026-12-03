import { ArrowUp } from 'lucide-react'
import { site } from '../../content/site'
import { PixelHeart } from '../ui/PixelHeart'

function hrefContato(detalhe: string): string | undefined {
  if (detalhe.includes('@')) return `mailto:${detalhe}`
  const digitos = detalhe.replace(/\D/g, '')
  if (digitos.length >= 3) return `tel:${digitos}`
  return undefined
}

export function Footer() {
  const r = site.rodape
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-[1200px] gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1.1fr_1fr] lg:px-8">
        <div>
          <p className="flex items-center gap-3 text-2xl font-semibold tracking-[-0.02em]">
            <PixelHeart className="h-5 w-6 text-coral" />
            {r.marca}
          </p>
          <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-white/75">{site.descricao}</p>
          <ul className="mt-4 space-y-1 text-[0.95rem] text-white/75">
            {r.creditos.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <nav aria-label={r.linksTitulo} className="mt-6">
            <h2 className="text-sm font-semibold tracking-[0.08em] text-white/70 uppercase">{r.linksTitulo}</h2>
            <ul className="mt-2 flex flex-wrap gap-x-4">
              {r.links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="inline-flex min-h-11 min-w-11 items-center text-white/85 underline decoration-white/40 underline-offset-4 hover:text-white hover:decoration-white"
                  >
                    {l.rotulo}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div>
          <h2 className="text-sm font-semibold tracking-[0.08em] text-white/70 uppercase">{r.contatosTitulo}</h2>
          <ul className="mt-4 space-y-5">
            {r.contatos.map((c) => (
              <li key={c.nome}>
                <p className="font-medium">{c.nome}</p>
                <p className="mt-1 flex flex-wrap gap-x-4">
                  {c.detalhes.map((d) => {
                    const href = hrefContato(d)
                    return href ? (
                      <a
                        key={d}
                        href={href}
                        className="inline-flex min-h-11 min-w-11 items-center justify-center break-all text-white/85 underline decoration-white/40 underline-offset-4 hover:text-white hover:decoration-white"
                      >
                        {d}
                      </a>
                    ) : (
                      <span key={d}>{d}</span>
                    )
                  })}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-4 py-6 text-sm text-white/70 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="space-y-1">
            {r.avisos.map((t) => (
              <p key={t}>{t}</p>
            ))}
            <p className="whitespace-nowrap">{r.revisao}</p>
          </div>
          <a
            href="#inicio"
            className="inline-flex min-h-11 items-center gap-2 self-start rounded-full px-1 text-white/85 hover:text-white sm:self-auto"
          >
            <ArrowUp aria-hidden="true" className="size-4" />
            {r.voltarTopo}
          </a>
        </div>
      </div>
    </footer>
  )
}
