// Otimiza as logos das instituições (assets-originais/logos/, fora do git) para src/assets/logos/*.webp.
// Corta as bordas vazias, tira o fundo liso da logo da Disciplina (que veio em JPEG, sem transparência)
// e limita a altura a 200px, o dobro do espaço do cartão.
// Uso: node scripts/otimizar-logos.mjs
import { mkdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import sharp from 'sharp'

const ORIGEM = join('assets-originais', 'logos')
const DESTINO = join('src', 'assets', 'logos')
const ALTURA_MAX = 200

const LOGOS = [
  { arquivo: 'logoufpb.png', saida: 'ufpb' },
  { arquivo: 'logo-disciplina.jpeg', saida: 'nefrologia', tirarFundo: true },
  { arquivo: 'sbnpb.png', saida: 'sbn-pb' },
]

/**
 * Deixa transparente o fundo em degradê. O fundo de cada pixel é estimado pela cor dos 4 cantos
 * (interpolação bilinear). Quanto mais longe dessa cor, mais opaco o pixel. A borda é "descontaminada"
 * (tira a parte do fundo da cor) para não sobrar um contorno esverdeado.
 */
async function tirarFundo(entrada) {
  const { data, info } = await entrada.ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const { width: w, height: h } = info
  const media = (x0, y0) => {
    const soma = [0, 0, 0]
    for (let y = y0; y < y0 + 6; y++)
      for (let x = x0; x < x0 + 6; x++) {
        const i = (y * w + x) * 4
        for (let c = 0; c < 3; c++) soma[c] += data[i + c]
      }
    return soma.map((s) => s / 36)
  }
  const [se, sd, ie, id] = [media(0, 0), media(w - 6, 0), media(0, h - 6), media(w - 6, h - 6)]
  const MIN = 28 // até aqui é fundo (ruído do JPEG)
  const MAX = 70 // daqui em diante é logo
  for (let y = 0; y < h; y++) {
    const v = y / (h - 1)
    for (let x = 0; x < w; x++) {
      const u = x / (w - 1)
      const i = (y * w + x) * 4
      const fundo = [0, 1, 2].map((c) => (se[c] * (1 - u) + sd[c] * u) * (1 - v) + (ie[c] * (1 - u) + id[c] * u) * v)
      const d = Math.hypot(data[i] - fundo[0], data[i + 1] - fundo[1], data[i + 2] - fundo[2])
      const a = Math.min(Math.max((d - MIN) / (MAX - MIN), 0), 1)
      if (a > 0 && a < 1) for (let c = 0; c < 3; c++) data[i + c] = Math.min(Math.max((data[i + c] - (1 - a) * fundo[c]) / a, 0), 255)
      data[i + 3] = Math.round(a * 255)
    }
  }
  return sharp(data, { raw: { width: w, height: h, channels: 4 } })
}

mkdirSync(DESTINO, { recursive: true })

for (const logo of LOGOS) {
  let img = sharp(join(ORIGEM, logo.arquivo))
  if (logo.tirarFundo) img = await tirarFundo(img)
  // trim precisa de um buffer intermediário para cortar depois de tirar o fundo
  const recortada = await img.png().toBuffer().then((b) => sharp(b).trim({ threshold: 10 }).toBuffer())
  const saida = join(DESTINO, `${logo.saida}.webp`)
  await sharp(recortada)
    .resize({ height: ALTURA_MAX, withoutEnlargement: true })
    .webp({ quality: 88, alphaQuality: 100, effort: 6 })
    .toFile(saida)
  const final = await sharp(saida).metadata()
  console.log(`OK: ${saida} — ${final.width}×${final.height}, ${(statSync(saida).size / 1024).toFixed(1)} KB`)
}
