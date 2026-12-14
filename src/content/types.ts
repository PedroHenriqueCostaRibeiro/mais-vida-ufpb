// Tipos do conteúdo próprio do elio. O conteúdo ported do mv usa src/content/mv/types.ts.

/** Bloco simples de título + texto. */
export type Bloco = { id: string; titulo: string; texto: string }

export type Link = { rotulo: string; href: string }
