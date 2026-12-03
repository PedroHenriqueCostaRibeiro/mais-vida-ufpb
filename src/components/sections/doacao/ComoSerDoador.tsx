import { DONOR_PAGE_SHORTCUTS, ROUTES } from '../../../content/mv/navigation'
import { Subsecao } from '../../ui/Subsecao'
import { ConversaFamilia } from './ConversaFamilia'
import { MensagemFamilia } from './MensagemFamilia'
import { SistemaBrasil } from './SistemaBrasil'

const ROTA = ROUTES.find((r) => r.path === '/como-ser-doador')

/** Como ser doador: atalhos, sistema no Brasil, conversa com a família e mensagem. */
export function ComoSerDoador() {
  return (
    <Subsecao id="como-ser-doador" titulo={ROTA?.title ?? ROTA?.label ?? 'Como Ser Doador'} intro={ROTA?.description}>
      <div className="space-y-16 sm:space-y-20">
        <nav aria-label={DONOR_PAGE_SHORTCUTS.label}>
          <ul className="flex flex-wrap gap-3">
            {DONOR_PAGE_SHORTCUTS.links.map((link) => (
              <li key={link.to}>
                <a
                  href={link.to}
                  className="inline-flex min-h-[44px] items-center rounded-full bg-[#EFEFEF] px-5 text-[15px] font-medium text-ink transition-colors hover:bg-[#E4E4E4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-text"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <SistemaBrasil />
        <ConversaFamilia />
        <MensagemFamilia />
        {/* Tarefa 10: <Termo /> entra aqui (alvo do atalho #termo). */}
      </div>
    </Subsecao>
  )
}
