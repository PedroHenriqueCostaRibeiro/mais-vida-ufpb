import { ROUTES } from './mv/navigation'

export type BlocoId = 'transplantes' | 'rim' | 'processo-doacao' | 'relatos' | 'duvidas' | 'quiz' | 'sobre'

type Cabecalho = { eyebrow: string; titulo: string; intro: string }

function rota(path: string) {
  const r = ROUTES.find((x) => x.path === path)
  if (!r) throw new Error(`Rota ${path} não existe em navigation.ts`)
  return { titulo: r.title ?? r.label, intro: r.description }
}

// Cabeçalhos dos blocos da página. Títulos e introduções vêm de ROUTES;
// "rim" e "processo-doacao" não têm rota própria e têm texto novo (ver docs/REVISAO_CONTEUDO.md).
export const blocos: Record<BlocoId, Cabecalho> = {
  transplantes: { eyebrow: 'O básico', ...rota('/transplantes') },
  rim: {
    eyebrow: 'Em destaque',
    titulo: 'Transplante de rim',
    intro: 'Doença renal crônica, compatibilidade e como o transplante muda a vida de quem faz hemodiálise.',
  },
  'processo-doacao': {
    eyebrow: 'Passo a passo',
    titulo: 'Processo de doação',
    intro: 'Quando um órgão pode ser doado, como o Brasil organiza a doação e como contar sua vontade à família.',
  },
  relatos: { eyebrow: 'Histórias', ...rota('/relatos') },
  duvidas: { eyebrow: 'Tire suas dúvidas', ...rota('/duvidas') },
  quiz: { eyebrow: 'Teste-se', ...rota('/quiz') },
  sobre: { eyebrow: 'Quem fez', ...rota('/sobre') },
}
