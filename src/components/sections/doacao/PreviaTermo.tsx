import { Info } from 'lucide-react'
import { organLabel, type ConsentTerm } from '../../../lib/consentTerm'

/** Folha do termo (modelo educativo), atualizada a cada edição do formulário. */
export function PreviaTermo({ termo }: { termo: ConsentTerm }) {
  const orgaos = termo.organs.map(organLabel)
  return (
    <div
      id="termo-previa"
      className="min-w-0 rounded-[16px] border border-black/15 bg-white p-6 text-ink shadow-[0_24px_50px_-36px_rgba(0,0,0,0.4)] sm:p-8"
    >
      <p className="flex items-start gap-3 rounded-[12px] bg-lavender-1 p-4 text-sm leading-relaxed font-medium text-violet-text sm:text-base">
        <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
        {termo.notice}
      </p>
      <p className="mt-6 text-center text-xs leading-relaxed text-muted">{termo.header}</p>
      <h4 className="mt-4 text-center text-xl font-medium tracking-[-0.02em] text-balance sm:text-2xl">
        {termo.title}
      </h4>
      <p className="mt-5 text-sm leading-relaxed text-pretty">{termo.legalBasis}</p>
      <dl className="mt-6 divide-y divide-black/15 border-y border-black/15">
        {termo.fields.map((campo) => (
          <div key={campo.label} className="grid grid-cols-1 gap-1 px-2 py-3 sm:grid-cols-[13rem_1fr] sm:gap-4">
            <dt className="text-sm font-semibold">{campo.label}</dt>
            <dd className="min-w-0 text-sm [overflow-wrap:anywhere]">{campo.value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-5 px-2">
        <p className="text-sm font-semibold">Órgãos e tecidos autorizados</p>
        <ul className="mt-2 grid grid-cols-1 gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
          {orgaos.map((orgao) => (
            <li key={orgao} className="font-mono [overflow-wrap:anywhere]">
              {orgao}
            </li>
          ))}
        </ul>
      </div>
      <ol className="mt-6 space-y-4">
        {termo.clauses.map((clausula) => (
          <li key={clausula.title} className="text-sm leading-relaxed">
            <strong className="block">{clausula.title}</strong>
            {clausula.text}
          </li>
        ))}
      </ol>
      <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2">
        {termo.signatures.map((assinatura) => (
          <p key={assinatura} className="border-t border-black pt-2 text-center text-sm">
            {assinatura}
          </p>
        ))}
      </div>
    </div>
  )
}
