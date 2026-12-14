import { CABECALHOS, type Cabecalho as CabecalhoMv } from './mv/navigation'

export type BlocoId = 'transplantes' | 'rim' | 'processo-doacao' | 'relatos' | 'duvidas' | 'quiz' | 'sobre'

type Cabecalho = { eyebrow: string; titulo: string; intro: string }

const de = (c: CabecalhoMv) => ({ titulo: c.title ?? c.label, intro: c.description })

// Cabeçalhos dos blocos da página. Títulos e introduções vêm de CABECALHOS (mv/navigation.ts);
// "rim" e "processo-doacao" têm texto próprio (ver docs/REVISAO_CONTEUDO.md).
export const blocos: Record<BlocoId, Cabecalho> = {
  transplantes: { eyebrow: 'O básico', ...de(CABECALHOS.transplantes) },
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
  relatos: { eyebrow: 'Histórias', ...de(CABECALHOS.relatos) },
  duvidas: { eyebrow: 'Tire suas dúvidas', ...de(CABECALHOS.duvidas) },
  quiz: { eyebrow: 'Teste-se', ...de(CABECALHOS.quiz) },
  sobre: { eyebrow: 'Quem fez', ...de(CABECALHOS.sobre) },
}
