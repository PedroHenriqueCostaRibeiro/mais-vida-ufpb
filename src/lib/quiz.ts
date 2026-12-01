import { quiz } from '../content/quiz'
import type { PerguntaQuiz } from '../content/types'

export function contarAcertos(perguntas: PerguntaQuiz[], respostas: (number | null)[]): number {
  return perguntas.reduce((total, p, i) => (respostas[i] !== null && respostas[i] === p.correta ? total + 1 : total), 0)
}

/** Faixa do resultado: ≥ 80% alta, ≥ 50% média, abaixo disso baixa. Textos em src/content/quiz.ts. */
export function faixaResultado(acertos: number, total: number): { titulo: string; texto: string } {
  const proporcao = total > 0 ? acertos / total : 0
  if (proporcao >= 0.8) return quiz.faixas.alta
  if (proporcao >= 0.5) return quiz.faixas.media
  return quiz.faixas.baixa
}
