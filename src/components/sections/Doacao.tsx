import {
  Bean,
  Bone,
  Droplets,
  Eye,
  Hand,
  HandHeart,
  Heart,
  HeartHandshake,
  HeartPulse,
  Leaf,
  ListOrdered,
  Lock,
  Users,
  Waves,
  Wind,
  type LucideIcon,
} from 'lucide-react'
import { motion } from 'motion/react'
import { doacao, type ItemDoavel } from '../../content/doacao'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { EASE } from '../ui/entrada'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'

const ICONES_ITEM: Record<ItemDoavel['id'], LucideIcon> = {
  rins: Bean,
  figado: Droplets,
  coracao: Heart,
  pulmoes: Wind,
  pancreas: Leaf,
  intestino: Waves,
  corneas: Eye,
  pele: Hand,
  ossos: Bone,
  valvas: HeartPulse,
}

const ICONES_BLOCO: Record<string, LucideIcon> = {
  'quem-autoriza': Users,
  'fila-unica': ListOrdered,
  sigilo: Lock,
  'cuidado-corpo': HandHeart,
  'sem-custo': Heart,
  'doacao-em-vida': HeartHandshake,
}

function Grade({ titulo, itens, tom }: { titulo: string; itens: ItemDoavel[]; tom: 'orgao' | 'tecido' }) {
  const reduz = usePrefersReducedMotion()
  return (
    <div>
      <h3 className="text-sm font-semibold tracking-[0.08em] text-muted uppercase">{titulo}</h3>
      <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {itens.map((item, i) => {
          const Icone = ICONES_ITEM[item.id]
          return (
            <motion.li
              key={item.id}
              initial={reduz ? false : { opacity: 0, y: 18, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '0px 0px -8% 0px' }}
              transition={{ duration: 0.55, ease: EASE, delay: i * 0.06 }}
              className="group rounded-[16px] border border-black/10 bg-page p-4 transition-shadow hover:shadow-[0_16px_30px_-22px_rgba(0,0,0,0.45)] sm:p-5"
            >
              <span
                aria-hidden="true"
                className={`grid size-11 place-items-center rounded-[12px] ${
                  tom === 'orgao' ? 'bg-coral/15 text-coral-ink' : 'bg-lavender-2 text-violet-text'
                }`}
              >
                <Icone className="size-6" />
              </span>
              <p className="mt-3 text-lg font-medium tracking-[-0.01em]">{item.nome}</p>
              <p className="mt-1 text-[0.92rem] leading-snug text-muted">{item.descricao}</p>
            </motion.li>
          )
        })}
      </ul>
    </div>
  )
}

export function Doacao() {
  const d = doacao
  return (
    <Section id="doacao" eyebrow={d.eyebrow} titulo={d.titulo} intro={d.intro} tom="cinza">
      <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
        <Grade titulo={d.orgaosTitulo} itens={d.orgaos} tom="orgao" />
        <div className="lg:[&_ul]:grid-cols-2">
          <Grade titulo={d.tecidosTitulo} itens={d.tecidos} tom="tecido" />
        </div>
      </div>

      <ul className="mt-12 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {d.blocos.map((b, i) => {
          const Icone = ICONES_BLOCO[b.id] ?? Heart
          return (
            <Reveal as="li" key={b.id} delay={(i % 3) * 0.06} className="rounded-[16px] bg-page p-6 sm:p-7">
              <span aria-hidden="true" className="grid size-10 place-items-center rounded-[10px] bg-ink text-white">
                <Icone className="size-5" />
              </span>
              <h3 className="mt-4 text-xl font-medium tracking-[-0.02em]">{b.titulo}</h3>
              <p className="mt-2 leading-relaxed text-muted">{b.texto}</p>
            </Reveal>
          )
        })}
      </ul>
    </Section>
  )
}
