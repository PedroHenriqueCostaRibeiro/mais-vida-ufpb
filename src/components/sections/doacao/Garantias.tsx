import { ListenButton } from '../../../a11y/ListenButton'
import { DONATION_SAFEGUARDS, DONATION_SAFEGUARDS_SPEECH } from '../../../content/mv/brainDeath'
import { Reveal } from '../../ui/Reveal'

/** Abertura: as 4 garantias que existem antes de qualquer doação, com leitura em voz alta. */
export function Garantias() {
  return (
    <div>
      <Reveal className="max-w-3xl">
        <p className="flex items-center gap-2 text-sm font-semibold tracking-[0.08em] text-coral-ink uppercase">
          <span aria-hidden="true" className="inline-block size-2 bg-coral" />
          {DONATION_SAFEGUARDS.eyebrow}
        </p>
        <h4 className="mt-3 text-2xl leading-tight font-medium tracking-[-0.03em] text-balance sm:text-3xl">
          {DONATION_SAFEGUARDS.title}
        </h4>
        <p className="mt-4 text-lg leading-relaxed text-pretty text-muted">{DONATION_SAFEGUARDS.intro}</p>
        <ListenButton text={DONATION_SAFEGUARDS_SPEECH} label={DONATION_SAFEGUARDS.listenLabel} className="mt-5" />
      </Reveal>
      <ol className="mt-8 grid gap-5 md:grid-cols-2">
        {DONATION_SAFEGUARDS.items.map((item, i) => (
          <Reveal as="li" key={item.title} delay={0.05 * i} className="min-w-0">
            <div className="flex h-full flex-col gap-4 rounded-[16px] bg-panel p-6 sm:flex-row sm:gap-5 sm:p-7">
              <span
                aria-hidden="true"
                className="grid size-11 shrink-0 place-items-center rounded-[12px] bg-ink text-lg font-semibold text-white"
              >
                {i + 1}
              </span>
              <div className="min-w-0">
                <h5 className="text-xl font-medium tracking-[-0.02em] text-balance">{item.title}</h5>
                <p className="mt-2 leading-relaxed text-pretty text-muted">{item.text}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
    </div>
  )
}
