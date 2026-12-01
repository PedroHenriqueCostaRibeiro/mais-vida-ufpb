import { Activity, Droplet, House, ShieldCheck } from 'lucide-react'
import { motion } from 'motion/react'
import { rim } from '../../content/rim'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { Contador, LinhaFonte } from '../ui/Contador'
import { EASE } from '../ui/entrada'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'

function Comparativo() {
  const c = rim.comparativo
  return (
    <div>
      <h3 className="text-2xl font-medium tracking-[-0.03em] sm:text-3xl">{c.titulo}</h3>
      <p className="mt-3 max-w-3xl leading-relaxed text-muted">{c.intro}</p>

      {/* desktop/tablet: tabela */}
      <div className="mt-6 hidden overflow-hidden rounded-[16px] border border-black/10 md:block">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">{c.legenda}</caption>
          <thead>
            <tr className="bg-panel">
              <th scope="col" className="w-[22%] px-5 py-4 text-sm font-semibold tracking-[0.06em] text-muted uppercase">
                {c.colunas.aspecto}
              </th>
              <th scope="col" className="w-[39%] px-5 py-4 text-lg font-medium">
                <span className="inline-flex items-center gap-2">
                  <Activity aria-hidden="true" className="size-5 text-violet-text" />
                  {c.colunas.dialise}
                </span>
              </th>
              <th scope="col" className="w-[39%] px-5 py-4 text-lg font-medium">
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck aria-hidden="true" className="size-5 text-coral-ink" />
                  {c.colunas.transplante}
                </span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/[0.08] bg-page">
            {c.linhas.map((l) => (
              <tr key={l.id}>
                <th scope="row" className="px-5 py-4 align-top font-medium">
                  {l.aspecto}
                </th>
                <td className="px-5 py-4 align-top leading-relaxed text-ink">{l.dialise}</td>
                <td className="px-5 py-4 align-top leading-relaxed text-ink">{l.transplante}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* celular: cartões empilhados */}
      <ul className="mt-6 space-y-3 md:hidden">
        {c.linhas.map((l) => (
          <li key={l.id} className="rounded-[16px] border border-black/10 bg-page p-5">
            <h4 className="font-semibold">{l.aspecto}</h4>
            <dl className="mt-3 space-y-3">
              <div>
                <dt className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-text">
                  <Activity aria-hidden="true" className="size-4" />
                  {c.colunas.dialise}
                </dt>
                <dd className="mt-1 leading-relaxed">{l.dialise}</dd>
              </div>
              <div>
                <dt className="inline-flex items-center gap-1.5 text-sm font-semibold text-coral-ink">
                  <ShieldCheck aria-hidden="true" className="size-4" />
                  {c.colunas.transplante}
                </dt>
                <dd className="mt-1 leading-relaxed">{l.transplante}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Doadores() {
  const reduz = usePrefersReducedMotion()
  const { titulo, itens } = rim.doadores
  const total = itens.reduce((s, n) => s + n.valor, 0)
  return (
    <div className="rounded-[16px] bg-ink p-7 text-white sm:p-9">
      <h3 className="text-xl font-medium tracking-[-0.02em]">{titulo}</h3>
      <div aria-hidden="true" className="mt-6 flex h-4 overflow-hidden rounded-full bg-white/10">
        {itens.map((n, i) => (
          <motion.span
            key={n.id}
            className={i === 0 ? 'bg-coral' : 'bg-violet'}
            style={{ width: `${(n.valor / total) * 100}%`, transformOrigin: 'left' }}
            initial={reduz ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: EASE, delay: i * 0.3 }}
          />
        ))}
      </div>
      <ul className="mt-6 grid gap-6 sm:grid-cols-2">
        {itens.map((n, i) => (
          <li key={n.id} className="flex flex-col">
            <span className="flex items-center gap-2">
              <span aria-hidden="true" className={`size-3 rounded-[3px] ${i === 0 ? 'bg-coral' : 'bg-violet'}`} />
              <Contador numero={n} className="text-4xl font-semibold tracking-[-0.03em]" />
            </span>
            <span className="mt-1 text-white/85">{n.rotulo}</span>
            <LinhaFonte numero={n} escuro className="mt-1" />
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Rim() {
  const r = rim
  const iconesDialise = [Droplet, House]
  return (
    <Section id="rim" eyebrow={r.eyebrow} titulo={r.titulo} intro={r.intro}>
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <Reveal>
          <h3 className="text-2xl font-medium tracking-[-0.03em]">{r.doenca.titulo}</h3>
          <div className="mt-4 space-y-4 text-[1.05rem] leading-relaxed text-ink">
            {r.doenca.paragrafos.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <h3 className="text-2xl font-medium tracking-[-0.03em]">{r.dialise.titulo}</h3>
          <ul className="mt-4 space-y-3">
            {r.dialise.tipos.map((t, i) => {
              const Icone = iconesDialise[i] ?? Droplet
              return (
                <li key={t.id} className="flex gap-4 rounded-[16px] bg-panel p-5">
                  <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-[12px] bg-page text-violet-text">
                    <Icone className="size-6" />
                  </span>
                  <div>
                    <p className="text-lg font-medium">{t.titulo}</p>
                    <p className="mt-1 leading-relaxed text-muted">{t.texto}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>

      <Reveal className="mt-14">
        <Comparativo />
      </Reveal>

      <div className="mt-14 grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-10">
        <Reveal>
          <h3 className="text-2xl font-medium tracking-[-0.03em]">{r.compatibilidade.titulo}</h3>
          <ul className="mt-4 space-y-3">
            {r.compatibilidade.itens.map((c, i) => (
              <li key={c.id} className="flex gap-4 rounded-[16px] border border-black/10 p-5">
                <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-lavender-2 font-semibold text-violet-text">
                  {i + 1}
                </span>
                <div>
                  <p className="font-medium">{c.titulo}</p>
                  <p className="mt-1 leading-relaxed text-muted">{c.texto}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.08} className="lg:self-end">
          <Doadores />
        </Reveal>
      </div>
    </Section>
  )
}
