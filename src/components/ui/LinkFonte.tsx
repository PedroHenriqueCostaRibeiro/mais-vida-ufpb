import { ExternalLink } from 'lucide-react'

type Props = {
  fonte: { veiculo: string; data: string; url: string }
  className?: string
}

/** Link para a matéria de origem de um relato ou carta, em nova aba. */
export function LinkFonte({ fonte, className = '' }: Props) {
  return (
    <a
      href={fonte.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-11 items-center gap-1 font-medium text-coral-ink underline underline-offset-4 ${className}`}
    >
      {fonte.veiculo}, {fonte.data}
      <ExternalLink aria-hidden="true" className="size-3.5 shrink-0" />
      <span className="sr-only">(abre em nova aba)</span>
    </a>
  )
}
