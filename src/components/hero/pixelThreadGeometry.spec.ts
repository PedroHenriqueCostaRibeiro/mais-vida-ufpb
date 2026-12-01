import { describe, expect, it } from 'vitest'
import { gerarPixels } from './pixelThreadGeometry'

const GRADE = 9.6

/** Agrupa os pixels de nó em grupos separados por lacunas grandes em x. */
function gruposDeNos(xs: number[]): number[][] {
  const ordenados = [...xs].sort((a, b) => a - b)
  const grupos: number[][] = []
  for (const x of ordenados) {
    const ultimo = grupos.at(-1)
    if (ultimo && x - ultimo.at(-1)! <= GRADE * 2) ultimo.push(x)
    else grupos.push([x])
  }
  return grupos
}

describe('gerarPixels', () => {
  const pixels = gerarPixels()

  it('gera pixels suficientes para atravessar a largura toda', () => {
    expect(pixels.length).toBeGreaterThan(150)
    const xs = pixels.map((p) => p.x)
    expect(Math.min(...xs)).toBeLessThan(-700)
    expect(Math.max(...xs)).toBeGreaterThan(700)
  })

  it('todo x é múltiplo de 9,6 (grade)', () => {
    for (const p of pixels) {
      const k = p.x / GRADE
      expect(Math.abs(k - Math.round(k))).toBeLessThan(1e-6)
    }
  })

  it('t fica entre 0 e 1 e cresce com x', () => {
    for (const p of pixels) {
      expect(p.t).toBeGreaterThanOrEqual(0)
      expect(p.t).toBeLessThanOrEqual(1)
    }
    const ordenados = [...pixels].sort((a, b) => a.x - b.x)
    for (let i = 1; i < ordenados.length; i++) {
      const [a, b] = [ordenados[i - 1], ordenados[i]]
      if (b.x > a.x) expect(b.t).toBeGreaterThan(a.t)
      else expect(b.t).toBe(a.t)
    }
  })

  it('tem exatamente 4 nós (coraçõezinhos) perto de −462, −225, +231 e +468', () => {
    const grupos = gruposDeNos(pixels.filter((p) => p.tipo === 'no').map((p) => p.x))
    expect(grupos).toHaveLength(4)
    const centros = grupos.map((g) => (Math.min(...g) + Math.max(...g)) / 2)
    const alvos = [-462, -225, 231, 468]
    centros.forEach((c, i) => expect(Math.abs(c - alvos[i])).toBeLessThanOrEqual(10))
  })

  it('cada nó tem o desenho do coração (27 pixels da matriz 7 × 6)', () => {
    const grupos = gruposDeNos(pixels.filter((p) => p.tipo === 'no').map((p) => p.x))
    for (const g of grupos) expect(g).toHaveLength(27)
  })

  it('a linha é uma onda suave, sem picos (|y − 9| ≤ 14 + 6,2)', () => {
    const linha = pixels.filter((p) => p.tipo === 'linha')
    expect(linha.length).toBeGreaterThan(80)
    for (const p of linha) expect(Math.abs(p.y - 9)).toBeLessThanOrEqual(14 + 6.2)
  })

  it('as pontas afinam em pontos de base espaçados', () => {
    const base = pixels.filter((p) => p.tipo === 'base')
    expect(base.length).toBeGreaterThan(4)
    for (const p of base) expect(Math.abs(p.x)).toBeGreaterThan(400)
  })

  it('não repete pixel na mesma posição', () => {
    const chaves = new Set(pixels.map((p) => `${p.x.toFixed(3)}:${p.y.toFixed(3)}`))
    expect(chaves.size).toBe(pixels.length)
  })
})
