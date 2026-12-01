import type { PerguntaFaq } from '../content/types'

/** Minúsculas, sem acentos, espaços repetidos viram um só e sem espaços nas pontas. */
export function normalizar(t: string): string {
  return t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim()
}

/** Filtra o FAQ: cada palavra da consulta precisa aparecer na pergunta, na resposta ou nas tags. */
export function filtrarFaq(itens: PerguntaFaq[], consulta: string): PerguntaFaq[] {
  const palavras = normalizar(consulta).split(/\s+/).filter(Boolean)
  if (palavras.length === 0) return itens
  return itens.filter((item) => {
    const texto = normalizar([item.pergunta, item.resposta, ...(item.tags ?? [])].join(' '))
    return palavras.every((p) => texto.includes(p))
  })
}
