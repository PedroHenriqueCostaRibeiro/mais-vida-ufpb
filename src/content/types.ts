// Tipos do conteúdo próprio do elio. O conteúdo ported do mv usa src/content/mv/types.ts.

export type Fonte = { rotulo: string; ano: number; url?: string }

export type Numero = {
  id: string
  valor: number
  casas?: number
  sufixo?: string
  rotulo: string
  fonte: Fonte
}

/** Bloco simples de título + texto. */
export type Bloco = { id: string; titulo: string; texto: string }

export type Link = { rotulo: string; href: string }
