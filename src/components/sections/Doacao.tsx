import {
  Heart,
  HandHeart,
  HeartHandshake,
  ListOrdered,
  Lock,
  Users,
  type LucideIcon,
} from "lucide-react";
import { doacao } from "../../content/doacao";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";

const ICONES_BLOCO: Record<string, LucideIcon> = {
  "quem-autoriza": Users,
  "fila-unica": ListOrdered,
  sigilo: Lock,
  "cuidado-corpo": HandHeart,
  "sem-custo": Heart,
  "doacao-em-vida": HeartHandshake,
};

export function Doacao() {
  const d = doacao;
  return (
    <Section
      id="doacao"
      eyebrow={d.eyebrow}
      titulo={d.titulo}
      intro={d.intro}
      tom="cinza"
    >
      <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {d.blocos.map((b, i) => {
          const Icone = ICONES_BLOCO[b.id] ?? Heart;
          return (
            <Reveal
              as="li"
              key={b.id}
              delay={(i % 3) * 0.06}
              className="rounded-[16px] bg-page p-6 sm:p-7"
            >
              <span
                aria-hidden="true"
                className="grid size-10 place-items-center rounded-[10px] bg-ink text-white"
              >
                <Icone className="size-5" />
              </span>
              <h3 className="mt-4 text-xl font-medium tracking-[-0.02em]">
                {b.titulo}
              </h3>
              <p className="mt-2 leading-relaxed text-muted">{b.texto}</p>
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
