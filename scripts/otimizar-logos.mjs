// Otimiza as logos das instituições (assets-originais/logos/, fora do git) para src/assets/logos/*.webp.
// Corta as bordas vazias e limita a altura a 200px, o dobro do espaço do cartão.
// Uso: node scripts/otimizar-logos.mjs
import { mkdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import sharp from 'sharp'

const ORIGEM = join('assets-originais', 'logos')
const DESTINO = join('src', 'assets', 'logos')
const ALTURA_MAX = 200

const LOGOS = [
  { arquivo: 'logoufpb.png', saida: 'ufpb' },
  { arquivo: 'ccm.webp', saida: 'ccm' },
  { arquivo: 'sbnpb.png', saida: 'sbn-pb' },
]

mkdirSync(DESTINO, { recursive: true })

for (const logo of LOGOS) {
  // o trim parte de um PNG intermediário: cortar direto do original muda a logo da CCM (webp)
  const recortada = await sharp(join(ORIGEM, logo.arquivo))
    .png()
    .toBuffer()
    .then((b) => sharp(b).trim({ threshold: 10 }).toBuffer())
  const saida = join(DESTINO, `${logo.saida}.webp`)
  await sharp(recortada)
    .resize({ height: ALTURA_MAX, withoutEnlargement: true })
    .webp({ quality: 88, alphaQuality: 100, effort: 6 })
    .toFile(saida)
  const final = await sharp(saida).metadata()
  console.log(`OK: ${saida} — ${final.width}×${final.height}, ${(statSync(saida).size / 1024).toFixed(1)} KB`)
}
