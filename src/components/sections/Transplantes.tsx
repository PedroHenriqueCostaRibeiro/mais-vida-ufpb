import {
  ArrowRight,
  Bean,
  Bone,
  Droplets,
  Eye,
  Hand,
  HeartPulse,
  Heart,
  Leaf,
  Sparkles,
  Waves,
  Wind,
  type LucideIcon,
} from "lucide-react";
import { motion } from "motion/react";
import { transplantes, type ItemDoavel } from "../../content/transplantes";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { Contador, LinhaFonte } from "../ui/Contador";
import { EASE } from "../ui/entrada";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";

const ICONES_ITEM: Record<ItemDoavel["id"], LucideIcon> = {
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
};

const ICONES_VIDA: Record<string, LucideIcon> = {
  "sair-dialise": Droplets,
  "voltar-enxergar": Eye,
  "voltar-rotina": Sparkles,
};

function Grade({
  titulo,
  itens,
  tom,
}: {
  titulo: string;
  itens: ItemDoavel[];
  tom: "orgao" | "tecido";
}) {
  const reduz = usePrefersReducedMotion();
  return (
    <div>
      <h4 className="text-sm font-semibold tracking-[0.08em] text-muted uppercase">
        {titulo}
      </h4>
      <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {itens.map((item, i) => {
          const Icone = ICONES_ITEM[item.id];
          return (
            <motion.li
              key={item.id}
              initial={reduz ? false : { opacity: 0, y: 18, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 0.55, ease: EASE, delay: i * 0.06 }}
              className="group rounded-[16px] border border-black/10 bg-page p-4 transition-shadow hover:shadow-[0_16px_30px_-22px_rgba(0,0,0,0.45)] sm:p-5"
            >
              <span
                aria-hidden="true"
                className={`grid size-11 place-items-center rounded-[12px] ${
                  tom === "orgao"
                    ? "bg-coral/15 text-coral-ink"
                    : "bg-lavender-2 text-violet-text"
                }`}
              >
                <Icone className="size-6" />
              </span>
              <p className="mt-3 text-lg font-medium tracking-[-0.01em]">
                {item.nome}
              </p>
              <p className="mt-1 text-[0.92rem] leading-snug text-muted">
                {item.descricao}
              </p>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}

export function Transplantes() {
  const t = transplantes;
  const v = t.vidas;
  const linkClasse =
    "inline-flex min-h-11 items-center gap-2 font-medium text-ink underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink";
  return (
    <Section
      id="transplantes"
      eyebrow={t.eyebrow}
      titulo={t.titulo}
      intro={t.intro}
      tom="cinza"
    >
      <h3 className="text-2xl font-medium tracking-[-0.03em]">
        {t.podeTitulo}
      </h3>
      <div className="mt-6 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
        <Grade titulo={t.orgaosTitulo} itens={t.orgaos} tom="orgao" />
        <div className="lg:[&_ul]:grid-cols-2">
          <Grade titulo={t.tecidosTitulo} itens={t.tecidos} tom="tecido" />
        </div>
      </div>

      <div className="mt-14">
        <h3 className="text-2xl font-medium tracking-[-0.03em]">{v.titulo}</h3>
        <p className="mt-2 max-w-2xl leading-relaxed text-muted">{v.intro}</p>
        <ul className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {v.cartoes.map((c, i) => {
            const Icone = ICONES_VIDA[c.id] ?? Heart;
            return (
              <Reveal
                as="li"
                key={c.id}
                delay={i * 0.06}
                className="rounded-[16px] bg-page p-6 sm:p-7"
              >
                <span
                  aria-hidden="true"
                  className="grid size-10 place-items-center rounded-[10px] bg-ink text-white"
                >
                  <Icone className="size-5" />
                </span>
                <h4 className="mt-4 text-xl font-medium tracking-[-0.02em]">
                  {c.titulo}
                </h4>
                <p className="mt-2 leading-relaxed text-muted">{c.texto}</p>
              </Reveal>
            );
          })}
          <Reveal
            as="li"
            delay={0.18}
            className="flex flex-col rounded-[16px] bg-ink p-6 text-white sm:p-7"
          >
            <Contador
              numero={v.destaque}
              className="text-[clamp(2.6rem,6vw,4rem)] leading-none font-semibold tracking-[-0.04em]"
            />
            <span className="mt-3 text-lg text-white/90">
              {v.destaque.rotulo}
            </span>
            <LinhaFonte numero={v.destaque} escuro className="mt-auto pt-6" />
          </Reveal>
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-1">
          <a href={v.historias.href} className={linkClasse}>
            {v.historias.rotulo}
            <ArrowRight aria-hidden="true" className="size-4" />
          </a>
        </div>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted">
          {v.equilibrio.texto}{" "}
          <a href={v.equilibrio.link.href} className={linkClasse}>
            {v.equilibrio.link.rotulo}
          </a>
        </p>
      </div>
    </Section>
  );
}
