import { ExternalLink, Feather, MessageCircleHeart, Scale, ShieldCheck, Sun } from 'lucide-react'
import { motion } from 'motion/react'
import { familia } from '../../content/familia'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { Contador, LinhaFonte } from '../ui/Contador'
import { EASE } from '../ui/entrada'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { GeradorMensagem } from './GeradorMensagem'

const ICONES_DICA = [Sun, Feather, MessageCircleHeart, Scale]

function Funil() {
  const reduz = usePrefersReducedMotion()
  const f = familia.funil
  const max = f.etapas[0].valor
  return (
    <div className="rounded-[16px] bg-page p-6 sm:p-9">
      <h3 className="text-2xl font-medium tracking-[-0.03em]">{f.titulo}</h3>
      <p className="mt-2 max-w-3xl leading-relaxed text-muted">{f.intro}</p>
      <ol className="mt-8 space-y-4">
        {f.etapas.map((e, i) => {
          const largura = Math.max(8, (e.valor / max) * 100)
          const recusa = e.id === 'recusas'
          return (
            <li key={e.id} className="grid gap-2 sm:grid-cols-[12rem_1fr] sm:items-center sm:gap-6">
              <div className="flex items-baseline gap-2 sm:flex-col sm:items-start sm:gap-0">
                <Contador numero={e} className="text-3xl font-semibold tracking-[-0.03em]" />
                <span className="text-[0.95rem] leading-snug text-ink">{e.rotulo}</span>
              </div>
              <div aria-hidden="true" className="h-10 rounded-[10px] bg-panel/70">
                <motion.div
                  className={`h-full rounded-[10px] ${
                    recusa ? 'bg-coral' : i === f.etapas.length - 1 ? 'bg-violet' : 'bg-ink'
                  }`}
                  style={{ width: `${largura}%`, transformOrigin: 'left' }}
                  initial={reduz ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                  transition={{ duration: 0.9, ease: EASE, delay: 0.15 + i * 0.18 }}
                />
              </div>
            </li>
          )
        })}
      </ol>
      <p className="mt-6 text-[0.95rem] text-muted">{f.nota}</p>
      <LinhaFonte numero={f.etapas[0]} className="mt-2 block" />
    </div>
  )
}

export function Familia() {
  const f = familia
  return (
    <Section id="familia" eyebrow={f.eyebrow} titulo={f.titulo} intro={f.intro} tom="cinza">
      <h3 className="text-sm font-semibold tracking-[0.08em] text-muted uppercase">{f.dicasTitulo}</h3>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {f.dicas.map((d, i) => {
          const Icone = ICONES_DICA[i] ?? Sun
          return (
            <Reveal as="li" key={d.id} delay={i * 0.06} className="rounded-[16px] bg-page p-6">
              <span aria-hidden="true" className="grid size-10 place-items-center rounded-[10px] bg-coral/15 text-coral-ink">
                <Icone className="size-5" />
              </span>
              <p className="mt-4 text-lg font-medium tracking-[-0.01em]">{d.titulo}</p>
              <p className="mt-2 leading-relaxed text-muted">{d.texto}</p>
            </Reveal>
          )
        })}
      </ul>

      <Reveal className="mt-10">
        <GeradorMensagem />
      </Reveal>

      <div className="mt-10 grid gap-3 lg:grid-cols-2">
        <Reveal>
          <article aria-labelledby="aedo-titulo" className="flex h-full flex-col rounded-[16px] bg-ink p-7 text-white sm:p-9">
            <span aria-hidden="true" className="grid size-11 place-items-center rounded-[12px] bg-violet">
              <ShieldCheck className="size-6" />
            </span>
            <h3 id="aedo-titulo" className="mt-5 text-2xl font-medium tracking-[-0.03em]">
              {f.aedo.titulo}
            </h3>
            <p className="mt-1 text-white/75">{f.aedo.subtitulo}</p>
            <ul className="mt-5 space-y-2.5">
              {f.aedo.itens.map((t) => (
                <li key={t} className="flex gap-3 leading-relaxed text-white/90">
                  <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 bg-coral" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-7">
              <a
                href={f.aedo.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-page px-5 font-medium text-ink transition-colors hover:bg-white/90"
              >
                {f.aedo.link.rotulo}
                <ExternalLink aria-hidden="true" className="size-4" />
                <span className="sr-only"> {f.aedo.linkAviso}</span>
              </a>
              <span className="text-[0.8rem] text-white/70">{f.aedo.norma}</span>
            </div>
          </article>
        </Reveal>

        <Reveal delay={0.08}>
          <aside
            aria-labelledby="legitimo-titulo"
            className="flex h-full flex-col justify-center rounded-[16px] border-2 border-violet-text/30 bg-linear-to-br from-lavender-1 to-page p-7 sm:p-9"
          >
            <span aria-hidden="true" className="grid size-11 place-items-center rounded-[12px] bg-lavender-2 text-violet-text">
              <Scale className="size-6" />
            </span>
            <h3 id="legitimo-titulo" className="mt-5 text-2xl font-medium tracking-[-0.03em]">
              {f.legitimo.titulo}
            </h3>
            <p className="mt-3 text-[1.05rem] leading-relaxed text-ink">{f.legitimo.texto}</p>
          </aside>
        </Reveal>
      </div>

      <Reveal className="mt-10">
        <Funil />
      </Reveal>
    </Section>
  )
}
