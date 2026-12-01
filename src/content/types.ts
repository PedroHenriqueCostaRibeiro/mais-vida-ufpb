// Tipos do conteúdo. Todo texto do site mora em src/content/*.ts.

export type Fonte = { rotulo: string; ano: number; url?: string }

export type Numero = {
  id: string
  valor: number
  casas?: number
  sufixo?: string
  rotulo: string
  fonte: Fonte
}

export type Etapa = { id: string; titulo: string; resumo: string; detalhes: string[] }

export type Orgao = 'rim' | 'coracao' | 'figado' | 'cornea' | 'familia-doadora'

export type Relato = {
  id: string
  nome: string
  idade: number
  cidade: string
  orgao: Orgao
  titulo: string
  paragrafos: string[]
  foto?: string
}

export type Mito = { id: string; tipo: 'mito' | 'verdade'; afirmacao: string; explicacao: string }

export type PerguntaFaq = { id: string; pergunta: string; resposta: string; tags?: string[] }

export type PerguntaQuiz = {
  id: string
  enunciado: string
  opcoes: [string, string, string]
  correta: 0 | 1 | 2
  explicacao: string
}

export type Referencia = { id: string; texto: string; url?: string }

/** Cabeçalho comum das seções. */
export type CabecalhoSecao = { eyebrow: string; titulo: string; intro?: string }

/** Bloco simples de título + texto. */
export type Bloco = { id: string; titulo: string; texto: string }

export type Link = { rotulo: string; href: string }
