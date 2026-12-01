import { CELULAS_CORACAO } from '../ui/PixelHeart'

// Geometria do "fio pixelado" do hero (docs/PLANO.md, A3), em unidades de
// referência (u) com origem no centro do botão principal; y cresce para baixo.

export const GRADE = 9.6
export const LADO = 6.2
export const BASE_Y = 9
export const AMPLITUDE = 14
export const COMPRIMENTO_ONDA = 470
export const NOS = [-462, -225, 231, 468] as const
/** A partir desta fração da meia-largura, a linha vira pontos esparsos. */
const INICIO_AFINAR = 0.74

export type TipoPixel = 'linha' | 'base' | 'no'
export type Pixel = { x: number; y: number; t: number; tipo: TipoPixel }

/** y da onda numa coluna, quantizado na grade (escada de pixels, sem picos). */
function yDaOnda(x: number): number {
  const continuo = AMPLITUDE * Math.sin((2 * Math.PI * x) / COMPRIMENTO_ONDA)
  return BASE_Y + Math.round(continuo / GRADE) * GRADE
}

export function gerarPixels(largura = 1514): Pixel[] {
  const meia = largura / 2
  const kMax = Math.floor(meia / GRADE)
  const pixels: Pixel[] = []
  const vistos = new Set<string>()

  const adicionar = (k: number, y: number, tipo: TipoPixel) => {
    const x = k * GRADE
    const chave = `${k}:${y.toFixed(3)}`
    if (vistos.has(chave)) return
    vistos.add(chave)
    pixels.push({ x, y, t: (x + meia) / largura, tipo })
  }

  // nós: um coraçãozinho de 7 × 6 pixels centrado em cada posição
  const colunasDeNo = new Set<number>()
  for (const centro of NOS) {
    const kc = Math.round(centro / GRADE)
    const yNo = yDaOnda(kc * GRADE)
    for (const { col, lin } of CELULAS_CORACAO) {
      colunasDeNo.add(kc + col - 3)
      adicionar(kc + col - 3, yNo + (lin - 2) * GRADE, 'no')
    }
  }

  // linha contínua (onda suave) na parte central
  const kAfinar = Math.floor((meia * INICIO_AFINAR) / GRADE)
  for (let k = -kAfinar; k <= kAfinar; k++) {
    if (colunasDeNo.has(k)) continue
    adicionar(k, yDaOnda(k * GRADE), 'linha')
  }

  // pontas: pontos de base cada vez mais espaçados
  for (const lado of [-1, 1]) {
    let passo = 2
    for (let k = kAfinar + 2; k <= kMax; k += passo) {
      adicionar(lado * k, BASE_Y, 'base')
      passo = Math.min(passo + 1, 6)
    }
  }

  return pixels.sort((a, b) => a.x - b.x || a.y - b.y)
}
