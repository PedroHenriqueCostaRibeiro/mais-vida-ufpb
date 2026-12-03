import { MapPin } from 'lucide-react'
import { heroPaineis } from '../../content/heroPaineis'
import { numeros } from '../../content/numeros'
import { Contador, LinhaFonte } from '../ui/Contador'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'

export function Numeros() {
  const [filaTotal, filaRim, ...resto] = numeros.destaques
  const pb = heroPaineis.paraiba

  return (
    <Section id="numeros" eyebrow={numeros.eyebrow} titulo={numeros.titulo} intro={numeros.intro}>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <Reveal
          as="li"
          className="relative flex flex-col overflow-hidden rounded-[16px] bg-ink p-7 text-white sm:col-span-2 sm:p-9"
        >
          <Contador
            numero={filaTotal}
            className="relative text-[clamp(3rem,8vw,5.5rem)] leading-none font-semibold tracking-[-0.04em]"
          />
          <span className="relative mt-3 max-w-md text-lg text-white/85">{filaTotal.rotulo}</span>
          <span className="relative mt-auto pt-8 text-[0.8rem] text-white/75">
            {numeros.rotuloFonte} {filaTotal.fonte.rotulo}
          </span>
          <span aria-hidden="true" className="pointer-events-none absolute -right-3 -bottom-3 grid grid-cols-6 gap-[6px]">
            {Array.from({ length: 36 }, (_, i) => (
              <span key={i} className={`size-[10px] ${[3, 8, 10, 15, 16, 17, 21, 22, 23, 28].includes(i) ? 'bg-coral' : 'bg-white/[0.07]'}`} />
            ))}
          </span>
        </Reveal>

        <Reveal as="li" delay={0.08} className="flex flex-col rounded-[16px] bg-coral-ink p-7 text-white sm:p-9">
          <Contador numero={filaRim} className="text-[clamp(2.6rem,6vw,4rem)] leading-none font-semibold tracking-[-0.04em]" />
          <span className="mt-3 text-lg text-white">{filaRim.rotulo}</span>
          <span className="mt-auto pt-8 text-[0.8rem] text-white">
            {numeros.rotuloFonte} {filaRim.fonte.rotulo}
          </span>
        </Reveal>

        {resto.map((n, i) => (
          <Reveal as="li" key={n.id} delay={0.05 * i} className="flex flex-col rounded-[16px] bg-panel p-7 sm:p-8">
            <Contador numero={n} className="text-[clamp(2.4rem,5vw,3.4rem)] leading-none font-semibold tracking-[-0.04em]" />
            <span className="mt-3 text-[1.05rem] leading-snug text-ink">{n.rotulo}</span>
            <LinhaFonte numero={n} className="mt-auto pt-6" />
          </Reveal>
        ))}
      </ul>

      <Reveal className="mt-3">
        <article
          aria-labelledby="paraiba-titulo"
          className="grid gap-8 rounded-[16px] border border-black/10 bg-linear-to-br from-mint/70 via-page to-sky/70 p-7 sm:p-9 lg:grid-cols-[1fr_2fr] lg:gap-12"
        >
          <div>
            <h3 id="paraiba-titulo" className="flex items-center gap-2 text-2xl font-medium tracking-[-0.03em]">
              <MapPin aria-hidden="true" className="size-6 text-coral-ink" />
              {pb.titulo}
            </h3>
            <p className="mt-3 leading-relaxed text-muted">{pb.intro}</p>
          </div>
          <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {pb.itens.map((n) => (
              <li key={n.id} className="flex flex-col border-t border-black/10 pt-4">
                <Contador numero={n} className="text-[2.2rem] leading-none font-semibold tracking-[-0.03em]" />
                <span className="mt-2 leading-snug text-ink">{n.rotulo}</span>
                <LinhaFonte numero={n} className="mt-1" />
              </li>
            ))}
          </ul>
        </article>
      </Reveal>
    </Section>
  )
}
