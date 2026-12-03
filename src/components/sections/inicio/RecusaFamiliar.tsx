import { ArrowRight, MessageCircleHeart } from 'lucide-react'
import { REFUSAL_CALLOUT } from '../../../content/mv/home'
import { GlassButton } from '../../ui/GlassButton'
import { Reveal } from '../../ui/Reveal'

/** Chamada sobre a recusa familiar, com o convite para avisar a família. */
export function RecusaFamiliar() {
  return (
    <section id="recusa-familiar" aria-labelledby="recusa-familiar-titulo" className="scroll-mt-16 bg-page py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid items-center gap-8 rounded-card bg-linear-to-br from-lavender-1 via-page to-mint/70 p-7 sm:p-10 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:gap-10 lg:p-14">
            <span aria-hidden="true" className="grid size-16 place-items-center rounded-full bg-page text-coral-ink sm:size-20">
              <MessageCircleHeart className="size-8 sm:size-10" />
            </span>
            <div className="min-w-0">
              <h2 id="recusa-familiar-titulo" className="flex items-center gap-2 text-sm font-semibold tracking-[0.08em] text-coral-ink uppercase">
                <span aria-hidden="true" className="inline-block size-2 bg-coral" />
                {REFUSAL_CALLOUT.eyebrow}
              </h2>
              <p className="mt-3 text-2xl leading-snug font-medium tracking-[-0.02em] text-balance sm:text-3xl">{REFUSAL_CALLOUT.text}</p>
            </div>
            <GlassButton href="#como-ser-doador" className="justify-self-start">
              {REFUSAL_CALLOUT.buttonLabel}
              <ArrowRight aria-hidden="true" className="size-4" />
            </GlassButton>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
