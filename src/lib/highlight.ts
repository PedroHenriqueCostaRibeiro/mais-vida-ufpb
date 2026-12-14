import { normalizeText } from './normalize'

export type Segment = { text: string; match: boolean }

/**
 * Divide `text` em trechos, marcando os que contêm as palavras de `query` sem considerar acentos nem caixa.
 * A busca ocorre na string normalizada (que pode ser mais curta que a original); um mapa de índices devolve cada
 * ocorrência à faixa de caracteres original.
 */
export function highlightSegments(text: string, query: string): Segment[] {
  const words = normalizeText(query).split(/\s+/).filter(Boolean)
  if (words.length === 0) return [{ text, match: false }]

  let norm = ''
  const start: number[] = []
  const end: number[] = []
  let i = 0
  for (const ch of text) {
    const piece = ch
      .normalize('NFD')
      .replace(/\p{Diacritic}/gu, '')
      .toLowerCase()
    for (let k = 0; k < piece.length; k++) {
      start.push(i)
      end.push(i + ch.length)
    }
    norm += piece
    i += ch.length
  }

  const ranges: Array<[number, number]> = []
  for (const w of words) {
    let from = 0
    for (;;) {
      const at = norm.indexOf(w, from)
      if (at < 0) break
      ranges.push([start[at], end[at + w.length - 1]])
      from = at + w.length
    }
  }
  if (ranges.length === 0) return [{ text, match: false }]
  ranges.sort((a, b) => a[0] - b[0])
  const merged: Array<[number, number]> = []
  for (const r of ranges) {
    const last = merged[merged.length - 1]
    if (last && r[0] <= last[1]) last[1] = Math.max(last[1], r[1])
    else merged.push([r[0], r[1]])
  }

  const out: Segment[] = []
  let pos = 0
  for (const [s, e] of merged) {
    if (s > pos) out.push({ text: text.slice(pos, s), match: false })
    out.push({ text: text.slice(s, e), match: true })
    pos = e
  }
  if (pos < text.length) out.push({ text: text.slice(pos), match: false })
  return out
}
